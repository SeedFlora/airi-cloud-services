import type { InjectionKey, Ref } from 'vue'

/** Optional host identity used only for local conversation storage, without AIRI Cloud sync. */
export const chatLocalOwnerKey: InjectionKey<Readonly<Ref<string | null>> | null> = Symbol('chatLocalOwner')
