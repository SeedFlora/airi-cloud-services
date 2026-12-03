# Praktikum Penutup Cloud Services

Praktikum BINUS ini menjalankan Project AIRI sebagai aplikasi chat dengan pencarian catatan pemilik akun. GitHub menyimpan source. Vercel menjalankan AIRI dan API. Hugging Face Static Space menayangkan build Vue AIRI dan Hub menyediakan model publik. Transformers.js menjalankan chat dan embedding di browser. Supabase menangani login, PostgreSQL dengan pgvector, dan metrik server. Prometheus mengumpulkan metrik, lalu Grafana menampilkannya.

## 1. Siapkan source

1. Buka repository praktikum yang dibagikan dosen. Clone repository ke komputer.
2. Gunakan Git, Node.js 26 dan pnpm sesuai `packageManager` di `package.json`.
3. Jalankan `corepack enable`, `pnpm install --frozen-lockfile`, lalu `pnpm run build:web`. Output ada di `apps/stage-web/dist`.
4. Kenali `vercel.json`, `api/`, `supabase/`, dan `monitoring/`. Lihat tiap perubahan dari upstream sebelum menyalin pengaturan ke proyek akhir.

## 2. Siapkan Supabase

Buat project kosong jika tersedia. Di SQL Editor, jalankan semua file dalam `supabase/migrations/` berdasarkan urutan nama file. Buka Authentication dan pastikan provider Email aktif. Buat dua pengguna uji melalui **Users → Add user → Create user**, dengan alamat uji berbeda dan **Auto Confirm User**. Masukkan dua UID uji ke daftar akses AIRI sesuai [panduan Supabase](supabase/README.md). Pada project bersama, pertahankan konfigurasi Auth yang dipakai aplikasi lain dan atur akses hanya melalui daftar khusus AIRI.

Peserta baru juga bisa memilih **Daftar akun** di AIRI. Pengelola mengirim kode undangan secara pribadi ke alamat email peserta. Isi email yang diundang, buat kata sandi, masukkan kode, lalu pilih **Daftar** dan **Masuk**. Satu akun kelas dapat dipakai di kedua deployment. [Cara membuat kode undangan](supabase/README.md#pendaftaran-peserta-dengan-undangan).

Gunakan [panduan Supabase](supabase/README.md) untuk menjalankan pemeriksaan RLS. Ambil Project URL dan publishable key untuk frontend. Gunakan secret key Supabase untuk RPC kuota dan metrik server. Aplikasi mengirim JWT pemilik akun ke operasi catatan agar Postgres menerapkan RLS.

## 3. Siapkan Vercel dan Hugging Face Static Space

Frontend AIRI menggunakan Vue. Browser menjalankan versi Qwen2.5-0.5B-Instruct yang dilatih ulang untuk materi cloud dan model embedding Granite ONNX 384 dimensi melalui Transformers.js dan WASM CPU. Browser mengambil bobot publik dari Hugging Face Hub saat pertama kali memakai tiap model. Unduhan model publik dapat dilakukan tanpa token inferensi. Rute API server tersedia untuk konfigurasi inferensi terkelola.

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
| `AIRI_REGISTRATION_SECRET` | Secret | Minimal 32 byte acak dengan encoding base64url untuk menandatangani undangan kelas |

Simpan variabel untuk Production. Deploy dan cek status Ready, URL Production, serta log build. Buat deployment baru setelah perubahan variabel.

1. Di Hugging Face pilih **New Space**, SDK **Static**, lalu buat Space. Alamat demo memakai domain `budijuarto-airi-cloud-services.static.hf.space`. Untuk Space lain, sesuaikan origin yang diizinkan di server dan transport Vue.
2. Di GitHub pilih **Settings → Secrets and variables → Actions → Variables**. Masukkan `VITE_SUPABASE_URL` dan `VITE_SUPABASE_PUBLISHABLE_KEY`. Keduanya adalah konfigurasi publik. Pertahankan kunci layanan Supabase dan token scraper sebagai Secret Vercel.
3. Ambil hasil build Vue dari GitHub Actions atau Vercel. Untuk GitHub, buka **Actions → Build AIRI for Hugging Face Spaces → Run workflow** dan unduh artefak `airi-hf-static`. Untuk Vercel, buka `/airi-static-manifest.json` pada deployment dan ambil aset publik sesuai daftar serta verifikasi ukuran dan SHA-256 setiap file. Salinan Vercel yang sama akan memilih rute hash saat dibuka pada domain Static Space yang terdaftar.
4. Unggah build ke root Space memakai `hf upload <namespace>/<space> <folder-dist> --repo-type space`. Sertakan `README.md` dengan `sdk: static` dan `app_file: index.html`, serta lisensi sumber. Simpan kredensial unggah di CLI lokal.
5. Buka **App** pada Space. Login ulang jika sudah login pada Vercel, karena kedua alamat menyimpan sesi secara terpisah.

## 4. Uji login, RAG, dan isolasi data

1. Buka URL Vercel dan Hugging Face pada browser tanpa sesi. Pastikan halaman meminta login. GET `/api/hf/v1/models` langsung ke Vercel tanpa bearer mengembalikan 401.
2. Masuk sebagai akun A. Simpan catatan berjudul **Prosedur perpustakaan** dengan isi latihan **Kode uji rak buku adalah ANGGREK-247**.
3. Tanya **Apa kode uji rak buku menurut catatan saya?** Tunggu model siap di browser. Periksa jawaban dan bandingkan dengan isi catatan. Browser melakukan inferensi, sedangkan Supabase menerima vektor untuk pencarian catatan berdasarkan kebijakan RLS.
4. Keluar dari A. Masuk sebagai B menggunakan profil terpisah atau jendela privat. Catatan A tidak terlihat. Pertanyaan yang sama tidak boleh mengambil konteks catatan A.
5. Verifikasi kebijakan melalui tes SQL. Kemampuan menggunakan aplikasi dan izin membaca baris adalah pemeriksaan terpisah.

Untuk chat umum, mulai percakapan baru dan coba **Apa itu cloud computing?**. AIRI menyamakan beberapa bentuk pertanyaan definisi singkat yang menggunakan istilah *cloud computing* dan *komputasi awan*. Qwen menghasilkan jawabannya di browser. Untuk memakai catatan, sebutkan catatan di pertanyaan. API chat juga menerima pilihan `use_notes`.

Unggah [notebook pelatihan](docs/airi-cloud-chat-colab.ipynb) ke Colab dan pilih GPU Tesla T4. Jalankan enam epoch LoRA dengan 72 pertanyaan latihan, lalu bandingkan jawaban sebelum dan sesudah pada empat pertanyaan terpisah. Unduh ZIP berisi adapter dan laporan dari panel **Files**. Gabungkan adapter dengan revisi model dasar yang sama, ekspor ke ONNX, lalu uji di browser sebelum memasang revisi baru pada kedua situs. Revisi model yang dipakai AIRI tercatat dalam `classroom-chat-model.ts`.

Untuk mereproduksi ekspor, pakai Python 3.13 dan dua lingkungan Python. Lingkungan merge memakai `torch==2.11.0`, `transformers==5.24.1`, `peft==0.22.0`, `accelerate==1.16.0`, dan `huggingface-hub==1.33.0`. Lingkungan ekspor memakai `torch==2.11.0`, `transformers==4.57.6`, `optimum==2.1.0`, `optimum-onnx==0.1.0`, `onnx==1.22.0`, dan `onnxruntime==1.20.1`. Ganti jalur contoh dengan folder kerja Anda.

1. Di lingkungan merge, jalankan `hf download Qwen/Qwen2.5-0.5B-Instruct --revision 7ae557604adf67be50417f59c2c2f167def9a775 --local-dir qw25-base`. Salin SHA basis dari notebook ke `base-revision.txt`.
2. Jalankan `python scripts/classroom/merge-cloud-adapter.py --archive airi-cloud-chat-adapter.zip --base qw25-base --base-revision 7ae557604adf67be50417f59c2c2f167def9a775 --resolved-revision-file base-revision.txt --merged qw25-merged --evidence evaluation`.
3. Di lingkungan ekspor, jalankan `python scripts/classroom/export-cloud-onnx.py export --merged qw25-merged --exported qw25-export`, lalu `python scripts/classroom/export-cloud-onnx.py quantize --merged qw25-merged --exported qw25-export --bundle qw25-browser`.
4. Jalankan evaluasi pada browser menggunakan bundel hasil ekspor. Setelah lulus, unggah bundel ke Hub dan catat revisi serta SHA-256 file bobot. Deploy ulang AIRI dengan revisi tersebut, lalu ulangi pengujian pada kedua URL.

Rujukan materi [Definisi cloud NIST](https://csrc.nist.gov/pubs/sp/800/145/final) · [Model layanan Microsoft Azure](https://azure.microsoft.com/en-us/resources/cloud-computing-dictionary/what-are-iaas-paas-and-saas) · [Zona ketersediaan Azure](https://learn.microsoft.com/en-us/azure/reliability/availability-zones-overview) · [AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html).

## 5. Amati deployment

Vercel menjalankan endpoint `/api/metrics`. Jalankan Prometheus dan Grafana pada mesin yang bisa menjangkau deployment, atau gunakan fitur Metrics Endpoint Grafana Cloud untuk scrape langsung. Buka [panduan monitoring](monitoring/README.md). Target Prometheus harus **UP**, dan `up{job="airi"}` harus bernilai 1. Counter chat server mengukur mode inferensi terkelola. Untuk mode lokal, gunakan DevTools browser untuk mengamati unduhan dan waktu respons.

## Bukti proyek akhir

Sertakan commit yang digunakan, URL deployment, satu chat yang memakai catatan, hasil uji dua akun, dan dashboard metrik. Tutup nilai token, sandi, identitas pribadi, maupun header Authorization dalam semua tangkapan layar. Gunakan sumber kode asli sesuai lisensi MIT Project AIRI. Pertahankan atribusi upstream.
