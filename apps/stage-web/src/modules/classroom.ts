import type { Session } from '@supabase/supabase-js'

import { useConsciousnessStore } from '@proj-airi/stage-ui/stores/modules/consciousness'
import { useProviderConfigStore } from '@proj-airi/stage-ui/stores/providers/config'
import { useProviderStore } from '@proj-airi/stage-ui/stores/providers/provider'
import { createClient } from '@supabase/supabase-js'
import { computed, shallowRef } from 'vue'

import { classroomLocalModel } from './classroom-chat-model'
import { classroomLocalChat, classroomLocalModels, classroomLocalNote } from './classroom-local-fetch'
import { classroomApiOrigin, isClassroomSpace } from './hosting'

export const classroomMode = import.meta.env.VITE_CLASSROOM_MODE === '1'
const chatBackend = import.meta.env.VITE_CLASSROOM_CHAT_BACKEND
const classroomRemoteModel = chatBackend === 'vercel-gateway'
  ? 'alibaba/qwen3.5-flash'
  : chatBackend === 'vercel-cpu' ? classroomLocalModel : undefined
export const classroomLocalAi = classroomRemoteModel !== undefined || isClassroomSpace || import.meta.env.VITE_CLASSROOM_LOCAL_AI === '1'
export const classroomModel = classroomRemoteModel ?? (classroomLocalAi ? classroomLocalModel : 'openai/gpt-oss-20b')

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

export const classroomClient = classroomMode && classroomApiOrigin && supabaseUrl && publishableKey
  ? createClient(supabaseUrl, publishableKey, {
      auth: { detectSessionInUrl: false, storage: window.sessionStorage },
    })
  : undefined

export const classroomSession = shallowRef<Session | null>(null)
export const classroomOwner = computed(() => classroomSession.value ? `classroom:${classroomSession.value.user.id}` : null)

const apiPath = '/api/hf/v1'
const modelsPath = `${apiPath}/models`
const chatPath = `${apiPath}/chat/completions`
const notesPath = '/api/notes'
const binusMaterialPath = '/api/classroom/binus-material'
const apiRoutes = new Set([modelsPath, chatPath, notesPath])
const providerId = 'classroom-hf'

export function saveClassroomNote(title: string, content: string) {
  if (!classroomApiOrigin)
    return Promise.resolve(Response.json({ error: { message: 'API kelas belum dikonfigurasi.' } }, { status: 503 }))

  return fetch(new URL(notesPath, classroomApiOrigin), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, content }),
  })
}

/** Attach the session only to the three classroom routes on the configured origin. */
export function installClassroomTransport() {
  if (!classroomClient || !classroomApiOrigin || !supabaseUrl || !publishableKey)
    return

  const auth = classroomClient.auth
  const projectUrl = supabaseUrl
  const publicKey = publishableKey
  const fetchDefault = window.fetch.bind(window)
  window.fetch = async (input, init) => {
    const resource = input instanceof Request ? input.url : input
    const url = new URL(resource, window.location.href)
    if (url.origin !== classroomApiOrigin || url.username || url.password || !apiRoutes.has(url.pathname))
      return fetchDefault(input, init)

    const { data } = await auth.getSession()
    if (!data.session)
      return Response.json({ error: { message: 'Masuk kembali untuk melanjutkan.' } }, { status: 401 })

    if (classroomLocalAi) {
      if (classroomSession.value?.user.id !== data.session.user.id)
        return Response.json({ error: { message: 'Akun ini belum memiliki akses ke kelas AIRI.' } }, { status: 403 })

      const request = new Request(input instanceof Request ? input : url, init)
      const method = url.pathname === modelsPath ? 'GET' : 'POST'
      if (request.method !== method)
        return Response.json({ error: { message: 'Metode HTTP tidak didukung.' } }, { status: 405, headers: { Allow: method } })
      if (url.pathname === modelsPath)
        return classroomLocalModels(classroomModel)

      // Pin the data request to the same user's token even if the browser session changes while weights load.
      const { access_token: token, user } = data.session
      const client = createClient(projectUrl, publicKey, { accessToken: async () => token })
      if (url.pathname === notesPath)
        return classroomLocalNote(request, client)
      if (!classroomRemoteModel)
        return classroomLocalChat(request, client)

      function postClassroom(path: string, body: unknown, signal: AbortSignal) {
        if (classroomSession.value?.user.id !== user.id)
          return Promise.resolve(Response.json({ error: { message: 'Masuk kembali untuk melanjutkan.' } }, { status: 401 }))
        return fetchDefault(new URL(path, url), {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
          credentials: 'omit',
          redirect: 'error',
          signal,
        })
      }
      const findBinusTopic = import.meta.env.VITE_AIRI_BINUS_VECTOR_SEARCH === '1'
        ? async (query: string, signal: AbortSignal) => {
            const response = await postClassroom(binusMaterialPath, { query }, AbortSignal.any([signal, AbortSignal.timeout(16_000)]))
            if (!response.ok)
              return
            const result = await response.json()
            if (typeof result?.topic_id === 'string')
              return result.topic_id
          }
        : undefined

      return classroomLocalChat(request, client, {
        model: classroomRemoteModel,
        complete: (body, signal) => postClassroom(chatPath, body, signal),
        findBinusTopic,
      })
    }

    const headers = new Headers(init?.headers ?? (input instanceof Request ? input.headers : undefined))
    headers.set('Authorization', `Bearer ${data.session.access_token}`)
    return fetchDefault(input, { ...init, headers, credentials: 'omit', redirect: 'error' })
  }
}

/** Stores only the endpoint and model selection in AIRI's local provider settings. */
export async function configureClassroomProvider() {
  if (!classroomApiOrigin)
    return

  const configStore = useProviderConfigStore()
  const providers = useProviderStore()
  const consciousness = useConsciousnessStore()
  const config = {
    api: 'chat-completions',
    apiKey: '',
    baseUrl: new URL(apiPath, classroomApiOrigin).href,
    model: classroomModel,
  }

  await configStore.ensureProvider(providerId, 'openai-compatible', config)
  await configStore.updateProviderConfig(providerId, config, 'configured')
  await providers.initializeProvider(providerId)
  await providers.forceProviderConfigured(providerId)
  consciousness.activeProvider = providerId
  consciousness.activeModel = classroomModel
}
