<script setup lang="ts">
import { ref } from 'vue'

import { classroomClient, saveClassroomNote } from '../../modules/classroom'
import { classroomLocalError, classroomLocalProgress, classroomLocalSources } from '../../modules/classroom-local-fetch'

defineProps<{ signingOut: boolean, accountError: string }>()
defineEmits<{ signOut: [] }>()

interface Note {
  id: string
  title: string
  content: string
  created_at: string
}

const notesDialog = ref<HTMLDialogElement>()
const notes = ref<Note[]>([])
const title = ref('')
const content = ref('')
const loading = ref(false)
const saving = ref(false)
const deleting = ref<string | null>(null)
const error = ref('')

async function loadNotes() {
  if (!classroomClient || loading.value)
    return

  loading.value = true
  error.value = ''
  try {
    const result = await classroomClient.from('cloud_documents')
      .select('id,title,content,created_at')
      .order('created_at', { ascending: false })
    if (result.error)
      throw result.error
    notes.value = result.data ?? []
  }
  catch {
    error.value = 'Catatan tidak dapat dimuat. Coba buka kembali panel ini.'
  }
  finally {
    loading.value = false
  }
}

function openNotes() {
  if (!notesDialog.value?.open)
    notesDialog.value?.showModal()
  void loadNotes()
}

async function saveNote() {
  if (saving.value || loading.value || deleting.value)
    return

  saving.value = true
  error.value = ''
  try {
    const response = await saveClassroomNote(title.value.trim(), content.value.trim())

    if (!response.ok) {
      const result = await response.json().catch(() => undefined)
      error.value = result?.error?.message ?? 'Catatan tidak dapat disimpan.'
      return
    }

    title.value = ''
    content.value = ''
    await loadNotes()
  }
  catch {
    error.value = 'Catatan tidak dapat disimpan.'
  }
  finally {
    saving.value = false
  }
}

async function deleteNote(note: Note) {
  if (!classroomClient || deleting.value || saving.value || loading.value)
    return
  if (!window.confirm(`Hapus catatan “${note.title}”?`))
    return

  deleting.value = note.id
  error.value = ''
  try {
    const result = await classroomClient.from('cloud_documents').delete().eq('id', note.id)
    if (result.error)
      throw result.error
    await loadNotes()
  }
  catch {
    error.value = 'Catatan tidak dapat dihapus.'
  }
  finally {
    deleting.value = null
  }
}
</script>

<template>
  <aside class="classroom-actions" aria-label="Akun kelas" lang="id">
    <button type="button" aria-haspopup="dialog" @click="openNotes">Catatan saya</button>
    <button type="button" :disabled="signingOut" @click="$emit('signOut')">Keluar</button>
    <p v-if="accountError" class="classroom-notes__error" role="alert">{{ accountError }}</p>
    <p v-if="classroomLocalError" class="classroom-notes__error" role="alert">{{ classroomLocalError }}</p>
    <p v-if="classroomLocalProgress && !saving" class="classroom-actions__status" role="status">
      {{ classroomLocalProgress.status }}
      <span v-if="Number.isFinite(classroomLocalProgress.progress)">{{ Math.round(classroomLocalProgress.progress ?? 0) }}%</span>
    </p>
    <details v-if="classroomLocalSources.length" class="classroom-actions__sources">
      <summary>Cuplikan catatan rujukan ({{ classroomLocalSources.length }})</summary>
      <ul>
        <li v-for="source in classroomLocalSources" :key="source.id">
          <strong>{{ source.title }}</strong>
          <p>{{ source.content }}</p>
        </li>
      </ul>
    </details>
  </aside>

  <dialog ref="notesDialog" class="classroom-notes" aria-labelledby="classroom-notes-title" lang="id">
    <header class="classroom-notes__header">
      <div>
        <h2 id="classroom-notes-title">Catatan saya</h2>
        <p>AIRI mencari catatan yang relevan saat menjawab pertanyaan dari akun ini.</p>
      </div>
      <form method="dialog">
        <button type="submit">Tutup</button>
      </form>
    </header>

    <form class="classroom-notes__form" @submit.prevent="saveNote">
      <label for="classroom-note-title">Judul</label>
      <input id="classroom-note-title" v-model="title" maxlength="120" required>
      <label for="classroom-note-content">Isi catatan</label>
      <textarea id="classroom-note-content" v-model="content" rows="4" maxlength="4000" required />
      <button type="submit" :disabled="saving || loading || !!deleting || !title.trim() || !content.trim()">
        {{ saving ? 'Menyimpan…' : 'Simpan catatan' }}
      </button>
      <p v-if="saving && classroomLocalProgress" role="status">
        {{ classroomLocalProgress.status }}
        <span v-if="Number.isFinite(classroomLocalProgress.progress)">{{ Math.round(classroomLocalProgress.progress ?? 0) }}%</span>
      </p>
    </form>

    <p v-if="error" class="classroom-notes__error" role="alert">{{ error }}</p>
    <section aria-labelledby="classroom-saved-notes">
      <h3 id="classroom-saved-notes">Tersimpan</h3>
      <p v-if="loading && !notes.length" role="status">Memuat catatan…</p>
      <p v-else-if="!notes.length && !error">Catatan yang kamu simpan akan muncul di sini.</p>
      <ul v-else class="classroom-notes__list">
        <li v-for="note in notes" :key="note.id">
          <details>
            <summary>{{ note.title }}</summary>
            <p>{{ note.content }}</p>
          </details>
          <button type="button" :disabled="saving || loading || !!deleting" :aria-label="`Hapus ${note.title}`" @click="deleteNote(note)">
            {{ deleting === note.id ? 'Menghapus…' : 'Hapus' }}
          </button>
        </li>
      </ul>
    </section>
  </dialog>
</template>

<style scoped>
.classroom-actions,
.classroom-notes {
  --class-panel: #fdfaff;
  --class-text: #261d32;
  --class-muted: #534861;
  --class-border: #c6b9d1;
  --class-action: #4d306e;
  --class-action-ink: #fff;
  --class-error: #a7193b;
  color: var(--class-text);
  background: var(--class-panel);
  font-family: 'Nunito Variable', system-ui, sans-serif;
}

.classroom-actions {
  position: fixed;
  z-index: 110;
  top: max(.5rem, env(safe-area-inset-top));
  left: 50%;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  max-width: calc(100vw - 1rem);
  padding-inline: .25rem;
  border: 1px solid var(--class-border);
  border-radius: .5rem;
  translate: -50% 0;
}

.classroom-actions button,
.classroom-notes button {
  min-height: 2.75rem;
  padding: .4rem .7rem;
  font-weight: 750;
}

.classroom-actions button:hover,
.classroom-notes button:hover {
  text-decoration: underline;
}

.classroom-actions button:disabled,
.classroom-notes button:disabled {
  opacity: .65;
}

.classroom-actions__status,
.classroom-actions__sources,
.classroom-actions .classroom-notes__error {
  width: 100%;
  padding: .25rem .7rem .45rem;
  font-size: .875rem;
}

.classroom-actions__sources > summary {
  min-height: 2rem;
  padding-block: .3rem;
  cursor: pointer;
  font-weight: 750;
}

.classroom-actions__sources[open] {
  width: min(32rem, 100%);
}

.classroom-actions__sources > ul {
  max-height: min(42dvh, 18rem);
  overflow-y: auto;
  overflow-wrap: anywhere;
}

.classroom-actions__sources li {
  padding-block: .55rem;
  border-top: 1px solid var(--class-border);
}

.classroom-actions__sources p {
  margin-top: .15rem;
  white-space: pre-wrap;
}

.classroom-actions :is(button, summary):focus-visible,
.classroom-notes :focus-visible {
  outline: 2px solid var(--class-action);
  outline-offset: 2px;
}

.classroom-notes {
  inset: 0;
  width: min(38rem, calc(100% - 2rem));
  max-height: calc(100dvh - 2rem);
  margin: auto;
  padding: clamp(1rem, 4vw, 2rem);
  border: 1px solid var(--class-border);
  border-radius: .85rem;
  overflow-y: auto;
}

.classroom-notes::backdrop {
  background: #120c19a6;
}

.classroom-notes__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: .75rem;
}

.classroom-notes__header h2 {
  font-size: 1.6rem;
  font-weight: 750;
  letter-spacing: -.025em;
}

.classroom-notes__header p,
.classroom-notes section > p {
  color: var(--class-muted);
}

.classroom-notes__form {
  display: grid;
  gap: .4rem;
  margin-block: 1.25rem;
}

.classroom-notes__form label,
.classroom-notes h3 {
  font-weight: 750;
}

.classroom-notes__form :is(input, textarea) {
  width: 100%;
  min-height: 2.75rem;
  margin-bottom: .35rem;
  padding: .5rem .75rem;
  border: 1px solid var(--class-border);
  border-radius: .4rem;
  background: transparent;
}

.classroom-notes__form button {
  justify-self: start;
  border-radius: .4rem;
  background: var(--class-action);
  color: var(--class-action-ink);
}

.classroom-notes__list {
  margin-top: .4rem;
}

.classroom-notes__list li {
  display: flex;
  justify-content: space-between;
  align-items: start;
  gap: .5rem;
  border-top: 1px solid var(--class-border);
}

.classroom-notes__list details {
  flex: 1;
  min-width: 0;
  padding-block: .6rem;
  overflow-wrap: anywhere;
}

.classroom-notes__list details p {
  margin-top: .45rem;
  white-space: pre-wrap;
}

.classroom-notes__list summary {
  cursor: pointer;
}

.classroom-notes__error {
  color: var(--class-error);
  margin-block: .5rem;
}

:global(.dark .classroom-actions),
:global(.dark .classroom-notes) {
  --class-panel: #282033;
  --class-text: #f4ebfb;
  --class-muted: #d1c1df;
  --class-border: #776585;
  --class-action: #d5b5f5;
  --class-action-ink: #21182c;
  --class-error: #ffa6bb;
}
</style>
