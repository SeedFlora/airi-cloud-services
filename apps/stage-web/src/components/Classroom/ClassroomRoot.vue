<script setup lang="ts">
import type { Session } from '@supabase/supabase-js'

import { onUnmounted, ref, shallowRef, watch } from 'vue'

import App from '../../App.vue'
import { classroomClient, classroomSession } from '../../modules/classroom'
import { clearClassroomLocalSources } from '../../modules/classroom-local-fetch'
import ClassroomNotes from './ClassroomNotes.vue'

import '@fontsource-variable/nunito'

const email = ref('')
const password = ref('')
const loadingSession = ref(!!classroomClient)
const candidate = shallowRef<Session | null>(null)
const checkingMembership = ref(false)
const membershipError = ref('')
const busy = ref(false)
const error = ref('')

const subscription = classroomClient?.auth.onAuthStateChange((_event, session) => {
  candidate.value = session
  loadingSession.value = false
})

onUnmounted(() => subscription?.data.subscription.unsubscribe())

watch(() => candidate.value?.user.id, async (owner, _, onCleanup) => {
  classroomSession.value = null
  clearClassroomLocalSources()
  membershipError.value = ''
  checkingMembership.value = false
  if (!owner || !classroomClient)
    return

  let stale = false
  onCleanup(() => { stale = true })
  checkingMembership.value = true
  try {
    const { data, error } = await classroomClient.rpc('is_airi_classroom_member')
    if (stale)
      return
    if (error)
      throw error
    if (data === true)
      classroomSession.value = candidate.value
    else
      membershipError.value = 'Akun ini belum memiliki akses ke kelas AIRI.'
  }
  catch {
    if (!stale)
      membershipError.value = 'Akses kelas belum bisa diperiksa. Coba masuk kembali.'
  }
  finally {
    if (!stale)
      checkingMembership.value = false
  }
})

async function signIn() {
  if (!classroomClient || busy.value)
    return

  busy.value = true
  error.value = ''
  try {
    const result = await classroomClient.auth.signInWithPassword({ email: email.value.trim(), password: password.value })
    if (result.error)
      error.value = 'Gagal masuk. Periksa email dan kata sandi akun kelas.'
    else
      password.value = ''
  }
  catch {
    error.value = 'Layanan login belum dapat dihubungi.'
  }
  finally {
    busy.value = false
  }
}

async function signOut() {
  if (!classroomClient || busy.value)
    return

  busy.value = true
  error.value = ''
  try {
    const result = await classroomClient.auth.signOut({ scope: 'local' })
    if (result.error) {
      error.value = 'Gagal keluar dari akun. Coba lagi.'
      return
    }
    window.location.reload()
  }
  catch {
    error.value = 'Layanan login belum dapat dihubungi.'
  }
  finally {
    busy.value = false
  }
}
</script>

<template>
  <template v-if="classroomSession">
    <App :key="classroomSession.user.id" />
    <ClassroomNotes
      :key="classroomSession.user.id"
      :signing-out="busy"
      :account-error="error"
      @sign-out="signOut"
    />
  </template>
  <main v-else class="classroom-entry" lang="id">
    <div class="classroom-entry__identity">
      <img src="/favicon.svg" width="30" height="30" alt="">
      <span>AIRI / Cloud Services</span>
    </div>
    <section class="classroom-entry__content" aria-labelledby="classroom-title">
      <h1 id="classroom-title">Masuk ke kelas</h1>
      <p>Gunakan akun kelas untuk membuka chat AIRI dan catatan pribadi.</p>
      <p v-if="!classroomClient" role="alert">Konfigurasi API atau Supabase kelas belum tersedia.</p>
      <p v-else-if="loadingSession || checkingMembership" role="status">Memeriksa akses kelas…</p>
      <div v-else-if="candidate" class="classroom-entry__form">
        <p v-if="membershipError" class="classroom-entry__error" role="alert">{{ membershipError }}</p>
        <p v-if="error" class="classroom-entry__error" role="alert">{{ error }}</p>
        <button type="button" :disabled="busy" @click="signOut">Keluar</button>
      </div>
      <form v-else class="classroom-entry__form" @submit.prevent="signIn">
        <label for="classroom-email">Email</label>
        <input id="classroom-email" v-model="email" type="email" autocomplete="username" required>
        <label for="classroom-password">Kata sandi</label>
        <input id="classroom-password" v-model="password" type="password" autocomplete="current-password" required>
        <p v-if="error" class="classroom-entry__error" role="alert">{{ error }}</p>
        <button type="submit" :disabled="busy">{{ busy ? 'Sedang masuk…' : 'Masuk' }}</button>
      </form>
    </section>
  </main>
</template>

<style scoped>
.classroom-entry {
  min-height: 100%;
  display: grid;
  grid-template-rows: auto 1fr;
  padding: clamp(1.5rem, 5vw, 4rem);
  color: #262034;
  background: #f7f4fa;
  font-family: 'Nunito Variable', system-ui, sans-serif;
}

.classroom-entry__identity {
  display: flex;
  align-items: center;
  gap: .75rem;
  font-size: .9375rem;
  font-weight: 700;
}

.classroom-entry__content {
  width: min(100%, 29rem);
  align-self: center;
  margin-block: 3rem;
}

.classroom-entry__content h1 {
  margin-bottom: .25rem;
  font-size: clamp(2rem, 6vw, 3rem);
  font-weight: 750;
  letter-spacing: -.04em;
}

.classroom-entry__content > p {
  color: #584d66;
  line-height: 1.5;
}

.classroom-entry__form {
  display: grid;
  gap: .45rem;
  margin-top: 1.75rem;
}

.classroom-entry__form label {
  font-weight: 750;
}

.classroom-entry__form input {
  width: 100%;
  min-height: 2.75rem;
  margin-bottom: .75rem;
  padding: .5rem .75rem;
  border: 1px solid #82768f;
  border-radius: .5rem;
  background: #fff;
}

.classroom-entry__form button {
  width: fit-content;
  min-height: 2.75rem;
  padding: .5rem 1.375rem;
  border-radius: .5rem;
  background-color: #4d306e;
  color: #fff;
  font-weight: 750;
}

.classroom-entry__form button:disabled {
  opacity: .65;
}

.classroom-entry__error {
  margin-bottom: .5rem;
  color: #a7193b;
}

.classroom-entry :focus-visible {
  outline: 2px solid #654482;
  outline-offset: 2px;
}

@media (prefers-color-scheme: dark) {
  .classroom-entry {
    color: #f4ebfb;
    background: #21182c;
  }

  .classroom-entry__content > p {
    color: #d8c9e4;
  }

  .classroom-entry__form input {
    background: #2d2139;
  }

  .classroom-entry__form button {
    color: #21182c;
    background: #d5b5f5;
  }

  .classroom-entry__error {
    color: #ffa6bb;
  }

  .classroom-entry :focus-visible {
    outline-color: #d5b5f5;
  }
}
</style>
