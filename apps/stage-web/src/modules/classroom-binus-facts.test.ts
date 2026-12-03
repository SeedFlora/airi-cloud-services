import { describe, expect, it } from 'vitest'

import { answerBinusQuestion } from './classroom-binus-facts'

describe('campus answers from BINUS sources', () => {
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
    ['Apa itu BINUS?', 'Universitas Bina Nusantara', '1', 'https://binus.ac.id/bandung/campuslife-paskal/'],
    ['Di mana alamat Kampus Paskal Bandung?', 'Bandung 40181', '1', 'https://support.binus.ac.id/919-1911607'],
    ['Apa fokus Digital and Smart Technology di Computer Science BINUS Bandung?', 'Cloud Computing', '2', 'https://gabung.binus.ac.id/program/computer-science-bandung/'],
    ['Apa itu BINUSMAYA?', 'Learning Management System', '3', 'https://lms.binus.ac.id/'],
    ['/binus Apa gunanya Library and Knowledge Center?', 'sumber cetak dan digital', '3', 'https://binus.ac.id/bandung/library-knowledge-center-lkc/'],
    ['Di mana saya melihat kalender admisi BINUS Bandung?', 'Tes Potensi Keberhasilan Studi', '4', 'https://gabung.binus.ac.id/admission-calendar/?campus-location=binus-bandung&degree=s1'],
    ['Apa itu BINUS Support?', 'Student Services Center', '5', 'https://support.binus.ac.id/398-2011033'],
    ['Boleh saya kirim OTP BINUSMAYA?', 'Simpan kata sandi dan kode OTP', '5', 'https://support.binus.ac.id/398-2011033'],
    ['Apa hubungan internship dengan Enrichment BINUS?', 'dalam lingkungan kerja', '6', 'https://socs.binus.ac.id/program-activity/internship-overview/'],
  ])('grounds %s in the teaching PDF and an official BINUS source', (message, expectation, page, url) => {
    const reply = answerBinusQuestion(message)

    expect(reply).toContain(expectation)
    expect(reply).toContain(`Materi Pengetahuan BINUS untuk AIRI, hlm. ${page}`)
    expect(reply).toContain(`](${url})`)
  })

  it.each([
    '/binus',
    '/binus Berapa uang pangkal gelombang terbaru?',
    '/binus Apakah Research termasuk Enrichment dan perpustakaan Bandung punya jurnal daring?',
    '/binus Apakah perpustakaan BINUS Jakarta bisa diakses alumni?',
    '/binus Kapan LKC Paskal buka saat libur?',
    'Berapa tarif parkir Kampus Paskal hari ini?',
    'Kapan BINUS Malang buka dan apa jam layanannya?',
    'Berapa biaya terbaru Computer Science BINUS Bandung?',
  ])('does not supply facts for %s without a matching source topic', (message) => {
    expect(answerBinusQuestion(message)).toContain('belum punya rujukan yang cukup')
  })

  it.each([
    'Apa itu cloud computing?',
    'Apa perbedaan IaaS dan PaaS?',
    'Bagaimana elastisitas membantu toko daring?',
    'Apa itu Learning Management System?',
    'Bahas perintah /binus',
    '/binus-help',
    'Apa kode praktikum BINUS menurut catatan saya?',
    'According to my notes, how does BINUSMAYA work?',
  ])('leaves %s to general chat or private notes', (message) => {
    expect(answerBinusQuestion(message)).toBeUndefined()
  })

  it('lets an explicit private-note request take precedence over automatic BINUS answers', () => {
    expect(answerBinusQuestion('Apa fungsi BINUSMAYA?', false)).toBeUndefined()
    expect(answerBinusQuestion('/binus Apa fungsi BINUSMAYA?', false)).toContain('Learning Management System')
  })

  it.each([
    ['BINUS itu apa sih?', 'Universitas Bina Nusantara'],
    ['kampus binus lokasi dimana', 'Paskal Hyper Square'],
    ['/binus lokasi binus ada dimana', 'Paskal Hyper Square'],
    ['S1 Informatika BINUS Bandung belajar apa?', 'Digital and Smart Technology'],
  ])('uses the sourced answer for the common phrasing %s', (message, expected) => {
    expect(answerBinusQuestion(message)).toContain(expected)
  })
})
