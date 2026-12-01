import type { Session } from '@supabase/supabase-js'

import { useConsciousnessStore } from '@proj-airi/stage-ui/stores/modules/consciousness'
import { useProviderConfigStore } from '@proj-airi/stage-ui/stores/providers/config'
import { useProviderStore } from '@proj-airi/stage-ui/stores/providers/provider'
import { createClient } from '@supabase/supabase-js'
import { computed, shallowRef } from 'vue'

export const classroomMode = import.meta.env.VITE_CLASSROOM_MODE === '1'
export const classroomModel = 'openai/gpt-oss-20b'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

export const classroomClient = classroomMode && supabaseUrl && publishableKey
  ? createClient(supabaseUrl, publishableKey, {
      auth: { detectSessionInUrl: false, storage: window.sessionStorage },
    })
  : undefined

export const classroomSession = shallowRef<Session | null>(null)
export const classroomOwner = computed(() => classroomSession.value ? `classroom:${classroomSession.value.user.id}` : null)

const apiPath = '/api/hf/v1'
const apiRoutes = new Set([`${apiPath}/models`, `${apiPath}/chat/completions`, '/api/notes'])
const providerId = 'classroom-hf'

/** The local deployment owns these endpoints. Other AIRI providers retain their usual transport. */
export function installClassroomTransport() {
  if (!classroomClient)
    return

  const auth = classroomClient.auth
  const fetchDefault = window.fetch.bind(window)
  window.fetch = async (input, init) => {
    const resource = input instanceof Request ? input.url : input
    const url = new URL(resource, window.location.href)
    if (url.origin !== window.location.origin || !apiRoutes.has(url.pathname))
      return fetchDefault(input, init)

    const { data } = await auth.getSession()
    if (!data.session)
      return Response.json({ error: { message: 'Masuk kembali untuk melanjutkan.' } }, { status: 401 })

    const headers = new Headers(init?.headers ?? (input instanceof Request ? input.headers : undefined))
    headers.set('Authorization', `Bearer ${data.session.access_token}`)
    return fetchDefault(input, { ...init, headers, redirect: 'error' })
  }
}

/** Stores only the endpoint and model selection in AIRI's local provider settings. */
export async function configureClassroomProvider() {
  const configStore = useProviderConfigStore()
  const providers = useProviderStore()
  const consciousness = useConsciousnessStore()
  const config = {
    api: 'chat-completions',
    apiKey: '',
    baseUrl: new URL(apiPath, window.location.origin).href,
    model: classroomModel,
  }

  await configStore.ensureProvider(providerId, 'openai-compatible', config)
  await configStore.updateProviderConfig(providerId, config, 'configured')
  await providers.initializeProvider(providerId)
  await providers.forceProviderConfigured(providerId)
  consciousness.activeProvider = providerId
  consciousness.activeModel = classroomModel
}
