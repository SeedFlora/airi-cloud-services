const admissions = 'https://gabung.binus.ac.id/'
const support = 'https://support.binus.ac.id/398-2011033'

const otherCampus = /\b(?:alam sutera|bekasi|jakarta|kemanggisan|malang|medan|semarang|senayan|syahdan)\b/

function asksForAcceptanceDocument(question: string): boolean {
  return /\b(?:loa|letter of acceptance)\b/.test(question)
    || (/\b(?:surat|dokumen|pernyataan|bukti|email|surel)\b/.test(question)
      && /\b(?:penerimaan|diterima|lolos seleksi)\b/.test(question))
}

const topics = [
  {
    matches: asksForAcceptanceDocument,
    answer: 'Surat penerimaan resmi diterbitkan oleh BINUS melalui proses penerimaan. Periksa dokumen atau pengumuman di akun Gabung BINUS. Jika surat belum tersedia, tanyakan kepada petugas Admissions melalui kanal resmi.',
    sources: [`[Gabung BINUS](${admissions})`],
  },
  {
    matches: (question: string) =>
      !asksForAcceptanceDocument(question)
      && /\b(?:hasil|status|pengumuman|lolos|lulus)\b/.test(question)
      && /\b(?:tpks|tes masuk|ujian masuk|seleksi|bayar|pembayaran|penerimaan|pendaftaran)\b/.test(question),
    answer: 'Cek hasil seleksi atau status pembayaran di akun pendaftaran pada Gabung BINUS. Jika informasi belum muncul, hubungi petugas Admissions melalui kanal resmi.',
    sources: [`[Gabung BINUS](${admissions})`, `[Lokasi dan kanal BINUS Support](${support})`],
  },
  {
    matches: (question: string) =>
      /\benrichment\b/.test(question)
      && /\b(?:research|riset|penelitian)\b/.test(question),
    answer: 'Research tercantum sebagai jalur Enrichment. Untuk memastikan penempatan atau pendampingan, tanyakan kepada koordinator program studi. Hasil seleksi tiap mahasiswa mengikuti proses yang berlaku.',
    sources: ['[Jalur Enrichment BINUS](https://socs.binus.ac.id/program-activity/internship-overview/)'],
  },
  {
    matches: (question: string) =>
      !otherCampus.test(question)
      && /\b(?:lkc|library and knowledge center|library knowledge center|perpustakaan)\b/.test(question)
      && /\b(?:akses|alumni|database|daring|digital|ebooks?|e book|elektronik|jarak jauh|jurnal|koleksi|online|rumah)\b/.test(question),
    answer: 'LKC BINUS @Bandung menyediakan sumber elektronik. Hak akses dapat berbeda menurut koleksi dan status pengguna. Konfirmasikan akses jarak jauh untuk koleksi yang dibutuhkan langsung ke LKC, termasuk jika Anda alumni.',
    sources: [
      '[Layanan LKC BINUS @Bandung](https://binus.ac.id/bandung/library-knowledge-center-lkc/)',
      '[Koleksi dan fasilitas LKC](https://binus.ac.id/bandung/computer-science/2025/06/23/library-knowledge-center/)',
    ],
  },
  {
    matches: (question: string) =>
      !otherCampus.test(question)
      && /\b(?:binus support|student services center|ssc|support bandung)\b/.test(question)
      && /\b(?:buka|cuti bersama|hari libur|jadwal|jam layanan|libur|operasional|tutup)\b/.test(question),
    answer: 'Konfirmasikan jadwal layanan hari libur ke BINUS Support Bandung sebelum datang. Daftar resmi memuat lokasi dan kanal yang bisa digunakan untuk konfirmasi.',
    sources: [`[Lokasi dan kanal BINUS Support](${support})`],
  },
  {
    matches: (question: string) =>
      !otherCampus.test(question)
      && /\b(?:iot|internet of things)\b/.test(question)
      && /\b(?:bandung|belajar|computer science|informatika|jurusan|kampus|kuliah|paskal|prodi|program|s1)\b/.test(question),
    answer: 'Profil S1 Computer Science BINUS @Bandung mencantumkan Internet of Things sebagai bidang yang dipelajari. Untuk berkunjung, Kampus Paskal berada di Paskal Hyper Square, Jl. Pasirkaliki No. 25–27, Bandung.',
    sources: [
      '[S1 Computer Science BINUS @Bandung](https://gabung.binus.ac.id/program/computer-science-bandung/)',
      '[Lokasi Kampus Paskal](https://binus.ac.id/bandung/campuslife-paskal/)',
    ],
  },
]

/**
 * Handles an explicit /binus command offline using the approved public sources.
 * Other messages return undefined so the caller can use the regular chat path.
 */
export function answerBinusQuestion(message: string): string | undefined {
  const command = message.trim().match(/^\/binus(?:\s+([\s\S]*))?$/i)
  if (!command)
    return undefined

  const question = (command[1] ?? '').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
  const matches = topics.filter(topic => topic.matches(question))
  if (matches.length === 1) {
    const { answer, sources } = matches[0]
    return `${answer}\n\nRujukan resmi BINUS\n\n${sources.map(source => `- ${source}`).join('\n')}`
  }

  return `Saya belum punya rujukan yang cukup untuk menjawab pertanyaan itu. Tulis satu topik, seperti status pendaftaran, surat penerimaan, Enrichment Research, akses LKC Bandung, jadwal BINUS Support Bandung, atau IoT di S1 Computer Science BINUS @Bandung.\n\n[Gabung BINUS](${admissions}) · [BINUS Support](${support})`
}
