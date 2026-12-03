import { env } from 'node:process'

import { cpuModelId, requestCpuCompletion } from './classroom-cpu.js'
import { ApiError } from './http.js'
import { CHAT_MODEL, requestChat } from './hugging-face.js'

const GATEWAY_MODEL = 'alibaba/qwen3.5-flash'
const GATEWAY_URL = 'https://ai-gateway.vercel.sh/v1/chat/completions'

async function requestGatewayChat(messages, stream, request) {
  // Vercel injects the invocation token in deployed Functions. The env token is for local development.
  // https://vercel.com/docs/oidc#in-vercel-functions
  const token = env.VERCEL === '1' && env.VERCEL_ENV !== 'development'
    ? request.headers.get('x-vercel-oidc-token')
    : env.VERCEL_OIDC_TOKEN
  if (!token)
    throw new ApiError(503, 'Layanan AI kelas belum dapat diakses. Hubungi pengelola kelas.')

  const deadline = AbortSignal.timeout(60_000)
  let upstream
  try {
    upstream = await fetch(GATEWAY_URL, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: GATEWAY_MODEL,
        messages,
        stream,
        max_completion_tokens: 256,
        reasoning: { effort: 'none', exclude: true },
        providerOptions: { gateway: { only: ['alibaba'] } },
      }),
      redirect: 'error',
      signal: AbortSignal.any([request.signal, deadline]),
    })
  }
  catch {
    if (deadline.aborted)
      throw new ApiError(504, 'Waktu tunggu layanan AI kelas habis. Coba lagi.')
    throw new ApiError(502, 'Layanan AI kelas belum dapat dihubungi. Coba lagi.')
  }

  if (!upstream.ok) {
    await upstream.body?.cancel().catch(() => {})
    if (upstream.status === 402)
      throw new ApiError(402, 'Kredit AI kelas tidak tersedia. Hubungi pengelola kelas.')
    if (upstream.status === 429)
      throw new ApiError(429, 'Layanan AI kelas sedang mencapai batas pemakaian. Coba lagi nanti.')
    if ([401, 403, 503].includes(upstream.status))
      throw new ApiError(503, 'Layanan AI kelas belum dapat diakses. Hubungi pengelola kelas.')
    throw new ApiError(502, 'Layanan AI kelas gagal memproses permintaan. Coba lagi.')
  }
  return upstream
}

const gateway = {
  model: GATEWAY_MODEL,
  owner: 'alibaba',
  serverSearchNotes: false,
  requestCompletion: requestGatewayChat,
}

const huggingFace = {
  model: CHAT_MODEL,
  owner: 'openai',
  serverSearchNotes: true,
  requestCompletion: (messages, stream, request) => requestChat(messages, stream, request.signal),
}

const cpu = {
  model: cpuModelId,
  owner: 'airi',
  serverSearchNotes: false,
  requestCompletion: requestCpuCompletion,
  responseHeaders: { 'X-AIRI-Chat-Backend': 'vercel-cpu' },
}

/** Chooses the deployment backend before any inference request is sent. */
export function classroomChatBackend() {
  switch (env.AIRI_CLASSROOM_CHAT_BACKEND) {
    case 'vercel-gateway':
      return gateway
    case 'vercel-cpu':
      return cpu
    case 'hugging-face':
    case undefined:
      return huggingFace
    default:
      throw new ApiError(503, 'Konfigurasi layanan AI kelas tidak valid. Hubungi pengelola kelas.')
  }
}
