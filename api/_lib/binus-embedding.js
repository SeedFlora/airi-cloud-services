import { basename, dirname, resolve, sep } from 'node:path'
import { env } from 'node:process'
import { fileURLToPath } from 'node:url'

import { ApiError } from './http.js'

let embeddingPromise
let requestsInFlight = 0

/** Resolves the same embedding bundle for the deployed service and the offline index builder. */
export function binusEmbeddingModelPath() {
  if (env.VERCEL !== '1' && env.AIRI_BINUS_LOCAL_MODEL_PATH)
    return resolve(env.AIRI_BINUS_LOCAL_MODEL_PATH)
  return fileURLToPath(new URL('../../model/binus-embedding', import.meta.url))
}

async function loadEmbedding() {
  const { env: transformersEnv, pipeline } = await import('@huggingface/transformers')
  const modelPath = binusEmbeddingModelPath()
  transformersEnv.allowRemoteModels = false
  transformersEnv.allowLocalModels = true
  transformersEnv.useFSCache = true
  transformersEnv.localModelPath = dirname(modelPath) + sep
  return pipeline('feature-extraction', basename(modelPath), {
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
}

/** Encodes one passage or query in the pinned Granite q8 CLS space used to build the BINUS index. */
export async function embedBinusQuery(text, signal) {
  const input = typeof text === 'string' ? text.trim() : ''
  if (!input || input.length > 4000)
    throw new ApiError(400, 'Teks pencarian harus berisi antara 1 dan 4.000 karakter.')
  signal?.throwIfAborted()
  if (requestsInFlight >= 4)
    throw new ApiError(429, 'Pencarian sedang sibuk. Coba lagi sebentar lagi.')

  requestsInFlight++
  const deadline = AbortSignal.timeout(15_000)
  try {
    embeddingPromise ??= loadEmbedding().catch((error) => {
      embeddingPromise = undefined
      throw error
    })
    const embedding = await embeddingPromise
    signal?.throwIfAborted()
    deadline.throwIfAborted()
    const output = await embedding(input, { pooling: 'cls', normalize: true })
    signal?.throwIfAborted()
    deadline.throwIfAborted()

    const vector = Array.from(output.data, Number)
    if (vector.length !== 384 || !vector.every(Number.isFinite) || Math.abs(Math.hypot(...vector) - 1) > 1e-4)
      throw new ApiError(502, 'Model pencarian tidak mengembalikan vektor yang valid.')
    return vector
  }
  catch (error) {
    if (signal?.aborted)
      throw signal.reason
    if (deadline.aborted)
      throw new ApiError(504, 'Waktu tunggu pencarian habis. Coba lagi.')
    if (error instanceof ApiError)
      throw error
    console.warn('BINUS embedding inference failed', error instanceof Error ? error.name : 'UnknownError')
    throw new ApiError(503, 'Model pencarian belum tersedia. Coba lagi nanti.')
  }
  finally {
    requestsInFlight--
  }
}
