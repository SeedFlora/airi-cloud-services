export class ApiError extends Error {
  readonly status: number

  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

export function json(body: unknown, status = 200, headers?: HeadersInit) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } })
}

export function errorResponse(error: unknown) {
  const status = error instanceof ApiError ? error.status : 500
  const message = error instanceof ApiError ? error.message : 'Terjadi kesalahan pada server.'
  const headers = status === 401 ? { 'WWW-Authenticate': 'Bearer' } : undefined
  return json({ error: { message, type: status >= 500 ? 'server_error' : 'invalid_request_error' } }, status, headers)
}

export function methodNotAllowed(method: string) {
  return json({ error: { message: 'Metode HTTP tidak didukung.', type: 'invalid_request_error' } }, 405, { Allow: method })
}

export function bearerToken(request: Request) {
  return request.headers.get('Authorization')?.match(/^Bearer ([^\s,]{1,8192})$/i)?.[1]
}

export async function readJson(request: Request, maxBytes: number) {
  if (request.headers.get('Content-Type')?.split(';', 1)[0].trim().toLowerCase() !== 'application/json') {
    throw new ApiError(415, 'Gunakan Content-Type application/json.')
  }
  if (Number(request.headers.get('Content-Length')) > maxBytes)
    throw new ApiError(413, 'Ukuran permintaan melebihi batas.')
  if (!request.body)
    throw new ApiError(400, 'Isi permintaan diperlukan.')

  const reader = request.body.getReader()
  const decoder = new TextDecoder('utf-8', { fatal: true })
  let bytes = 0
  let text = ''
  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done)
        break
      bytes += value.byteLength
      if (bytes > maxBytes) {
        await reader.cancel().catch(() => {})
        throw new ApiError(413, 'Ukuran permintaan melebihi batas.')
      }
      text += decoder.decode(value, { stream: true })
    }
    const body: unknown = JSON.parse(text + decoder.decode())
    if (!isRecord(body))
      throw new ApiError(400, 'Permintaan harus berupa objek JSON.')
    return body
  }
  catch (error) {
    if (error instanceof ApiError)
      throw error
    throw new ApiError(400, 'JSON tidak valid.')
  }
  finally {
    reader.releaseLock()
  }
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}
