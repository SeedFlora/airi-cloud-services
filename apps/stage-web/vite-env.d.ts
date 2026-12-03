/// <reference types="vite/client" />
/// <reference types="../../vite-env.d.ts" />

interface ImportMetaEnv {
  readonly VITE_APP_TARGET_HUGGINGFACE_SPACE: string
  readonly VITE_CLASSROOM_MODE?: string
  readonly VITE_CLASSROOM_CHAT_BACKEND?: string
  readonly VITE_CLASSROOM_LOCAL_AI?: string
  readonly VITE_AIRI_BINUS_VECTOR_SEARCH?: string
  readonly VITE_CLASSROOM_API_ORIGIN?: string
  readonly VITE_CLASSROOM_SPACE_ORIGIN?: string
  readonly VITE_SUPABASE_URL?: string
  readonly VITE_SUPABASE_PUBLISHABLE_KEY?: string
  // more env variables...
}
