import { randomUUID } from 'node:crypto'
import { basename, dirname, resolve, sep } from 'node:path'
import { cpuUsage, env, memoryUsage, resourceUsage } from 'node:process'
import { fileURLToPath } from 'node:url'

import { repo as cpuModelId } from '../../scripts/airi-cpu-model-manifest.mjs'
import { ApiError } from './http.js'

export { cpuModelId }

const defaultInstruction = 'Answer the user’s last question directly and accurately, in the same language.'
const encoder = new TextEncoder()
const queued = []
let active = false
let runtimePromise

// Each process owns one ORT session and gives it to one request at a time.
// A dropped waiter leaves the queue. An active request keeps its slot until ORT returns.
async function acquire(requestSignal) {
  const queueSignal = AbortSignal.any([requestSignal, AbortSignal.timeout(12_000)])
  queueSignal.throwIfAborted()
  if (!active) {
    active = true
    return
  }
  if (queued.length >= 2)
    throw new ApiError(429, 'AI kelas sedang sibuk. Coba lagi sebentar lagi.')

  await new Promise((accept, reject) => {
    const waiter = {
      grant() {
        queueSignal.removeEventListener('abort', waiter.abort)
        accept()
      },
      abort() {
        queued.splice(queued.indexOf(waiter), 1)
        reject(queueSignal.reason)
      },
    }
    queued.push(waiter)
    queueSignal.addEventListener('abort', waiter.abort, { once: true })
  })
}

function release() {
  const waiter = queued.shift()
  if (waiter)
    waiter.grant()
  else
    active = false
}

function recentMessages(messages) {
  const provided = messages.find(message => message.role === 'system' || message.role === 'developer')?.content.trim()
  const instruction = provided?.slice(0, 2000) || defaultInstruction
  const recent = []
  let remaining = 4000 - instruction.length
  const lastUser = messages.findLastIndex(message => message.role === 'user' && message.content.trim())
  for (let index = lastUser; index >= 0 && recent.length < 10 && remaining > 0; index--) {
    const { role, content } = messages[index]
    if ((role !== 'user' && role !== 'assistant') || !content.trim())
      continue
    if (recent.length && content.length > remaining)
      break
    const text = content.slice(0, remaining).trim()
    if (text) {
      recent.unshift({ role, content: text })
      remaining -= text.length
    }
  }
  return [{ role: 'system', content: instruction }, ...recent]
}

async function loadRuntime() {
  const { env: transformerEnv, InterruptableStoppingCriteria, pipeline, StoppingCriteriaList, TextStreamer } = await import('@huggingface/transformers')
  const bundledModel = fileURLToPath(new URL('../../model/qwen', import.meta.url))
  const modelPath = env.VERCEL !== '1' && env.AIRI_CPU_LOCAL_MODEL_PATH
    ? resolve(env.AIRI_CPU_LOCAL_MODEL_PATH)
    : bundledModel
  transformerEnv.allowRemoteModels = false
  transformerEnv.allowLocalModels = true
  // In Transformers.js 3.8.1 this selects the local graph's path for native ORT.
  transformerEnv.useFSCache = true
  transformerEnv.localModelPath = dirname(modelPath) + sep
  const model = await pipeline('text-generation', basename(modelPath), {
    device: 'cpu',
    dtype: 'q8',
    local_files_only: true,
    session_options: {
      intraOpNumThreads: 1,
      interOpNumThreads: 1,
      enableCpuMemArena: false,
      enableMemPattern: false,
    },
  })
  return { model, InterruptableStoppingCriteria, StoppingCriteriaList, TextStreamer }
}

function cpuError(error, client, deadline) {
  if (error instanceof ApiError)
    return error
  if (client.aborted)
    return new ApiError(499, 'Permintaan chat dibatalkan.')
  if (deadline?.aborted)
    return new ApiError(504, 'Waktu tunggu AI kelas habis. Coba lagi.')
  console.warn('AIRI CPU inference error', error instanceof Error ? error.name : 'UnknownError')
  return new ApiError(503, 'AI kelas belum bisa menjawab. Coba lagi nanti.')
}

export async function requestCpuCompletion(messages, stream, request) {
  try {
    await acquire(request.signal)
  }
  catch (error) {
    if (!request.signal.aborted && error?.name === 'TimeoutError')
      throw new ApiError(429, 'Antrean AI kelas sedang penuh. Coba lagi sebentar lagi.')
    throw cpuError(error, request.signal)
  }

  const start = performance.now()
  const cpuStart = cpuUsage()
  const cold = !runtimePromise
  const deadline = AbortSignal.timeout(45_000)
  const cancel = new AbortController()
  const clientSignal = AbortSignal.any([request.signal, cancel.signal])
  const signal = AbortSignal.any([clientSignal, deadline])
  let runtime
  try {
    signal.throwIfAborted()
    runtimePromise ??= loadRuntime().catch((error) => {
      runtimePromise = undefined
      throw error
    })
    runtime = await runtimePromise
    signal.throwIfAborted()
  }
  catch (error) {
    release()
    throw cpuError(error, clientSignal, deadline)
  }

  const prepared = recentMessages(messages)
  const info = { id: `chatcmpl-${randomUUID()}`, created: Math.floor(Date.now() / 1000), model: cpuModelId }
  const maxTokens = 85
  async function generate(onText) {
    const { model, InterruptableStoppingCriteria, StoppingCriteriaList, TextStreamer } = runtime
    const interrupt = new InterruptableStoppingCriteria()
    const criteria = new StoppingCriteriaList()
    criteria.push(interrupt)
    const stop = () => interrupt.interrupt()
    signal.addEventListener('abort', stop, { once: true })
    const generationStart = performance.now()
    let generatedTokens = 0
    let outcome = 'upstream_error'
    try {
      signal.throwIfAborted()
      const streamer = new TextStreamer(model.tokenizer, {
        skip_prompt: true,
        skip_special_tokens: true,
        callback_function: (text) => {
          if (text && !signal.aborted)
            onText?.(text)
        },
        token_callback_function: (tokens) => {
          generatedTokens += tokens.length
        },
      })
      const [result] = await model(prepared, {
        do_sample: false,
        max_new_tokens: maxTokens,
        return_full_text: false,
        stopping_criteria: criteria,
        streamer,
      })
      signal.throwIfAborted()
      const text = result.generated_text.at(-1)?.content?.trim()
      if (!text)
        throw new ApiError(502, 'AI kelas mengembalikan jawaban kosong. Coba lagi.')
      outcome = 'success'
      return { text, finishReason: generatedTokens >= maxTokens ? 'length' : 'stop' }
    }
    catch (error) {
      if (clientSignal.aborted)
        outcome = 'client_cancelled'
      throw cpuError(error, clientSignal, deadline)
    }
    finally {
      signal.removeEventListener('abort', stop)
      const cpu = cpuUsage(cpuStart)
      console.info('AIRI CPU inference', JSON.stringify({
        outcome,
        cold,
        total_ms: Math.round(performance.now() - start),
        generation_ms: Math.round(performance.now() - generationStart),
        cpu_ms: Math.round((cpu.user + cpu.system) / 1000),
        rss_mib: Math.round(memoryUsage().rss / 1048576),
        peak_rss_mib: Math.round(resourceUsage().maxRSS / 1024),
        generated_tokens: generatedTokens,
      }))
      release()
    }
  }

  if (!stream) {
    const { text, finishReason } = await generate()
    return Response.json({ ...info, object: 'chat.completion', choices: [{ index: 0, message: { role: 'assistant', content: text }, finish_reason: finishReason }] })
  }

  const events = new ReadableStream({
    start(controller) {
      function emit(delta, finishReason = null) {
        const chunk = { ...info, object: 'chat.completion.chunk', choices: [{ index: 0, delta, finish_reason: finishReason }] }
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(chunk)}\n\n`))
      }
      emit({ role: 'assistant' })
      void generate(text => emit({ content: text })).then(({ finishReason }) => {
        if (cancel.signal.aborted)
          return
        emit({}, finishReason)
        controller.enqueue(encoder.encode('data: [DONE]\n\n'))
        controller.close()
      }).catch((error) => {
        if (!cancel.signal.aborted)
          controller.error(error)
      })
    },
    cancel() {
      cancel.abort()
    },
  })
  return new Response(events, { headers: { 'Content-Type': 'text/event-stream; charset=utf-8' } })
}
