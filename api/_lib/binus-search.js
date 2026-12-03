// eslint-disable-next-line no-restricted-syntax -- Native Node.js ESM requires the extension.
import { ApiError, isRecord } from './http.js'

const binusScope = /\b(?:binus(?:maya|ian)?|bina nusantara|kampus paskal|lkc (?:bandung|paskal)|tpks)\b/
const outsideMaterial = /\b(?:alam sutera|bekasi|jakarta|kemanggisan|malang|medan|semarang|senayan|syahdan|surabaya|tangerang|biaya|harga|tarif|uang pangkal|ukt|beasiswa|akreditasi|peringkat|parkir|asrama|wifi|tanggal|kapan|jam berapa|tahun ini|hari ini|besok|terbaru|alumni|lolos|lunas|tagihan|hasil seleksi|otp|password|kata sandi|catatan (?:pribadi|saya|ku)|my notes)\b/
const personalStatus = /\b(?:akun|profil|berkas|permohonan|pengajuan|pendaftaran) (?:saya|aku|kami)\b.*\b(?:status|sudah|belum|masih)\b|\bstatus (?:akun|profil|berkas|permohonan|pengajuan|pendaftaran) (?:saya|aku|kami)\b/

// These clues corroborate a source topic. The vector score still determines whether it fits the question.
const clues = {
  'campus-paskal': /\b(?:alamat|lokasi|letak|nama jalan|jalan apa|pasirkaliki|gedung|pusat belanja|ke binus yang di paskal)\b/,
  'about-binus': /\b(?:nama lengkap|nama resmi|singkatan|disingkat|kepanjangan|universitas apa)\b/,
  'program-cs-bandung': /(?=.*\b(?:computer science|digital and smart technology|ilmu komputer|informatika|jurusan komputer)\b)(?=.*\b(?:belajar|bahasan|kurikulum|mata kuliah|software|sistem pintar|bidang|fokus|basis data|perangkat lunak)\b)/,
  'binusmaya': /\b(?:binusmaya|binus maya|lms)\b|(?=.*\b(?:bahan|materi|modul|presensi|unggah tugas|kumpul tugas)\b)(?=.*\b(?:kelas|kuliah|dosen)\b)(?=.*\b(?:daring|online|buka|portal|platform|aplikasi|situs|unduh)\b)/,
  'library-bandung': /\b(?:lkc|perpustakaan|perpus|library (?:and )?knowledge center|jurnal|referensi|koleksi|baca buku)\b/,
  'admissions-procedure': /\b(?:admisi|pendaftaran|gabung binus|daftar (?:kuliah|s1|mahasiswa)|masuk s1|calon mahasiswa|tpks)\b/,
  'support': /\b(?:ssc|binus support|student services center|administrasi|layanan mahasiswa|helpdesk|help desk)\b/,
  'enrichment': /\b(?:enrichment|magang|internship)\b/,
}

/** @param {string} query */
export function readBinusSearch(query) {
  const command = /^\/binus(?:\s|$)/i.test(query)
  const input = command ? query.slice('/binus'.length).trim() : query
  const normalized = input.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
  if ((!command && !binusScope.test(normalized)) || outsideMaterial.test(normalized) || personalStatus.test(normalized) || (input.match(/\?/g)?.length ?? 0) > 1)
    return

  const topics = Object.entries(clues).filter(([, pattern]) => pattern.test(normalized))
  if (topics.length === 1)
    return { input, topic: topics[0][0] }
}

const minimumScore = 0.84
const maximumGap = 0.055

export function selectBinusTopic(rows, topic) {
  if (!Array.isArray(rows) || rows.length < 2 || rows.length > 8
    || !rows.every(row => isRecord(row) && typeof row.topic_id === 'string' && Object.hasOwn(clues, row.topic_id)
      && Number.isFinite(row.score) && row.score >= -1.000001 && row.score <= 1.000001))
    throw new ApiError(503, 'Pencarian materi BINUS belum tersedia.')

  const score = rows.find(row => row.topic_id === topic)?.score
  return score >= minimumScore && rows[0].score - score <= maximumGap ? topic : null
}
