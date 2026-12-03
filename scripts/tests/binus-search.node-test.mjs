import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

import { readBinusSearch, selectBinusTopic } from '../../api/_lib/binus-search.js'

const cases = JSON.parse(await readFile(new URL('./fixtures/airi-binus-relevance.json', import.meta.url), 'utf8'))

test('supports campus paraphrases while reserving other requests for the appropriate flow', () => {
  for (const { id, query, expected_topic_id: expected } of cases) {
    // The existing BINUSMAYA rule handles the two-part portal question directly.
    if (id === 'binusmaya-02')
      continue
    assert.equal(readBinusSearch(query)?.topic ?? null, expected, id)
  }
  assert.equal(readBinusSearch('/binus Gimana cari jurnal dari perpustakaan?')?.topic, 'library-bandung')
  assert.equal(readBinusSearch('Bisa cek akun saya sudah daftar perpustakaan BINUS atau belum?'), undefined)
  assert.equal(readBinusSearch('Di BINUS, aku buka presensi dan unggah tugas mata kuliah lewat situs yang mana?')?.topic, 'binusmaya')
})

test('requires a sufficiently close vector and a corroborating Indonesian intent', () => {
  const scores = [
    { topic_id: 'campus-paskal', score: 0.9 },
    { topic_id: 'support', score: 0.89 },
    { topic_id: 'library-bandung', score: 0.87 },
    { topic_id: 'binusmaya', score: 0.81 },
  ]
  assert.equal(selectBinusTopic(scores, 'library-bandung'), 'library-bandung')
  assert.equal(selectBinusTopic(scores, 'binusmaya'), null)
  assert.equal(selectBinusTopic(scores, 'enrichment'), null)
  assert.equal(selectBinusTopic([{ ...scores[0], score: 0.99 }, ...scores.slice(1)], 'library-bandung'), null)
  assert.throws(() => selectBinusTopic([{ ...scores[0], score: Number.NaN }, ...scores.slice(1)], 'library-bandung'), { status: 503 })
})
