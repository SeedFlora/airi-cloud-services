import type { FeatureExtractionPipeline, ProgressInfo, TextGenerationPipeline } from '@huggingface/transformers'

import type { ClassroomLocalMessage, ClassroomLocalWorkerRequest, ClassroomLocalWorkerResponse } from './classroom-local-ai'

import { env, InterruptableStoppingCriteria, pipeline, TextStreamer } from '@huggingface/transformers'

import { classroomLocalModel, classroomLocalModelRevision } from './classroom-chat-model'

const workerScope = self as unknown as Pick<Worker, 'addEventListener' | 'postMessage'>
const embeddingModel = 'onnx-community/granite-embedding-97m-multilingual-r2-ONNX'

interface LocalPipelineOptions {
  device: 'wasm'
  dtype: 'q8'
  revision?: string
  progress_callback: (event: ProgressInfo) => void
}

interface LocalPipelineLoader {
  (task: 'text-generation', model: string, options: LocalPipelineOptions): Promise<TextGenerationPipeline>
  (task: 'feature-extraction', model: string, options: LocalPipelineOptions): Promise<FeatureExtractionPipeline>
}

// Transformers.js 3.x's complete pipeline type exceeds TypeScript's union limit.
const loadLocalPipeline = pipeline as unknown as LocalPipelineLoader

env.allowLocalModels = false
// Static hosts can run the WASM backend without cross-origin isolation.
if (env.backends.onnx.wasm)
  env.backends.onnx.wasm.numThreads = 1

let chat: TextGenerationPipeline | undefined
let embeddings: FeatureExtractionPipeline | undefined
let generation: { id: number, stoppingCriteria: InterruptableStoppingCriteria } | undefined
let queue = Promise.resolve()
const operations = new Map<number, AbortController>()

function post(message: ClassroomLocalWorkerResponse) {
  workerScope.postMessage(message)
}

function reportProgress(id: number, event: ProgressInfo) {
  post({
    id,
    kind: 'progress',
    status: {
      status: event.status,
      file: 'file' in event ? event.file : undefined,
      progress: 'progress' in event ? event.progress : undefined,
    },
  })
}

function recentMessages(messages: ClassroomLocalMessage[]) {
  const instructions = messages
    .filter(message => message.role === 'system')
    .map(message => message.content)
    .join('\n\n')
    .slice(0, 6000)

  // Retain recent turns within a CPU-friendly input budget.
  let remaining = 12_000 - instructions.length
  const context: ClassroomLocalMessage[] = []
  for (const message of messages.filter(message => message.role !== 'system').slice(-10).reverse()) {
    const content = message.content.slice(0, Math.min(remaining, 3500))
    context.unshift({ role: message.role, content })
    remaining -= content.length
    if (remaining <= 0)
      break
  }

  if (instructions)
    context.unshift({ role: 'system', content: instructions })
  return context
}

async function generate(id: number, messages: ClassroomLocalMessage[], maxTokens: number, signal: AbortSignal) {
  chat ??= await loadLocalPipeline('text-generation', classroomLocalModel, {
    device: 'wasm',
    dtype: 'q8',
    revision: classroomLocalModelRevision,
    progress_callback: (event: ProgressInfo) => reportProgress(id, event),
  })
  signal.throwIfAborted()

  const stoppingCriteria = new InterruptableStoppingCriteria()
  generation = { id, stoppingCriteria }
  const streamer = new TextStreamer(chat.tokenizer, {
    skip_prompt: true,
    skip_special_tokens: true,
    callback_function(delta) {
      if (delta && !signal.aborted)
        post({ id, kind: 'text', delta })
    },
  })
  const options = {
    max_new_tokens: maxTokens,
    do_sample: false,
    add_special_tokens: false,
    return_full_text: false,
    stopping_criteria: stoppingCriteria,
    streamer,
  }
  // Pass the model's own template options before calling the text-generation pipeline.
  const template = { tokenize: false, add_generation_prompt: true }
  const prompt = chat.tokenizer.apply_chat_template(recentMessages(messages), template)
  if (typeof prompt !== 'string')
    throw new TypeError('The chat template did not return text.')
  const output = await chat(prompt, options)
  signal.throwIfAborted()

  const completion = output[0]
  const text = Array.isArray(completion) ? completion[0]?.generated_text : completion?.generated_text
  if (typeof text !== 'string' || !text.trim())
    throw new Error('AI lokal tidak menghasilkan jawaban.')
  return text.trim()
}

async function embed(id: number, text: string, signal: AbortSignal) {
  embeddings ??= await loadLocalPipeline('feature-extraction', embeddingModel, {
    device: 'wasm',
    dtype: 'q8',
    progress_callback: (event: ProgressInfo) => reportProgress(id, event),
  })
  signal.throwIfAborted()

  const output = await embeddings(text, { pooling: 'cls', normalize: true })
  const vector = Array.from(output.data, Number)
  if (vector.length !== 384 || !vector.every(Number.isFinite))
    throw new Error('Model embedding lokal tidak mengembalikan vektor 384 dimensi yang valid.')
  return vector
}

workerScope.addEventListener('message', ({ data }: MessageEvent<ClassroomLocalWorkerRequest>) => {
  const { id } = data
  if (data.kind === 'cancel') {
    operations.get(id)?.abort()
    if (generation?.id === id)
      generation.stoppingCriteria.interrupt()
    return
  }

  const controller = new AbortController()
  operations.set(id, controller)
  queue = queue.then(async () => {
    try {
      controller.signal.throwIfAborted()
      const value = data.kind === 'generate'
        ? await generate(id, data.messages, data.maxTokens, controller.signal)
        : await embed(id, data.text, controller.signal)
      if (!controller.signal.aborted)
        post({ id, kind: 'result', value })
    }
    catch (error) {
      if (!controller.signal.aborted) {
        console.warn('AIRI local model failed', error)
        post({ id, kind: 'error', message: 'AI lokal belum dapat memproses. Periksa koneksi, memori, lalu coba lagi.' })
      }
    }
    finally {
      operations.delete(id)
      generation = undefined
    }
  })
})
