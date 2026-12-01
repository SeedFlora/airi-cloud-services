# Praktikum Penutup Cloud Services

Praktikum BINUS ini menjalankan Project AIRI sebagai aplikasi chat yang mencari konteks dari catatan pemilik akun. GitHub menyimpan source. Vercel menjalankan AIRI dan API. Hugging Face Static Space menayangkan build Vue AIRI dan Hub menyediakan model publik. Transformers.js menjalankan chat dan embedding di browser. Supabase menangani login, PostgreSQL dengan pgvector, dan metrik server. Prometheus mengumpulkan metrik, lalu Grafana menampilkannya.

## 1. Siapkan source

1. Buka repository praktikum yang dibagikan dosen. Clone repository ke komputer.
2. Gunakan Git, Node.js 26 dan pnpm sesuai `packageManager` di `package.json`.
3. Jalankan `corepack enable`, `pnpm install --frozen-lockfile`, lalu `pnpm run build:web`. Output ada di `apps/stage-web/dist`.
4. Kenali `vercel.json`, `api/`, `supabase/`, dan `monitoring/`. Lihat tiap perubahan dari upstream sebelum menyalin pengaturan ke proyek akhir.

## 2. Siapkan Supabase

Buat project kosong jika tersedia. Di SQL Editor, jalankan semua file dalam `supabase/migrations/` berdasarkan urutan nama file. Buka Authentication dan pastikan provider Email aktif. Buat dua pengguna uji melalui **Users → Add user → Create user**, dengan alamat uji berbeda dan **Auto Confirm User**. Masukkan dua UID uji ke daftar akses AIRI sesuai [panduan Supabase](supabase/README.md). Pada project bersama, pertahankan konfigurasi Auth yang dipakai aplikasi lain dan atur akses hanya melalui daftar khusus AIRI.

Gunakan [panduan Supabase](supabase/README.md) untuk menjalankan pemeriksaan RLS. Ambil Project URL dan publishable key untuk frontend. Gunakan secret key Supabase untuk RPC kuota dan metrik server. Aplikasi mengirim JWT pemilik akun ke operasi catatan agar Postgres menerapkan RLS.

## 3. Siapkan Vercel dan Hugging Face Static Space

Frontend AIRI menggunakan Vue. Browser menjalankan model Qwen2.5-0.5B-Instruct dan model embedding Granite ONNX 384 dimensi melalui Transformers.js dan WASM CPU. Bobot diambil dari Hugging Face Hub saat pertama digunakan. Siapkan koneksi yang cukup untuk transfer sekitar 600 MB dan perangkat dengan RAM yang memadai. Model publik ini dapat diambil tanpa token inferensi. Rute API server yang lama tetap tersedia untuk mode inferensi terkelola bila lab membutuhkannya.

Di Vercel, pilih **Add New → Project**, lalu impor repository GitHub. Pakai root repository, preset Vite, Node.js 26, `pnpm run build:web` dan `apps/stage-web/dist`. File `vercel.json` sudah menetapkan build dan fallback rute Vue.

| Variable | Jenis | Nilai |
| --- | --- | --- |
| `ENABLE_EXPERIMENTAL_COREPACK` | Config | `1` |
| `ONNXRUNTIME_NODE_INSTALL_CUDA` | Config | `skip` untuk build tanpa CUDA |
| `VITE_CLASSROOM_MODE` | Config | `1` |
| `VITE_CLASSROOM_LOCAL_AI` | Config | `1` agar inferensi berjalan di browser |
| `VITE_SUPABASE_URL` | Config | URL project Supabase |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Config | Publishable key Supabase |
| `SUPABASE_SECRET_KEY` | Secret | Secret key Supabase |
| `METRICS_TOKEN` | Secret | Token acak yang sama pada scraper, minimal 32 byte acak |

Simpan variabel untuk Production. Deploy dan cek status Ready, URL Production, serta log build. Buat deployment baru setelah perubahan variabel.

1. Di Hugging Face pilih **New Space**, SDK **Static**, lalu buat Space. Alamat demo memakai domain `budijuarto-airi-cloud-services.static.hf.space`. Untuk Space lain, sesuaikan origin yang diizinkan di server dan transport Vue.
2. Di GitHub pilih **Settings → Secrets and variables → Actions → Variables**. Masukkan `VITE_SUPABASE_URL` dan `VITE_SUPABASE_PUBLISHABLE_KEY`. Keduanya adalah konfigurasi publik. Pertahankan kunci layanan Supabase dan token scraper sebagai Secret Vercel.
3. Ambil hasil build Vue dari GitHub Actions atau Vercel. Untuk GitHub, buka **Actions → Build AIRI for Hugging Face Spaces → Run workflow** dan unduh artefak `airi-hf-static`. Untuk Vercel, buka `/airi-static-manifest.json` pada deployment dan ambil aset publik sesuai daftar serta verifikasi ukuran dan SHA-256 setiap file. Salinan Vercel yang sama akan memilih rute hash saat dibuka pada domain Static Space yang terdaftar.
4. Unggah build ke root Space memakai `hf upload <namespace>/<space> <folder-dist> --repo-type space`. Sertakan `README.md` dengan `sdk: static` dan `app_file: index.html`, serta lisensi sumber. Simpan kredensial unggah di CLI lokal.
5. Buka **App** pada Space. Login ulang jika sudah login pada Vercel, karena kedua alamat menyimpan sesi secara terpisah.

## 4. Uji login, RAG, dan isolasi data

1. Buka URL Vercel dan Hugging Face pada browser tanpa sesi. Pastikan halaman meminta login. GET `/api/hf/v1/models` langsung ke Vercel tanpa bearer mengembalikan 401.
2. Masuk sebagai akun A. Simpan catatan berjudul **Prosedur perpustakaan** dengan isi latihan **Kode uji rak buku adalah ANGGREK-247**.
3. Tanya **Apa kode uji rak buku menurut catatan saya?** Tunggu model siap di browser. Buka **Cuplikan catatan rujukan** dan bandingkan isinya dengan jawaban. Browser melakukan inferensi. Supabase menerima vektor untuk mencari catatan berdasarkan kebijakan RLS.
4. Keluar dari A. Masuk sebagai B menggunakan profil terpisah atau jendela privat. Catatan A tidak terlihat. Pertanyaan yang sama tidak boleh mengambil konteks catatan A.
5. Verifikasi kebijakan melalui tes SQL. Kemampuan menggunakan aplikasi dan izin membaca baris adalah pemeriksaan terpisah.
6. Untuk fakta kampus, coba `/binus Jam BINUS Support Bandung saat hari libur?` dan buka tautan sumber resmi. Perintah ini memakai ringkasan terverifikasi untuk enam topik. Untuk pertanyaan di luar cakupan, AIRI memberikan kanal rujukan.

## 5. Amati deployment

Vercel menjalankan endpoint `/api/metrics`. Jalankan Prometheus dan Grafana pada mesin yang bisa menjangkau deployment, atau gunakan fitur Metrics Endpoint Grafana Cloud untuk scrape langsung. Buka [panduan monitoring](monitoring/README.md). Target Prometheus harus **UP**, dan `up{job="airi"}` harus bernilai 1. Counter chat server mengukur mode inferensi terkelola. Untuk mode lokal, gunakan DevTools browser untuk mengamati unduhan dan waktu respons.

## 6. Latih adapter dengan data BINUS

Ambil PDF pengetahuan dan ZIP dataset dari paket pengajar. PDF berisi fakta serta rujukan. ZIP berisi 36 contoh latih, 6 validasi, dan 6 uji. Jalankan [notebook praktikum](notebooks/airi-fine-tuning-colab-kaggle.ipynb) di Colab T4 atau Kaggle GPU. Di Colab, jika pemilih file dalam sel tidak muncul, gunakan **Files → Upload to session storage** dan isi `DATA_LOCATION` dengan `/content/binus-finetune-data.zip`.

Bandingkan model dasar dan LoRA dengan pertanyaan serta pengaturan yang sama. Pada demo, Qwen2.5 0,5B dan 1,5B mencapai validation loss lebih rendah setelah empat epoch dan masih menghasilkan klaim keliru. Qwen3 0,6B memakai delapan epoch awal dan empat epoch lanjutan dengan 30 contoh latih serta enam contoh validasi tambahan. Pada dua belas pertanyaan baru dengan sumber dari enam topik yang sama, model menyalin kutipan secara tepat setelah sumber yang relevan dimasukkan ke prompt. Uji tersebut mengukur ketepatan penyalinan rujukan yang tersedia.

Untuk browser, gabungkan adapter dengan bobot dasar, ekspor ke ONNX, kuantisasi, lalu uji kembali kualitasnya. [Helper konversi](notebooks/export_airi_binus_onnx.py) memperbaiki format konfigurasi RoPE default saat Transformers v5 menyimpan `rope_parameters` dan exporter v4 perlu membaca `rope_theta` di level atas. Cocokkan konfigurasi dengan revisi model dasar sebelum ekspor. Dalam demo, ONNX FP32 mempertahankan tiga jawaban, sementara q8 standar dan selektif meleset. Chat AIRI kelas tetap memakai Qwen2.5 0,5B dengan cuplikan untuk catatan privat. Simpan token Hub di pengelola kredensial yang sesuai. Bobot publik dapat dimuat oleh browser tanpa token inferensi.

## Bukti proyek akhir

Sertakan commit yang digunakan, URL deployment, satu chat yang memakai catatan, hasil uji dua akun, dan dashboard metrik. Tutup nilai token, sandi, identitas pribadi, maupun header Authorization dalam semua tangkapan layar. Gunakan sumber kode asli sesuai lisensi MIT Project AIRI. Pertahankan atribusi upstream.
