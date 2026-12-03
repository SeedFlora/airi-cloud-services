import assert from 'node:assert/strict'

import { env } from 'node:process'
import { test } from 'node:test'

const app = 'https://airi-cloud-services.vercel.app'
const space = 'https://airi-test.static.hf.space'
const database = 'https://classroom-auth.example.test'
const apiKey = 'sb_secret_fixture_only'
const email = 'learner+lab@example.test'
const registrationRpc = '/rest/v1/rpc/request_airi_classroom_registration'

Object.assign(env, {
  CLASSROOM_SPACE_ORIGIN: space,
  SUPABASE_URL: database,
  SUPABASE_SECRET_KEY: apiKey,
  VERCEL_PROJECT_PRODUCTION_URL: new URL(app).hostname,
})
const { default: registration } = await import('../../api/classroom/register.js')

function request({ body = { email }, origin = app, host = app } = {}) {
  return new Request(`${host}/api/classroom/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Origin': origin },
    body: JSON.stringify(body),
  })
}

function mockBackend(t, response = Response.json(true)) {
  const calls = []
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    const target = new URL(url)
    assert.equal(target.origin, database)
    assert.equal(target.pathname, registrationRpc)
    assert.equal(init.method, 'POST')
    assert.equal(init.redirect, 'error')
    const headers = new Headers(init.headers)
    assert.equal(headers.get('apikey'), apiKey)
    assert.equal(headers.has('Authorization'), false)
    calls.push(JSON.parse(init.body))
    return response.clone()
  })
  return calls
}

test('queues the normalized address through one private RPC and returns only acknowledgment', async (t) => {
  const calls = mockBackend(t)
  for (const origin of [space, app]) {
    const response = await registration.fetch(request({ origin, body: { email: ' LEARNER+Lab@EXAMPLE.TEST ' } }))
    assert.equal(response.status, 202)
    assert.equal(response.headers.get('Cache-Control'), 'no-store')
    assert.deepEqual(await response.json(), { requested: true })
    if (origin === space)
      assert.equal(response.headers.get('Access-Control-Allow-Origin'), space)
  }
  assert.deepEqual(calls, [{ p_email: email }, { p_email: email }])
})

test('rejects malformed addresses and any extra fields before reaching the database', async (t) => {
  const calls = mockBackend(t)
  for (const body of [
    { email: 'learner..lab@example.test' },
    { email: 'learner@example.-test' },
    { email: 'learner @example.test' },
    { email: 'tmp@example.test\na@b.test' },
    { email: null },
    { email, password: 'unused-synthetic-password' },
    { email, inviteCode: 'unused-synthetic-code' },
  ]) {
    const response = await registration.fetch(request({ body }))
    assert.equal(response.status, 400)
  }
  assert.deepEqual(calls, [])
})

test('rejects an oversized body without reaching the database', async (t) => {
  const calls = mockBackend(t)
  const response = await registration.fetch(request({ body: { email: 'a'.repeat(2500) } }))
  assert.equal(response.status, 413)
  assert.deepEqual(calls, [])
})

for (const [scenario, response] of [
  ['the bounded queue is full', Response.json(false)],
  ['the backend rate limits', Response.json({ details: 'provider-only information' }, { status: 429 })],
]) {
  test(`reports safe rate limiting when ${scenario}`, async (t) => {
    const calls = mockBackend(t, response)
    const result = await registration.fetch(request())
    assert.equal(result.status, 429)
    assert.deepEqual(await result.json(), {
      error: { message: 'Terlalu banyak permintaan pendaftaran. Coba lagi nanti.', type: 'invalid_request_error' },
    })
    assert.deepEqual(calls, [{ p_email: email }])
  })
}

test('fails closed on an unavailable or unrecognized RPC response', async (t) => {
  for (const backend of [
    Response.json({ details: 'provider-only information about the address' }, { status: 404 }),
    Response.json({ requested: true, email }),
  ]) {
    const calls = mockBackend(t, backend)
    const response = await registration.fetch(request())
    assert.equal(response.status, 503)
    assert.deepEqual(await response.json(), {
      error: { message: 'Pendaftaran kelas belum tersedia. Coba lagi nanti.', type: 'server_error' },
    })
    assert.deepEqual(calls, [{ p_email: email }])
    t.mock.restoreAll()
  }
})

test('accepts approved HF preflight and rejects other origins even on an alias host', async (t) => {
  const calls = mockBackend(t)
  const preflight = await registration.fetch(new Request(`${app}/api/classroom/register`, {
    method: 'OPTIONS',
    headers: { 'Origin': space, 'Access-Control-Request-Method': 'POST', 'Access-Control-Request-Headers': 'content-type' },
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
