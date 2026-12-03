import { Buffer } from 'node:buffer'
import { normalizeRegistrationEmail, verifyRegistrationInvitation } from '../_lib/classroom-invitation.js'
import { ApiError, errorResponse, json, methodNotAllowed, readJson, withClassroomCors } from '../_lib/http.js'
import { registerClassroomUser } from '../_lib/supabase.js'

const defaultAppOrigin = 'https://airi-cloud-services.vercel.app'

function canonicalAppOrigin() {
  const hostname = process.env.VERCEL_PROJECT_PRODUCTION_URL
  if (hostname) {
    const origin = `https://${hostname}`
    if (URL.parse(origin)?.origin === origin)
      return origin
  }
  return defaultAppOrigin
}

function validPassword(value) {
  return typeof value === 'string' && value.isWellFormed() && value.trim() !== ''
    && !/\p{Cc}/u.test(value) && Buffer.byteLength(value, 'utf8') <= 72 && [...value].length >= 12
}

export default {
  fetch: withClassroomCors('POST', async (request) => {
    if (request.method !== 'POST')
      return methodNotAllowed('POST')

    try {
      const body = await readJson(request, 2048)
      const email = normalizeRegistrationEmail(body.email)
      const { password, inviteCode } = body
      if (!email)
        throw new ApiError(400, 'Masukkan email yang valid.')
      if (!validPassword(password))
        throw new ApiError(400, 'Kata sandi harus memiliki minimal 12 karakter dan maksimal 72 byte UTF-8, tanpa karakter kontrol.')
      if (!verifyRegistrationInvitation({ email, inviteCode, secret: process.env.AIRI_REGISTRATION_SECRET }))
        throw new ApiError(403, 'Kode undangan tidak valid atau sudah kedaluwarsa.')

      await registerClassroomUser(email, password)
      return json({ registered: true }, 201)
    }
    catch (error) {
      return errorResponse(error)
    }
  }, { canonicalOrigin: canonicalAppOrigin() }),
}
