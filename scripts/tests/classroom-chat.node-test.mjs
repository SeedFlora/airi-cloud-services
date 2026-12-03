import assert from 'node:assert/strict'

import { env } from 'node:process'
import { afterEach, beforeEach, test } from 'node:test'

import chat from '../../api/hf/v1/chat/completions.js'
import models from '../../api/hf/v1/models.js'

const apiOrigin = 'https://example.com'
const supabaseOrigin = 'https://database.example.com'
const gatewayOrigin = 'https://ai-gateway.vercel.sh'
const gatewayModel = 'alibaba/qwen3.5-flash'
const projectToken = 'fixture-oidc'
const userToken = 'fixture-classroom-session'
const settings = {
  AIRI_CLASSROOM_CHAT_BACKEND: 'vercel-gateway',
  AI_GATEWAY_API_KEY: 'fixture-unused-key',
  HF_TOKEN: 'fixture-legacy-hf',
  SUPABASE_PUBLISHABLE_KEY: 'fixture-publishable',
  SUPABASE_SECRET_KEY: 'fixture-supabase-secret',
  SUPABASE_URL: supabaseOrigin,
  VERCEL: '1',
  VERCEL_ENV: 'production',
  VERCEL_OIDC_TOKEN: 'fixture-local-oidc',
}
const messages = [{ role: 'user', content: 'What is cloud computing?' }]
const successCompletion = { choices: [{ message: { role: 'assistant', content: 'On-demand computing resources over the network.' } }] }

let previousEnv
beforeEach(() => {
  previousEnv = Object.fromEntries(Object.keys(settings).map(key => [key, env[key]]))
  Object.assign(env, settings)
})

afterEach(() => {
  for (const [key, value] of Object.entries(previousEnv)) {
    if (value === undefined)
      delete env[key]
    else
      env[key] = value
  }
})

function mockServices(t, gatewayResponse, legacyResponse) {
  const requests = []
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    const target = new URL(url)
    const options = init ?? {}
    const headers = new Headers(options.headers)
    const body = options.body === undefined ? undefined : JSON.parse(options.body)
    requests.push({ target, headers, body, options })

    if (target.origin === supabaseOrigin) {
      switch (target.pathname) {
        case '/auth/v1/user':
          assert.equal(headers.get('Authorization'), `Bearer ${userToken}`)
          return Response.json({ id: 'fixture-user-id' })
        case '/rest/v1/rpc/is_airi_classroom_member':
          assert.equal(headers.get('Authorization'), `Bearer ${userToken}`)
          return Response.json(true)
        case '/rest/v1/rpc/reserve_airi_request':
          assert.deepEqual(body, { p_user_id: 'fixture-user-id' })
          return Response.json(true)
        case '/rest/v1/rpc/record_airi_result':
          return new Response(null, { status: 204 })
        case '/rest/v1/cloud_documents':
          return Response.json([])
      }
    }

    if (target.origin === gatewayOrigin && gatewayResponse)
      return gatewayResponse()
    if (target.origin === 'https://router.huggingface.co' && legacyResponse)
      return legacyResponse()
    throw new Error(`Unexpected mocked destination: ${target.origin}${target.pathname}`)
  })
  return requests
}

function requestChat(body, { auth = userToken, oidc = projectToken } = {}) {
  const headers = new Headers({ 'Content-Type': 'application/json' })
  if (auth)
    headers.set('Authorization', `Bearer ${auth}`)
  if (oidc)
    headers.set('x-vercel-oidc-token', oidc)
  return chat.fetch(new Request(`${apiOrigin}/api/hf/v1/chat/completions`, {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
  }))
}

function recordedOutcomes(requests) {
  return requests
    .filter(({ target }) => target.pathname === '/rest/v1/rpc/record_airi_result')
    .map(({ body }) => body.p_outcome)
}

test('requires a classroom session before chat, model listing, or any outbound request', async (t) => {
  const requests = mockServices(t)
  const chatResponse = await requestChat({ messages, stream: true }, { auth: null })
  const modelsResponse = await models.fetch(new Request(`${apiOrigin}/api/hf/v1/models`))
  assert.equal(chatResponse.status, 401)
  assert.equal(modelsResponse.status, 401)
  assert.deepEqual(requests, [])
})

test('routes only pinned Alibaba Qwen with bounded non-reasoning SSE and no server notes', async (t) => {
  const sse = 'data: {"choices":[{"delta":{"content":"Cloud computing"}}]}\n\ndata: [DONE]\n\n'
  const requests = mockServices(t, () => new Response(sse, { headers: { 'Content-Type': 'text/event-stream' } }))
  const response = await requestChat({ messages, stream: true, use_notes: true, model: 'arbitrary-browser-model', max_tokens: 8192 })
  assert.equal(response.status, 200)
  assert.match(response.headers.get('Content-Type'), /^text\/event-stream/)
  assert.equal(await response.text(), sse)
  assert.deepEqual(requests.map(({ target }) => target.pathname), [
    '/auth/v1/user',
    '/rest/v1/rpc/is_airi_classroom_member',
    '/rest/v1/rpc/reserve_airi_request',
    '/v1/chat/completions',
    '/rest/v1/rpc/record_airi_result',
  ])
  const upstream = requests[3]
  assert.equal(upstream.target.origin, gatewayOrigin)
  assert.equal(upstream.headers.get('Authorization'), `Bearer ${projectToken}`)
  assert.equal(upstream.headers.get('x-vercel-oidc-token'), null)
  assert.equal(upstream.options.redirect, 'error')
  assert(upstream.options.signal instanceof AbortSignal)
  assert.deepEqual(upstream.body, {
    model: gatewayModel,
    messages,
    stream: true,
    max_completion_tokens: 256,
    reasoning: { effort: 'none', exclude: true },
    providerOptions: { gateway: { only: ['alibaba'] } },
  })
  assert.deepEqual(recordedOutcomes(requests), ['success'])
})

test('lists the pinned model and only uses an env OIDC token outside Vercel Functions', async (t) => {
  delete env.VERCEL
  const requests = mockServices(t, () => Response.json(successCompletion))
  const listing = await models.fetch(new Request(`${apiOrigin}/api/hf/v1/models`, {
    headers: { Authorization: `Bearer ${userToken}` },
  }))
  assert.equal(listing.status, 200)
  assert.deepEqual((await listing.json()).data, [{ id: gatewayModel, object: 'model', created: 0, owned_by: 'alibaba' }])

  const response = await requestChat({ messages, use_notes: false }, { oidc: 'fixture-untrusted-header' })
  assert.deepEqual(await response.json(), successCompletion)
  const upstream = requests.find(({ target }) => target.origin === gatewayOrigin)
  assert.equal(upstream.headers.get('Authorization'), `Bearer ${settings.VERCEL_OIDC_TOKEN}`)
  assert.equal(upstream.body.stream, false)
})

test('lists the pinned CPU model for classroom members without starting inference', async (t) => {
  env.AIRI_CLASSROOM_CHAT_BACKEND = 'vercel-cpu'
  const requests = mockServices(t)
  const response = await models.fetch(new Request(`${apiOrigin}/api/hf/v1/models`, {
    headers: { Authorization: `Bearer ${userToken}` },
  }))
  assert.equal(response.status, 200)
  assert.deepEqual((await response.json()).data, [{
    id: 'budijuarto/airi-cloud-chat-qwen2-5-0-5b-onnx',
    object: 'model',
    created: 0,
    owned_by: 'airi',
  }])
  assert.deepEqual(requests.map(({ target }) => target.pathname), ['/auth/v1/user', '/rest/v1/rpc/is_airi_classroom_member'])
})

test('fails closed without deployment OIDC, an alternate backend, or an API key fallback', async (t) => {
  const requests = mockServices(t)
  const missingOidc = await requestChat({ messages, use_notes: false }, { oidc: null })
  assert.equal(missingOidc.status, 503)
  assert.deepEqual(recordedOutcomes(requests), ['upstream_error'])

  env.AIRI_CLASSROOM_CHAT_BACKEND = 'unknown'
  const misconfigured = await requestChat({ messages })
  assert.equal(misconfigured.status, 503)
  assert.equal(requests.filter(({ target }) => target.pathname === '/rest/v1/rpc/reserve_airi_request').length, 1)
  assert(requests.every(({ target }) => target.origin === supabaseOrigin))
})

test('sanitizes upstream credit errors and records one unsuccessful reserved request', async (t) => {
  const requests = mockServices(t, () => Response.json({ error: 'fixture-internal-upstream-details' }, { status: 402 }))
  const response = await requestChat({ messages, stream: true })
  assert.equal(response.status, 402)
  assert.match((await response.json()).error.message, /^Kredit AI kelas tidak tersedia/)
  assert.equal(requests.filter(({ target }) => target.origin === gatewayOrigin).length, 1)
  assert.deepEqual(recordedOutcomes(requests), ['upstream_error'])
})

test('rejects a chat history beyond the existing bound without reserving or querying AI', async (t) => {
  const requests = mockServices(t)
  const response = await requestChat({ messages: [{ role: 'user', content: 'x'.repeat(20_001) }] })
  assert.equal(response.status, 413)
  assert.deepEqual(requests.map(({ target }) => target.pathname), ['/auth/v1/user', '/rest/v1/rpc/is_airi_classroom_member'])
})

test('keeps the default Hugging Face mode, model, and legacy notes lookup', async (t) => {
  delete env.AIRI_CLASSROOM_CHAT_BACKEND
  const requests = mockServices(t, undefined, () => Response.json(successCompletion))
  const response = await requestChat({ messages })
  assert.equal(response.status, 200)
  assert.deepEqual(await response.json(), successCompletion)
  assert(requests.some(({ target }) => target.pathname === '/rest/v1/cloud_documents'))
  const upstream = requests.find(({ target }) => target.origin === 'https://router.huggingface.co')
  assert.equal(upstream.body.model, 'openai/gpt-oss-20b')
  assert.equal(upstream.body.max_tokens, 1024)
  assert.deepEqual(recordedOutcomes(requests), ['success'])
})
