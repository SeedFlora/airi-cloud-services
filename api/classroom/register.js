import { env } from 'node:process'

import { ApiError, errorResponse, json, methodNotAllowed, readJson, withClassroomCors } from '../_lib/http.js'
import { requestClassroomRegistration } from '../_lib/supabase.js'

const defaultAppOrigin = 'https://airi-cloud-services.vercel.app'
const emailLocalPart = /^[\w.!#$%&'*+=?^`{|}~/-]+$/u
const domainLabel = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/u

function canonicalAppOrigin() {
  const hostname = env.VERCEL_PROJECT_PRODUCTION_URL
  if (hostname) {
    const origin = `https://${hostname}`
    if (URL.parse(origin)?.origin === origin)
      return origin
  }
  return defaultAppOrigin
}

function normalizeRegistrationEmail(value) {
  if (typeof value !== 'string')
    return undefined
  const trimmed = value.trim()
  if (trimmed.length > 254 || !/^[\x21-\x7E]+$/u.test(trimmed))
    return undefined
  const email = trimmed.toLowerCase()
  const parts = email.split('@')
  if (parts.length !== 2)
    return undefined
  const [local, domain] = parts
  if (local.length > 64 || !emailLocalPart.test(local) || local.startsWith('.') || local.endsWith('.') || local.includes('..'))
    return undefined
  const labels = domain.split('.')
  if (labels.length < 2 || !labels.every(label => domainLabel.test(label)))
    return undefined
  return email
}

export default {
  fetch: withClassroomCors('POST', async (request) => {
    if (request.method !== 'POST')
      return methodNotAllowed('POST')

    try {
      const body = await readJson(request, 2048)
      if (Object.keys(body).length !== 1)
        throw new ApiError(400, 'Pengajuan hanya menerima alamat email.')
      const email = normalizeRegistrationEmail(body.email)
      if (!email)
        throw new ApiError(400, 'Masukkan email yang valid.')

      await requestClassroomRegistration(email)
      return json({ requested: true }, 202)
    }
    catch (error) {
      return errorResponse(error)
    }
  }, { canonicalOrigin: canonicalAppOrigin() }),
}
