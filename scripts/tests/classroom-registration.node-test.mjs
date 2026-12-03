import assert from 'node:assert/strict'
import { Buffer } from 'node:buffer'
import { createHmac } from 'node:crypto'
import { test } from 'node:test'
import {
  createRegistrationInvitation,
  normalizeRegistrationEmail,
  REGISTRATION_MAX_VALIDITY_SECONDS,
  verifyRegistrationInvitation,
} from '../../api/_lib/classroom-invitation.js'

const app = 'https://airi-cloud-services.vercel.app'
const space = 'https://airi-test.static.hf.space'
const database = 'https://classroom-auth.example.test'
const apiKey = 'sb_secret_fixture_only'
const secret = Buffer.alloc(32, 59).toString('base64url')
const email = 'learner+lab@example.test'
const password = 'contoh-kelas-yang-kuat'
const readyPath = '/rest/v1/rpc/is_airi_registration_ready'
const adminPath = '/auth/v1/admin/users'

Object.assign(process.env, {
  AIRI_REGISTRATION_SECRET: secret,
  CLASSROOM_SPACE_ORIGIN: space,
  SUPABASE_URL: database,
  SUPABASE_SECRET_KEY: apiKey,
  VERCEL_PROJECT_PRODUCTION_URL: new URL(app).hostname,
})
const { default: registration } = await import('../../api/classroom/register.js')

function issue(address = email) {
  return createRegistrationInvitation({ email: address, expiresAt: Math.floor(Date.now() / 1000) + 60, secret })
}

function request({ body = { email, password, inviteCode: issue() }, origin = app, host = app } = {}) {
  return new Request(`${host}/api/classroom/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: origin },
    body: JSON.stringify(body),
  })
}

function mockBackend(t, { readiness = Response.json(true), create = Response.json({ id: 'mock-user-id', provider_secret_details: 'only the provider gets this' }) } = {}) {
  const calls = []
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    const target = new URL(url)
    assert.equal(target.origin, database)
    assert.equal(init.method, 'POST')
    assert.equal(init.redirect, 'error')
    const headers = new Headers(init.headers)
    calls.push({ path: target.pathname, body: JSON.parse(init.body), headers })
    if (target.pathname === readyPath)
      return readiness
    if (target.pathname === adminPath)
      return create
    assert.fail('Registration attempted an unexpected backend route')
  })
  return calls
}

test('canonical invitation includes its domain, expiry, and normalized address', () => {
  const now = 1_800_000_000
  const expiresAt = now + REGISTRATION_MAX_VALIDITY_SECONDS
  const signature = createHmac('sha256', Buffer.from(secret, 'base64url'))
    .update(`airi:classroom-registration:v1\n${expiresAt}\n${email}`)
    .digest('base64url')
  const inviteCode = createRegistrationInvitation({ email: ' LEARNER+Lab@EXAMPLE.TEST ', expiresAt, secret, now })
  assert.equal(inviteCode, `${expiresAt}.${signature}`)
  assert.equal(normalizeRegistrationEmail(' LEARNER+Lab@EXAMPLE.TEST '), email)
  assert.equal(normalizeRegistrationEmail('learner..lab@example.test'), undefined)
  assert.equal(normalizeRegistrationEmail('learner@example.-test'), undefined)
  assert.equal(verifyRegistrationInvitation({ email, inviteCode, secret, now }), true)
  assert.equal(verifyRegistrationInvitation({ email: 'other@example.test', inviteCode, secret, now }), false)
  assert.equal(verifyRegistrationInvitation({ email, inviteCode, secret, now: expiresAt }), false)
  assert.equal(verifyRegistrationInvitation({ email, inviteCode, secret, now: now - 1 }), false)
  assert.equal(verifyRegistrationInvitation({ email, inviteCode: `${expiresAt + 1}.${signature}`, secret, now: now + 1 }), false)
  assert.equal(verifyRegistrationInvitation({ email, inviteCode: `${inviteCode}\n`, secret, now }), false)
  assert.throws(() => createRegistrationInvitation({ email, expiresAt: expiresAt + 1, secret, now }), TypeError)
})

test('declines a code signed for another address before hitting Supabase', async (t) => {
  const calls = mockBackend(t)
  const response = await registration.fetch(request({ body: { email, password, inviteCode: issue('other@example.test') } }))
  assert.equal(response.status, 403)
  assert.equal(response.headers.get('Cache-Control'), 'no-store')
  assert.deepEqual(calls, [])
})

test('rejects passwords with too few characters, too many UTF-8 bytes, or invalid text', async (t) => {
  const calls = mockBackend(t)
  for (const candidate of ['x'.repeat(11), '😀'.repeat(19), `${password}\0`, `${password}\uD800`]) {
    const response = await registration.fetch(request({ body: { email, password: candidate, inviteCode: issue() } }))
    assert.equal(response.status, 400)
  }
  assert.deepEqual(calls, [])
})

test('requires the trigger RPC before creating and auto-confirming a new Auth user', async (t) => {
  const calls = mockBackend(t)
  const exactPassword = ` ${password} `
  const response = await registration.fetch(request({
    origin: space,
    body: { email: ' LEARNER+Lab@EXAMPLE.TEST ', password: exactPassword, inviteCode: issue(), app_metadata: { role: 'service_role' } },
  }))
  assert.equal(response.status, 201)
  assert.equal(response.headers.get('Access-Control-Allow-Origin'), space)
  assert.equal(response.headers.get('Cache-Control'), 'no-store')
  assert.deepEqual(await response.json(), { registered: true })
  assert.deepEqual(calls.map(call => call.path), [readyPath, adminPath])
  assert.deepEqual(calls[0].body, {})
  assert.deepEqual(calls[1].body, {
    email,
    password: exactPassword,
    email_confirm: true,
    app_metadata: { airi_classroom_registration: true },
  })
  for (const call of calls) {
    assert.equal(call.headers.get('apikey'), apiKey)
    assert.equal(call.headers.has('Authorization'), false)
    assert.ok(!Object.hasOwn(call.body, 'inviteCode'))
  }
})

test('fails closed when the guarded enrolment trigger is not ready', async (t) => {
  const calls = mockBackend(t, { readiness: Response.json(false) })
  const response = await registration.fetch(request())
  assert.equal(response.status, 503)
  assert.deepEqual(calls.map(call => call.path), [readyPath])
})

test('reports a verified duplicate without overwriting or reading the existing user', async (t) => {
  const calls = mockBackend(t, {
    create: Response.json({ error_code: 'email_exists', msg: 'provider details about an existing account' }, { status: 422 }),
  })
  const response = await registration.fetch(request())
  assert.equal(response.status, 409)
  assert.deepEqual(await response.json(), {
    error: { message: 'Email ini sudah memiliki akun. Gunakan menu Masuk.', type: 'invalid_request_error' },
  })
  assert.deepEqual(calls.map(call => call.path), [readyPath, adminPath])
})

test('does not infer duplicates from upstream messages and sanitizes other failures', async (t) => {
  const calls = mockBackend(t, {
    create: Response.json({ error_code: 'unavailable', msg: 'fake duplicate message with a private backend detail' }, { status: 422 }),
  })
  const response = await registration.fetch(request())
  assert.equal(response.status, 503)
  assert.deepEqual(await response.json(), {
    error: { message: 'Pendaftaran kelas belum tersedia. Coba lagi nanti.', type: 'server_error' },
  })
  assert.deepEqual(calls.map(call => call.path), [readyPath, adminPath])
})

test('reports a verified weak password without exposing provider details', async (t) => {
  const calls = mockBackend(t, {
    create: Response.json({ error_code: 'weak_password', msg: 'provider-only rejection details' }, { status: 422 }),
  })
  const response = await registration.fetch(request())
  assert.equal(response.status, 400)
  assert.deepEqual(await response.json(), {
    error: { message: 'Kata sandi belum cukup kuat. Gunakan kombinasi yang lebih sulit ditebak.', type: 'invalid_request_error' },
  })
  assert.deepEqual(calls.map(call => call.path), [readyPath, adminPath])
})

for (const stage of ['readiness', 'create']) {
  test(`reports rate limiting during ${stage} without exposing provider details`, async (t) => {
    const calls = mockBackend(t, {
      [stage]: Response.json({ msg: 'provider-only rate limit details' }, { status: 429 }),
    })
    const response = await registration.fetch(request())
    assert.equal(response.status, 429)
    assert.deepEqual(await response.json(), {
      error: { message: 'Terlalu banyak permintaan pendaftaran. Coba lagi nanti.', type: 'invalid_request_error' },
    })
    assert.deepEqual(calls.map(call => call.path), stage === 'readiness' ? [readyPath] : [readyPath, adminPath])
  })
}

test('accepts approved HF preflight and rejects other origins even on an alias host', async (t) => {
  const calls = mockBackend(t)
  const preflight = await registration.fetch(new Request(`${app}/api/classroom/register`, {
    method: 'OPTIONS',
    headers: { Origin: space, 'Access-Control-Request-Method': 'POST', 'Access-Control-Request-Headers': 'content-type' },
  }))
  assert.equal(preflight.status, 204)
  assert.equal(preflight.headers.get('Access-Control-Allow-Origin'), space)
  assert.equal(preflight.headers.get('Cache-Control'), 'no-store')
  const alias = 'https://test-branch-preview.vercel.app'
  for (const host of [app, alias]) {
    const response = await registration.fetch(request({ origin: alias, host }))
    assert.equal(response.status, 403)
    assert.equal(response.headers.has('Access-Control-Allow-Origin'), false)
    assert.equal(response.headers.get('Cache-Control'), 'no-store')
  }
  assert.deepEqual(calls, [])
})
