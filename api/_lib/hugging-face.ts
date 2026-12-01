import { ApiError } from './http.js'

export const CHAT_MODEL = 'openai/gpt-oss-20b'
const EMBEDDING_MODEL = 'ibm-granite/granite-embedding-97m-multilingual-r2'
const HF_ROUTER = 'https://router.huggingface.co'

async function inference(path: string, body: unknown, signal: AbortSignal) {
  const token = process.env.HF_TOKEN
  if (!token)
    throw new ApiError(503, 'Token inferensi Hugging Face belum dikonfigurasi.')

  let upstream: Response
  try {
    upstream = await fetch(`${HF_ROUTER}${path}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      redirect: 'error',
      signal,
    })
  }
  catch {
    if (signal.reason?.name === 'TimeoutError')
      throw new ApiError(504, 'Waktu tunggu inferensi Hugging Face habis.')
    throw new ApiError(502, 'Hugging Face tidak dapat dihubungi.')
  }
  if (!upstream.ok) {
    await upstream.body?.cancel().catch(() => {})
    if ([401, 402, 403, 429, 503].includes(upstream.status))
      throw new ApiError(503, 'Inferensi Hugging Face belum tersedia. Periksa konfigurasi atau kuota.')
    throw new ApiError(502, 'Hugging Face gagal memproses permintaan AI.')
  }
  return upstream
}

export async function embed(text: string, signal: AbortSignal): Promise<number[]> {
  const response = await inference(`/hf-inference/models/${EMBEDDING_MODEL}/pipeline/feature-extraction`, {
    inputs: text,
    parameters: { normalize: true, truncate: true },
  }, AbortSignal.any([signal, AbortSignal.timeout(15_000)]))
  const value: unknown = await response.json()
  const vector: unknown = Array.isArray(value) && value.length === 1 ? value[0] : value

  if (!Array.isArray(vector) || vector.length !== 384 || !vector.every(dimension => typeof dimension === 'number' && Number.isFinite(dimension)))
    throw new ApiError(502, 'Model embedding mengembalikan vektor yang tidak valid.')
  if (!vector.some(dimension => dimension !== 0))
    throw new ApiError(502, 'Model embedding mengembalikan vektor nol.')
  return vector
}

export function requestChat(messages: { role: string, content: string }[], stream: boolean, signal: AbortSignal) {
  return inference('/v1/chat/completions', {
    model: CHAT_MODEL,
    messages,
    stream,
    max_tokens: 1024,
  }, AbortSignal.any([signal, AbortSignal.timeout(35_000)]))
}
