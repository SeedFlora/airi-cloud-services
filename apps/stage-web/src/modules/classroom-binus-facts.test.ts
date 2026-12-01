import { describe, expect, it } from 'vitest'

import { answerBinusQuestion } from './classroom-binus-facts'

describe('BINUS source answers', () => {
  it.each([
    ['Di akun mana saya lihat hasil TPKS dan status pelunasan?', 'akun pendaftaran', 'https://gabung.binus.ac.id/'],
    ['Apakah Enrichment jalur riset memberi pembimbing secara otomatis?', 'koordinator program studi', 'https://socs.binus.ac.id/program-activity/internship-overview/'],
    ['Bagaimana saya mengecek akses basis data elektronik LKC Paskal dari luar kampus?', 'akses jarak jauh', 'https://binus.ac.id/bandung/library-knowledge-center-lkc/'],
    ['Apakah SSC masih melayani mahasiswa pada cuti bersama?', 'sebelum datang', 'https://support.binus.ac.id/398-2011033'],
    ['Apa program S1 di Bandung yang memuat Internet of Things dan di mana kampusnya?', 'Paskal Hyper Square', 'https://gabung.binus.ac.id/program/computer-science-bandung/'],
    ['Saya perlu bukti diterima BINUS untuk beasiswa. Dokumen sah itu saya ambil di mana?', 'diterbitkan oleh BINUS', 'https://gabung.binus.ac.id/'],
  ])('links to the official source for %s', (question, expectation, url) => {
    const reply = answerBinusQuestion(`/binus ${question}`)

    expect(reply).toContain(expectation)
    expect(reply).toContain(`](${url})`)
  })

  it.each([
    '/binus',
    '/binus Berapa uang pangkal gelombang terbaru?',
    '/binus Apakah Research termasuk Enrichment dan perpustakaan Bandung punya jurnal daring?',
    '/binus Apakah perpustakaan BINUS Jakarta bisa diakses alumni?',
    '/binus Kapan LKC Paskal buka saat libur?',
  ])('does not supply facts for %s without a matching source topic', (message) => {
    expect(answerBinusQuestion(message)).toContain('belum punya rujukan yang cukup')
  })

  it.each(['Apa itu BINUS?', 'Bahas perintah /binus', '/binus-help'])('leaves %s to regular chat', (message) => {
    expect(answerBinusQuestion(message)).toBeUndefined()
  })
})
