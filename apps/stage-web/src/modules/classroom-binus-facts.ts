import { referencesClassroomNotes } from './classroom-local-note-code'

const references = {
  campus: '[Kampus Paskal BINUS @Bandung](https://binus.ac.id/bandung/campuslife-paskal/)',
  campusAddresses: '[Alamat kampus Universitas Bina Nusantara](https://support.binus.ac.id/919-1911607)',
  computerScience: '[Profil S1 Computer Science BINUS @Bandung](https://gabung.binus.ac.id/program/computer-science-bandung/)',
  computerScienceCampus: '[S1 Computer Science Bandung](https://binus.ac.id/bandung/s1-computer-science/)',
  lms: '[Penjelasan resmi BINUSMAYA](https://binus.ac.id/general-facilities-binusmaya/)',
  lmsSignIn: '[Masuk ke BINUSMAYA](https://lms.binus.ac.id/)',
  lmsAssignments: '[Panduan melihat tugas di Web LMS](https://support.binus.ac.id/646-167410)',
  lmsAttendance: '[Panduan cek presensi di Academic Services](https://support.binus.ac.id/797-236358/)',
  library: '[Layanan LKC BINUS @Bandung](https://binus.ac.id/bandung/library-knowledge-center-lkc/)',
  libraryFacilities: '[Koleksi dan fasilitas LKC](https://binus.ac.id/bandung/computer-science/2025/06/23/library-knowledge-center/)',
  admissions: '[Gabung BINUS](https://gabung.binus.ac.id/)',
  admissionsCalendar: '[Kalender admisi S1 BINUS @Bandung](https://gabung.binus.ac.id/admission-calendar/?campus-location=binus-bandung&degree=s1)',
  admissionsProcedure: '[Prosedur pendaftaran S1](https://support.binus.ac.id/en/228-12313/)',
  support: '[Lokasi dan kanal BINUS Support](https://support.binus.ac.id/398-2011033)',
  enrichment: '[Jalur Enrichment BINUS](https://socs.binus.ac.id/program-activity/internship-overview/)',
}

const binusCue = /\b(?:binus(?:maya|ian)?|bina nusantara|kampus paskal|lkc (?:bandung|paskal)|tpks)\b/
const otherCampus = /\b(?:alam sutera|bekasi|jakarta|kemanggisan|malang|medan|semarang|senayan|syahdan|surabaya|tangerang)\b/
const library = /\b(?:lkc|library(?: and)? knowledge center|perpustakaan)\b/
const electronicAccess = /\b(?:akses|alumni|database|daring|digital|ebooks?|e book|elektronik|jarak jauh|jurnal|koleksi online|online|rumah)\b/
const serviceHours = /\b(?:buka|cuti bersama|hari libur|jadwal|jam layanan|libur|operasional|tutup)\b/
const support = /\b(?:binus support|student services center|ssc|support bandung)\b/
const internetOfThings = /\b(?:iot|internet of things)\b/
const research = /\b(?:research|riset|penelitian)\b/
const personalAccess = /\b(?:otp|kata sandi|password|nilai mahasiswa lain|nilai orang lain|berkas akademik|tagihan)\b/

function asksForAcceptanceDocument(question: string): boolean {
  return /\b(?:loa|letter of acceptance)\b/.test(question)
    || (/\b(?:surat|dokumen|pernyataan|bukti|email|surel)\b/.test(question)
      && /\b(?:penerimaan|diterima|lolos seleksi)\b/.test(question))
}

function asksForAdmissionResult(question: string): boolean {
  return !asksForAcceptanceDocument(question)
    && /\b(?:hasil|status|pengumuman|lolos|lulus)\b/.test(question)
    && /\b(?:tpks|tes masuk|ujian masuk|seleksi|bayar|pembayaran|penerimaan|pendaftaran)\b/.test(question)
}

interface BinusTopic {
  id?: string
  matches: (question: string) => boolean
  answer: string
  pages?: string
  sources: string[]
}

// The page numbers refer to the teaching PDF. Each reply keeps the official sources for its facts.
const topics: BinusTopic[] = [
  {
    matches: asksForAcceptanceDocument,
    answer: 'Surat penerimaan resmi diterbitkan oleh BINUS melalui proses penerimaan. Periksa dokumen atau pengumuman di akun Gabung BINUS. Jika surat belum tersedia, tanyakan kepada petugas Admissions melalui kanal resmi.',
    sources: [references.admissions],
  },
  {
    matches: asksForAdmissionResult,
    answer: 'Cek hasil seleksi atau status pembayaran di akun pendaftaran pada Gabung BINUS. Jika informasi belum muncul, hubungi petugas Admissions melalui kanal resmi.',
    pages: '4',
    sources: [references.admissions, references.support],
  },
  {
    id: 'admissions-procedure',
    matches: question => !asksForAcceptanceDocument(question) && !asksForAdmissionResult(question)
      && /\b(?:kalender admisi|admission calendar|pendaftaran|admisi|tes masuk|tpks|penerimaan mahasiswa)\b/.test(question)
      && /\b(?:kalender|kapan|jadwal|periode|gelombang|cara|prosedur|mulai|cek|lihat|di mana)\b/.test(question)
      && !/\b(?:biaya|uang pangkal|tarif)\b/.test(question),
    answer: 'Pilih program, kampus, jenjang, dan periode di Gabung BINUS. Untuk S1 BINUS @Bandung, buka kalender admisi Bandung untuk tanggal pendaftaran dan Tes Potensi Keberhasilan Studi (TPKS) pada periode yang sesuai.',
    pages: '4',
    sources: [references.admissionsCalendar, references.admissionsProcedure],
  },
  {
    matches: question => /\benrichment\b/.test(question) && research.test(question),
    answer: 'Research tercantum sebagai jalur Enrichment. Untuk memastikan penempatan atau pendampingan, tanyakan kepada koordinator program studi. Hasil seleksi tiap mahasiswa mengikuti proses yang berlaku.',
    pages: '6',
    sources: [references.enrichment],
  },
  {
    id: 'enrichment',
    matches: question => /\benrichment\b/.test(question) && !research.test(question)
      && /\b(?:apa|magang|internship|jalur|pengalaman|hubungan|tujuan)\b/.test(question),
    answer: 'Enrichment memberi mahasiswa kesempatan memperluas pengalaman belajar. Internship atau magang adalah salah satu jalurnya untuk menerapkan keterampilan dalam lingkungan kerja. Jalur lain mencakup Research, Entrepreneurship, Community Development, dan Study Abroad. Cek panduan program dan angkatan untuk persyaratan dan jadwal.',
    pages: '6',
    sources: [references.enrichment],
  },
  {
    matches: question => library.test(question) && electronicAccess.test(question) && !serviceHours.test(question),
    answer: 'LKC BINUS @Bandung menyediakan sumber elektronik. Hak akses dapat berbeda menurut koleksi dan status pengguna. Konfirmasikan akses jarak jauh untuk koleksi yang dibutuhkan langsung ke LKC, termasuk jika Anda alumni.',
    pages: '3',
    sources: [references.library, references.libraryFacilities],
  },
  {
    id: 'library-bandung',
    matches: question => library.test(question) && !electronicAccess.test(question) && !serviceHours.test(question)
      && /\b(?:apa|fungsi|layanan|buku|koleksi|referensi|ruang belajar|staf|penelitian)\b/.test(question),
    answer: 'Library and Knowledge Center (LKC) BINUS @Bandung menyediakan sumber cetak dan digital, ruang belajar, dan bantuan staf untuk mencari referensi. Untuk buku atau jurnal tertentu, cek ketersediaannya melalui layanan LKC.',
    pages: '3',
    sources: [references.library, references.libraryFacilities],
  },
  {
    matches: question => support.test(question) && serviceHours.test(question),
    answer: 'Konfirmasikan jadwal layanan hari libur ke BINUS Support Bandung sebelum datang. Daftar resmi memuat lokasi dan kanal yang bisa digunakan untuk konfirmasi.',
    pages: '5',
    sources: [references.support],
  },
  {
    id: 'support',
    matches: question => support.test(question) && !serviceHours.test(question) && !personalAccess.test(question)
      && /\b(?:apa|arti|fungsi|layanan|bantu|hubungi|kontak|lokasi|kanal|di mana)\b/.test(question),
    answer: 'BINUS Support adalah layanan informasi akademik dan nonakademik yang sebelumnya bernama Student Services Center (SSC). Gunakan daftar resmi untuk menemukan lokasi dan kanal layanan BINUS @Bandung.',
    pages: '5',
    sources: [references.support],
  },
  {
    matches: question => personalAccess.test(question) && !asksForAdmissionResult(question) && !serviceHours.test(question),
    answer: 'Gunakan akun resmi untuk memeriksa nilai, berkas akademik, atau tagihan sendiri. Untuk pemulihan akun dan bantuan akses, gunakan kanal resmi BINUS Support. Simpan kata sandi dan kode OTP untuk diri sendiri.',
    pages: '5',
    sources: [references.support],
  },
  {
    id: 'binusmaya',
    matches: question => /\b(?:binusmaya|binus maya|lms binus)\b/.test(question) && !personalAccess.test(question),
    answer: 'BINUSMAYA adalah Learning Management System (LMS) BINUS untuk mengakses materi sesuai kelas dan hak akun. Buka Assessment pada Web LMS untuk membuka tugas. Untuk memeriksa status presensi, buka Learning → Attendance Information di BINUSMAYA Academic Services.',
    pages: '3',
    sources: [references.lms, references.lmsSignIn, references.lmsAssignments, references.lmsAttendance],
  },
  {
    matches: question => internetOfThings.test(question)
      && /\b(?:bandung|belajar|computer science|informatika|jurusan|kampus|kuliah|paskal|prodi|program|s1)\b/.test(question),
    answer: 'Profil S1 Computer Science BINUS @Bandung mencantumkan Internet of Things sebagai bidang yang dipelajari. Untuk berkunjung, Kampus Paskal berada di Paskal Hyper Square, Jl. Pasirkaliki No. 25–27, Bandung.',
    pages: '1–2',
    sources: [references.computerScience, references.campus],
  },
  {
    id: 'campus-paskal',
    matches: question => !internetOfThings.test(question)
      && /\b(?:alamat|di mana|lokasi|letak|berada)\b/.test(question)
      && /\b(?:paskal|kampus binus|(?:alamat|di mana|lokasi|letak) binus)\b/.test(question)
      && !/\b(?:admisi|kalender|pendaftaran)\b/.test(question)
      && !/\b(?:parkir|perpustakaan|lkc|laboratorium|fasilitas|biaya|tarif)\b/.test(question) && !support.test(question),
    answer: 'Kampus Paskal BINUS @Bandung berada di Paskal Hyper Square, Jl. Pasirkaliki No. 25–27, Bandung 40181, Jawa Barat. Jika datang untuk acara, cek ruang dan titik masuk pada undangan.',
    pages: '1',
    sources: [references.campus, references.campusAddresses],
  },
  {
    id: 'program-cs-bandung',
    matches: question => !internetOfThings.test(question)
      && /\b(?:computer science|digital and smart technology|ilmu komputer|informatika)\b/.test(question)
      && /\b(?:bandung|digital and smart technology)\b/.test(question)
      && /\b(?:apa|fokus|bidang|minat|belajar|mempelajari|kurikulum|mata kuliah)\b/.test(question)
      && !/\b(?:biaya|uang pangkal|tarif|kapan masuk)\b/.test(question),
    answer: 'S1 Computer Science BINUS @Bandung mencakup Digital and Smart Technology, termasuk IoT, Cloud Computing, dan penerapan AI. Profil kampus juga mencantumkan rekayasa perangkat lunak dan sistem basis data. Untuk susunan kuliah, cek dokumen program sesuai angkatan dan kampus.',
    pages: '2',
    sources: [references.computerScience, references.computerScienceCampus],
  },
  {
    id: 'about-binus',
    matches: question => /\b(?:apa itu|apa kepanjangan|what is)\s+(?:binus(?: university)?|universitas bina nusantara)(?:\s+(?:sih|ya))?$/.test(question)
      || /^(?:binus(?: university)?|universitas bina nusantara)(?: itu)? apa(?: sih| ya)?$/.test(question),
    answer: 'BINUS adalah Universitas Bina Nusantara. BINUS @Bandung adalah salah satu kampusnya, dengan Kampus Paskal sebagai lokasi yang dijelaskan dalam materi praktikum.',
    pages: '1',
    sources: [references.campus, references.campusAddresses],
  },
]

const fallback = `Saya belum punya rujukan yang cukup untuk menjawab pertanyaan itu. Materi ini berfokus pada BINUS @Bandung. Tulis satu topik, seperti Kampus Paskal, Computer Science, BINUSMAYA, LKC, admisi, BINUS Support, atau Enrichment.

${references.admissions} · ${references.support}`

/** Uses the public BINUS sources for explicit commands and clear campus questions. */
export function answerBinusQuestion(message: string, allowNatural = true): string | undefined {
  return classifyBinusQuestion(message, allowNatural)?.reply
}

const unsupportedVectorRequest = /\b(?:biaya|harga|tarif|uang pangkal|ukt|beasiswa|akreditasi|peringkat|daya tampung|kuota|parkir|asrama|wifi|transportasi|kantin|tanggal|jam berapa|kapan|tahun ini|hari ini|besok|terbaru|semester ini|nomor (?:wa|telepon)|whatsapp|email pribadi|alumni|nilai|otp|password|kata sandi)\b/

export function classifyBinusQuestion(message: string, allowNatural = true): { reply: string, vectorQuery?: string } | undefined {
  const input = message.trim()
  const command = /^\/binus(?:\s|$)/i.test(input)
  const query = command ? input.slice('/binus'.length) : input
  const normalized = query.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ')
  const question = normalized.replace(/\b(?:dimana(?:kah)?|di manakah)\b/g, 'di mana').trim()
  if (!command && (!allowNatural || !binusCue.test(question) || /\/binus\b/i.test(message) || referencesClassroomNotes(message)))
    return undefined
  if (otherCampus.test(question))
    return { reply: fallback }

  const matches = topics.filter(topic => topic.matches(question))
  if (matches.length === 1)
    return { reply: renderBinusTopic(matches[0]) }

  const isSingleTopic = matches.length === 0 && (query.match(/\?/g)?.length ?? 0) < 2
  if (!isSingleTopic || question.length < 8 || input.length > 320 || unsupportedVectorRequest.test(question))
    return { reply: fallback }
  return { reply: fallback, vectorQuery: input }
}

export function answerBinusTopic(id: string): string | undefined {
  const topic = topics.find(topic => topic.id === id)
  return topic && renderBinusTopic(topic)
}

function renderBinusTopic({ answer, pages, sources }: BinusTopic): string {
  const material = pages ? `\n\nMateri Pengetahuan BINUS untuk AIRI, hlm. ${pages}` : ''
  const links = sources.map(source => `- ${source}`).join('\n')
  return `${answer}${material}\n\nRujukan resmi BINUS\n\n${links}`
}
