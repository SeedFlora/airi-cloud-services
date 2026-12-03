import { Buffer } from 'node:buffer'
import { createHmac, timingSafeEqual } from 'node:crypto'
import { ApiError } from './http.js'

export const REGISTRATION_MAX_VALIDITY_SECONDS = 7 * 24 * 60 * 60

const invitationPattern = /^([1-9]\d{0,10})\.([\w-]{43})$/u
const emailLocalPart = /^[\w.!#$%&'*+=?^`{|}~/\-]+$/u
const domainLabel = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/u

export function normalizeRegistrationEmail(value) {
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

function invitationKey(secret) {
  if (typeof secret === 'string' && /^[\w-]{43,171}$/u.test(secret)) {
    const key = Buffer.from(secret, 'base64url')
    if (key.length >= 32 && key.toString('base64url') === secret)
      return key
  }
  throw new ApiError(503, 'Pendaftaran kelas belum tersedia. Coba lagi nanti.')
}

function isWithinValidity(expiresAt, now) {
  return Number.isSafeInteger(expiresAt) && expiresAt > now && expiresAt - now <= REGISTRATION_MAX_VALIDITY_SECONDS
}

function signInvitation(email, expiresAt, key) {
  return createHmac('sha256', key).update(`airi:classroom-registration:v1\n${expiresAt}\n${email}`, 'utf8').digest('base64url')
}

/** Issue a code for one email and one expiry (absolute Unix seconds). */
export function createRegistrationInvitation({ email, expiresAt, secret, now = Math.floor(Date.now() / 1000) }) {
  const normalized = normalizeRegistrationEmail(email)
  if (!normalized || !isWithinValidity(expiresAt, now))
    throw new TypeError('Gunakan email valid dan waktu kedaluwarsa dalam tujuh hari ke depan.')
  const signature = signInvitation(normalized, expiresAt, invitationKey(secret))
  return `${expiresAt}.${signature}`
}

export function verifyRegistrationInvitation({ email, inviteCode, secret, now = Math.floor(Date.now() / 1000) }) {
  const key = invitationKey(secret)
  const normalized = normalizeRegistrationEmail(email)
  const parsed = typeof inviteCode === 'string' && inviteCode.length <= 55 ? invitationPattern.exec(inviteCode) : null
  if (!normalized || !parsed || !isWithinValidity(Number(parsed[1]), now))
    return false
  const expected = signInvitation(normalized, Number(parsed[1]), key)
  return timingSafeEqual(Buffer.from(parsed[2], 'ascii'), Buffer.from(expected, 'ascii'))
}
