import { env } from 'node:process'

export class ApiError extends Error {
  /** @param {number} status @param {string} message */
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

export function json(body, status = 200, headers) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } })
}

export function errorResponse(error) {
  const status = error instanceof ApiError ? error.status : 500
  const message = error instanceof ApiError ? error.message : 'Terjadi kesalahan pada server.'
  const headers = status === 401 ? { 'WWW-Authenticate': 'Bearer' } : undefined
  return json({ error: { message, type: status >= 500 ? 'server_error' : 'invalid_request_error' } }, status, headers)
}

export function methodNotAllowed(method) {
  return json({ error: { message: 'Metode HTTP tidak didukung.', type: 'invalid_request_error' } }, 405, { Allow: method })
}

const allowedClassroomHeaders = ['authorization', 'content-type']

function readClassroomSpaceOrigin() {
  const value = env.CLASSROOM_SPACE_ORIGIN
  const url = URL.parse(value ?? '')
  if (url?.protocol === 'https:' && (value === url.origin || value === `${url.origin}/`))
    return url.origin
}

/**
 * @param {'GET' | 'POST'} method
 * @param {(request: Request) => Response | Promise<Response>} handle
 * @param {{ canonicalOrigin?: string }} [options]
 */
export function withClassroomCors(method, handle, { canonicalOrigin } = {}) {
  const classroomSpaceOrigin = readClassroomSpaceOrigin()
  return async function (request) {
    const origin = request.headers.get('Origin')
    const headers = new Headers({ Vary: 'Origin' })
    let response

    if (origin === classroomSpaceOrigin) {
      headers.set('Access-Control-Allow-Origin', classroomSpaceOrigin)
      if (request.method === 'OPTIONS') {
        const requestedMethod = request.headers.get('Access-Control-Request-Method')
        const requestedHeaders = request.headers.get('Access-Control-Request-Headers')
          ?.split(',')
          .map(name => name.trim().toLowerCase()) ?? []
        headers.append('Vary', 'Access-Control-Request-Method, Access-Control-Request-Headers')
        if (requestedMethod !== method || !requestedHeaders.every(name => allowedClassroomHeaders.includes(name))) {
          response = errorResponse(new ApiError(403, 'Permintaan dari Space tidak diizinkan.'))
        }
        else {
          headers.set('Access-Control-Allow-Methods', method)
          headers.set('Access-Control-Allow-Headers', 'Authorization, Content-Type')
          headers.set('Access-Control-Max-Age', '600')
          response = new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } })
        }
      }
    }
    else if (origin && (origin !== new URL(request.url).origin || (canonicalOrigin && origin !== canonicalOrigin))) {
      response = errorResponse(new ApiError(403, 'Origin yang meminta akses tidak diizinkan.'))
    }

    response ??= await handle(request)
    const responseHeaders = new Headers(response.headers)
    for (const [name, value] of headers) {
      if (name === 'vary')
        responseHeaders.append(name, value)
      else
        responseHeaders.set(name, value)
    }
    return new Response(response.body, { status: response.status, statusText: response.statusText, headers: responseHeaders })
  }
}

export function bearerToken(request) {
  return request.headers.get('Authorization')?.match(/^Bearer ([^\s,]{1,8192})$/i)?.[1]
}

export async function readJson(request, maxBytes) {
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
    const body = JSON.parse(text + decoder.decode())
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

export function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}
