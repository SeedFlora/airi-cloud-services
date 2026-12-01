# Praktikum Penutup Cloud Services

Praktikum BINUS ini menjalankan Project AIRI sebagai aplikasi chat yang mencari konteks dari catatan pemilik akun. GitHub menyimpan source. Vercel membangun AIRI (Vue/Vite) dan menjalankan API. Supabase menangani login, PostgreSQL dengan pgvector, dan metrik yang bertahan antar-invocation. Hugging Face menangani inferensi chat dan embedding. Prometheus mengumpulkan metrik, Grafana menampilkannya.

## 1. Siapkan source

1. Buka repository praktikum yang dibagikan dosen. Clone repository ke komputer.
2. Gunakan Git, Node.js 26 dan pnpm sesuai `packageManager` di `package.json`.
3. Jalankan `corepack enable`, `pnpm install --frozen-lockfile`, lalu `pnpm run build:web`. Output ada di `apps/stage-web/dist`.
4. Kenali `vercel.json`, `api/`, `supabase/`, dan `monitoring/`. Lihat tiap perubahan dari upstream sebelum menyalin pengaturan ke proyek akhir.

## 2. Siapkan Supabase

Buat project kosong jika tersedia. Di SQL Editor, jalankan semua file dalam `supabase/migrations/` berdasarkan urutan nama file. Buka Authentication dan pastikan provider Email aktif. Buat dua pengguna uji melalui **Users → Add user → Create user**, dengan alamat uji berbeda dan **Auto Confirm User**. Masukkan dua UID uji ke daftar akses AIRI sesuai [panduan Supabase](supabase/README.md). Pada project bersama, pertahankan konfigurasi Auth yang dipakai aplikasi lain dan atur akses hanya melalui daftar khusus AIRI.

Gunakan [panduan Supabase](supabase/README.md) untuk menjalankan pemeriksaan RLS. Ambil Project URL dan publishable key untuk frontend. Gunakan secret key Supabase untuk RPC kuota dan metrik server. Aplikasi mengirim JWT pemilik akun ke operasi catatan agar Postgres menerapkan RLS.

## 3. Siapkan Hugging Face dan Vercel

Buka model `openai/gpt-oss-20b` di Hub dan pastikan Inference Providers tersedia. Buat token fine-grained dengan izin **Make calls to Inference Providers**. Periksa saldo atau entitlement inferensi pada akun. Server memakai model chat ini dan model embedding `ibm-granite/granite-embedding-97m-multilingual-r2`.

Di Vercel, pilih **Add New → Project**, lalu impor repository GitHub. Pakai root repository, preset Vite, Node.js 26, `pnpm run build:web` dan `apps/stage-web/dist`. File `vercel.json` sudah menetapkan build dan fallback rute Vue.

| Variable | Jenis | Nilai |
| --- | --- | --- |
| `ENABLE_EXPERIMENTAL_COREPACK` | Config | `1` |
| `ONNXRUNTIME_NODE_INSTALL_CUDA` | Config | `skip` untuk build tanpa CUDA |
| `VITE_CLASSROOM_MODE` | Config | `1` |
| `VITE_SUPABASE_URL` | Config | URL project Supabase |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Config | Publishable key Supabase |
| `SUPABASE_SECRET_KEY` | Secret | Secret key Supabase |
| `HF_TOKEN` | Secret | Token Hugging Face khusus inferensi |
| `METRICS_TOKEN` | Secret | Token acak yang sama pada scraper, minimal 32 byte acak |

Simpan variabel untuk Production. Jika memakai Preview, buat konfigurasi dan token khusus Preview atau uji Production. Deploy dan cek status Ready, URL production, serta log build. Buat deployment baru setelah setiap perubahan variabel. Gunakan bearer yang sesuai pada setiap endpoint. `HF_TOKEN` hanya tersedia pada function server.

## 4. Uji login, RAG, dan isolasi data

1. Buka URL deployment dalam browser tanpa sesi. Pastikan halaman meminta login. GET `/api/hf/v1/models` tanpa bearer mengembalikan 401.
2. Masuk sebagai akun A. Simpan catatan berjudul **Prosedur perpustakaan** dengan isi latihan **Kode uji rak buku adalah ANGGREK-247**.
3. Tanya **Apa kode uji rak buku menurut catatan saya?** Periksa bahwa jawaban memakai catatan. Simpan hanya data contoh dalam latihan karena pertanyaan dan cuplikan relevan dikirim ke layanan inferensi.
4. Keluar dari A. Masuk sebagai B menggunakan profil terpisah atau jendela privat. Catatan A tidak terlihat. Pertanyaan yang sama tidak boleh mengambil konteks catatan A.
5. Verifikasi kebijakan melalui tes SQL. Kemampuan menggunakan aplikasi dan izin membaca baris adalah pemeriksaan terpisah.

## 5. Amati deployment

Vercel menjalankan endpoint `/api/metrics`. Jalankan Prometheus dan Grafana pada mesin yang bisa menjangkau deployment, atau gunakan fitur Metrics Endpoint Grafana Cloud untuk scrape langsung. Buka [panduan monitoring](monitoring/README.md). Target Prometheus harus **UP**, dan `up{job="airi"}` harus bernilai 1. Lakukan beberapa chat uji dan periksa perubahan counter serta rerata waktu request. Rerata tidak mengukur p95. Dashboard ini tidak menggunakan histogram p95.

## Bukti proyek akhir

Sertakan commit yang digunakan, URL deployment, satu chat yang memakai catatan, hasil uji dua akun, dan dashboard metrik. Tutup nilai token, sandi, identitas pribadi, maupun header Authorization dalam semua tangkapan layar. Gunakan sumber kode asli sesuai lisensi MIT Project AIRI. Pertahankan atribusi upstream.
