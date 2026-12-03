import { ApiError, bearerToken, isRecord } from './http.js'

const DATABASE_TIMEOUT = 7_000

/** @typedef {{ token: string, userId: string }} Session */
/** @typedef {'success' | 'upstream_error' | 'client_cancelled'} ChatOutcome */

function supabaseUrl() {
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL
  if (!url)
    throw new ApiError(503, 'Supabase belum dikonfigurasi.')
  return url.replace(/\/+$/, '')
}

function publishableKey() {
  const key = process.env.SUPABASE_PUBLISHABLE_KEY || process.env.VITE_SUPABASE_PUBLISHABLE_KEY
  if (!key)
    throw new ApiError(503, 'Supabase Auth belum dikonfigurasi.')
  return key
}

async function fetchSupabase(path, init) {
  try {
    return await fetch(`${supabaseUrl()}${path}`, {
      ...init,
      redirect: 'error',
      signal: AbortSignal.timeout(DATABASE_TIMEOUT),
    })
  }
  catch (error) {
    if (error instanceof ApiError)
      throw error
    throw new ApiError(503, 'Supabase tidak dapat dihubungi.')
  }
}

/** @param {Request} request @returns {Promise<Session>} */
export async function requireSession(request) {
  const token = bearerToken(request)
  if (!token)
    throw new ApiError(401, 'Masuk untuk menggunakan layanan kelas.')

  const result = await fetchSupabase('/auth/v1/user', {
    headers: { apikey: publishableKey(), Authorization: `Bearer ${token}` },
  })
  if (result.status === 401 || result.status === 403)
    throw new ApiError(401, 'Sesi tidak valid atau sudah berakhir.')
  if (!result.ok)
    throw new ApiError(503, 'Supabase Auth tidak dapat memeriksa sesi.')

  const user = await result.json()
  if (!isRecord(user) || typeof user.id !== 'string' || user.is_anonymous === true)
    throw new ApiError(401, 'Masuk dengan akun kelas untuk melanjutkan.')
  const session = { token, userId: user.id }
  const member = await sessionData('rpc/is_airi_classroom_member', session, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{}',
  })
  if (member === false)
    throw new ApiError(403, 'Akun ini belum terdaftar sebagai peserta kelas.')
  if (member !== true)
    throw new ApiError(503, 'Keanggotaan kelas belum dapat diverifikasi.')
  return session
}

/** @param {string} path @param {Session} session @param {RequestInit} [init] */
export async function sessionData(path, session, init) {
  const headers = new Headers(init?.headers)
  headers.set('apikey', publishableKey())
  headers.set('Authorization', `Bearer ${session.token}`)
  const result = await fetchSupabase(`/rest/v1/${path}`, { ...init, headers })
  if (result.status === 401)
    throw new ApiError(401, 'Sesi tidak valid atau sudah berakhir.')
  if (result.status === 403)
    throw new ApiError(403, 'Akses database ditolak.')
  if (!result.ok)
    throw new ApiError(503, 'Database catatan belum dapat memproses permintaan.')
  return result.json()
}

async function adminRequest(path, params, unavailable = 'Layanan kuota dan metrik belum dikonfigurasi.') {
  const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!key)
    throw new ApiError(503, unavailable)

  const headers = new Headers({ apikey: key, 'Content-Type': 'application/json' })
  if (!key.startsWith('sb_secret_'))
    headers.set('Authorization', `Bearer ${key}`)
  return fetchSupabase(path, {
    method: 'POST',
    headers,
    body: JSON.stringify(params),
  })
}

async function adminRpc(name, params) {
  const result = await adminRequest(`/rest/v1/rpc/${name}`, params)
  if (!result.ok)
    throw new ApiError(503, 'Layanan kuota dan metrik belum tersedia.')
  return result.status === 204 ? null : result.json()
}

const registrationUnavailable = 'Pendaftaran kelas belum tersedia. Coba lagi nanti.'
const registrationRateLimited = 'Terlalu banyak permintaan pendaftaran. Coba lagi nanti.'
const duplicateRegistrationCodes = new Set(['email_exists', 'user_already_exists'])

export async function registerClassroomUser(email, password) {
  const readiness = await adminRequest('/rest/v1/rpc/is_airi_registration_ready', {}, registrationUnavailable).catch(() => null)
  if (readiness?.status === 429)
    throw new ApiError(429, registrationRateLimited)
  if (!readiness?.ok || await readiness.json().catch(() => false) !== true)
    throw new ApiError(503, registrationUnavailable)

  const result = await adminRequest('/auth/v1/admin/users', {
    email,
    password,
    email_confirm: true,
    app_metadata: { airi_classroom_registration: true },
  }, registrationUnavailable).catch(() => {
    throw new ApiError(503, registrationUnavailable)
  })
  if (result.status === 429)
    throw new ApiError(429, registrationRateLimited)

  const data = await result.json().catch(() => null)
  if (result.ok && isRecord(data) && typeof data.id === 'string' && data.id)
    return
  const code = isRecord(data) ? data.error_code : undefined
  if ([400, 409, 422].includes(result.status) && duplicateRegistrationCodes.has(code))
    throw new ApiError(409, 'Email ini sudah memiliki akun. Gunakan menu Masuk.')
  if ([400, 422].includes(result.status) && code === 'weak_password')
    throw new ApiError(400, 'Kata sandi belum cukup kuat. Gunakan kombinasi yang lebih sulit ditebak.')
  throw new ApiError(503, registrationUnavailable)
}

export async function reserveRequest(userId) {
  const allowed = await adminRpc('reserve_airi_request', { p_user_id: userId })
  if (allowed !== true) {
    if (allowed === false)
      throw new ApiError(429, 'Batas pemakaian AI tercapai. Coba lagi nanti.')
    throw new ApiError(503, 'Layanan kuota belum tersedia.')
  }
}

/** @param {ChatOutcome} outcome @param {number} start */
export async function recordResult(outcome, start) {
  try {
    await adminRpc('record_airi_result', { p_outcome: outcome, p_ms: Math.round(performance.now() - start) })
  }
  catch {
    console.warn('AIRI could not record the request metric')
  }
}

export async function readMetrics() {
  return adminRpc('read_airi_metrics', {})
}
