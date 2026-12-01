export interface ClassroomLocalMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

export interface ClassroomLocalProgress {
  status: string
  file?: string
  progress?: number
}

interface LocalAiOptions {
  signal?: AbortSignal
  onProgress?: (status: ClassroomLocalProgress) => void
}

interface LocalChatOptions extends LocalAiOptions {
  maxTokens?: number
  onText?: (delta: string) => void
}

type LocalAiInput = { kind: 'generate', messages: ClassroomLocalMessage[], maxTokens: number } | { kind: 'embed', text: string }
export type ClassroomLocalWorkerRequest = { id: number } & (LocalAiInput | { kind: 'cancel' })
export type ClassroomLocalWorkerResponse = { id: number } & (
  | { kind: 'progress', status: ClassroomLocalProgress }
  | { kind: 'text', delta: string }
  | { kind: 'result', value: string | number[] }
  | { kind: 'error', message: string }
)

interface PendingOperation {
  onProgress?: LocalAiOptions['onProgress']
  onText?: LocalChatOptions['onText']
  complete: (value: string | number[]) => void
  fail: (reason: unknown) => void
}

const pending = new Map<number, PendingOperation>()
let worker: Worker | undefined
let nextRequestId = 0

function getWorker() {
  if (worker)
    return worker

  const instance = new Worker(new URL('./classroom-local-ai.worker.ts', import.meta.url), { type: 'module' })
  instance.addEventListener('message', ({ data }: MessageEvent<ClassroomLocalWorkerResponse>) => {
    const operation = pending.get(data.id)
    if (!operation)
      return

    switch (data.kind) {
      case 'progress':
        operation.onProgress?.(data.status)
        break
      case 'text':
        operation.onText?.(data.delta)
        break
      case 'result':
        operation.complete(data.value)
        break
      case 'error':
        operation.fail(new Error(data.message))
        break
    }
  })
  instance.addEventListener('error', () => {
    instance.terminate()
    worker = undefined
    for (const operation of pending.values())
      operation.fail(new Error('AI lokal gagal dimulai di perangkat ini.'))
  })
  worker = instance
  return instance
}

async function runLocalAi(input: LocalAiInput, { signal, onProgress, onText }: LocalChatOptions) {
  signal?.throwIfAborted()
  const instance = getWorker()
  const id = ++nextRequestId

  return new Promise<string | number[]>((resolve, reject) => {
    const cleanup = () => {
      pending.delete(id)
      signal?.removeEventListener('abort', abort)
    }
    const fail = (reason: unknown) => {
      cleanup()
      reject(reason)
    }
    const abort = () => {
      instance.postMessage({ kind: 'cancel', id } satisfies ClassroomLocalWorkerRequest)
      fail(signal?.reason)
    }
    pending.set(id, {
      onProgress,
      onText,
      fail,
      complete(value) {
        cleanup()
        resolve(value)
      },
    })
    signal?.addEventListener('abort', abort, { once: true })

    try {
      instance.postMessage({ ...input, id } satisfies ClassroomLocalWorkerRequest)
    }
    catch (error) {
      fail(error)
    }
  })
}

export async function generateClassroomLocalReply(messages: ClassroomLocalMessage[], options: LocalChatOptions = {}) {
  const requestedTokens = options.maxTokens ?? 128
  const maxTokens = Number.isFinite(requestedTokens) ? Math.max(1, Math.min(192, Math.trunc(requestedTokens))) : 128
  const result = await runLocalAi({ kind: 'generate', messages, maxTokens }, options)
  if (typeof result !== 'string')
    throw new Error('AI lokal mengembalikan respons yang tidak valid.')
  return result
}

export async function embedClassroomLocalText(text: string, options: LocalAiOptions = {}) {
  const result = await runLocalAi({ kind: 'embed', text }, options)
  if (!Array.isArray(result))
    throw new TypeError('AI lokal mengembalikan embedding yang tidak valid.')
  return result
}
