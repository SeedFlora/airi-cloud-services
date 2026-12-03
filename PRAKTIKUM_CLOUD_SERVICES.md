# Praktikum Penutup Cloud Services

[Unduh PowerPoint kelas AIRI dan Grafana (.pptx)](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/airi-cloud-services-kelas.pptx)

Praktikum BINUS ini menjalankan Project AIRI sebagai aplikasi chat dengan pencarian catatan pemilik akun. GitHub menyimpan source. Vercel menjalankan AIRI dan API. Hugging Face Static Space menayangkan build Vue AIRI dan Hub menyediakan model publik. Qwen untuk chat umum berjalan pada CPU Vercel. Granite membuat embedding catatan di browser. Supabase menangani login, PostgreSQL dengan pgvector, dan metrik server.

**Status demo.** Kedua situs publik memakai rilis `39b134f` dan sudah lulus tiga pertanyaan BINUS sehari-hari per situs. Branch ini juga memuat percobaan pencarian semantik. Indeks Supabase sudah terisi dan lulus uji langsung. Preview web masih mengembalikan rujukan umum pada sebagian parafrasa, sehingga fitur semantik belum diaktifkan di produksi. Prometheus mengumpulkan metrik, lalu Grafana menampilkannya.

## 1. Siapkan source

Buka repositori praktikum dan pilih branch `panduan-praktikum-binus` untuk panduan dan notebook. Untuk Codespace baru, pilih **Code → Codespaces → Create codespace**. Jika Codespace sudah tersedia, buka kembali dari daftar **Codespaces**. Di terminal Bash, jalankan `git branch --show-current` dan pastikan hasilnya `panduan-praktikum-binus`.

Perbarui branch dan siapkan versi Node serta pnpm yang dipakai praktikum. Langkah ini juga berlaku untuk Codespace lama yang instalasinya terhenti saat mengunduh CUDA.

```bash
git pull --ff-only
nvm install 26 && nvm use 26
npm install --global pnpm@11.24.0
node --version
pnpm --version
```

Pastikan hasilnya `v26.x.x` dan `11.24.0`. Di terminal baru, jalankan kembali `nvm use 26` dan periksa kedua versi. Jika hasilnya berbeda, gunakan `command -v node` dan `command -v pnpm` untuk melihat program yang dipilih melalui PATH.

```bash
pnpm install --frozen-lockfile && pnpm run build:web
```

Branch praktikum memakai ONNX Runtime untuk CPU yang sudah disertakan dalam paket. Turbo membangun satu paket pada satu waktu untuk mengurangi penggunaan RAM di Codespace kelas. Setelah build berhasil, buka `apps/stage-web/dist/index.html` di Explorer untuk memastikan berkas hasil tersedia. Kenali `vercel.json`, `api/`, `supabase/`, dan `monitoring/`, lalu uji alur aplikasi melalui URL Vercel setelah deploy. Gunakan SHA pada `main` ketika mengulang deployment pengajar.

## 2. Siapkan Supabase

Buat project kosong jika tersedia. Di SQL Editor, jalankan semua file dalam `supabase/migrations/` berdasarkan urutan nama file. Buka Authentication dan pastikan provider Email aktif. Buat dua pengguna uji melalui **Users → Add user → Create user**, dengan alamat uji berbeda dan **Auto Confirm User**. Pada project bersama, pertahankan konfigurasi Auth yang dipakai aplikasi lain dan atur akses hanya melalui daftar khusus AIRI.

**Beri akses siswa yang sudah punya akun.** Temukan emailnya di **Authentication → Users**. Di **SQL Editor → New query**, jalankan [kueri pemberian akses melalui email](supabase/README.md#beri-akses-kelas-melalui-email). Periksa hasil `anggota_kelas` dan `email_terkonfirmasi`, lalu uji tombol **Masuk** di AIRI. Ulangi untuk setiap akun uji.

Peserta baru memilih **Daftar akun** di AIRI, mengisi email, lalu memilih **Ajukan akun**. Pengelola memeriksa pengajuan, menyiapkan akses kelas dan menyampaikan detail masuk secara pribadi. Sesudah mendapat akses, peserta memilih **Masuk**. Satu akun kelas dapat dipakai di kedua deployment. [Langkah verifikasi dan pemberian akses](supabase/README.md#pengajuan-akun-kelas)

Ambil Project URL dan publishable key untuk frontend. Gunakan secret key Supabase untuk RPC pengajuan akun, kuota, dan metrik server. Aplikasi mengirim JWT pemilik akun ke operasi catatan agar Postgres menerapkan RLS. [Panduan pengujian Supabase](supabase/README.md)

## 3. Siapkan Vercel dan Hugging Face Static Space

Frontend AIRI menggunakan Vue. Vercel menjalankan Qwen2.5-0.5B-Instruct yang dilatih ulang untuk materi cloud memakai ONNX Runtime CPU. Build Vercel mengambil model publik dengan revisi dan SHA-256 yang dipin di GitHub. Kedua situs memakai API Vercel untuk chat umum. Granite membuat embedding 384 dimensi di browser saat catatan disimpan atau dicari. PostgreSQL dengan pgvector mencari catatan milik akun yang sedang masuk melalui RLS. Eksperimen pencarian materi BINUS di branch ini membuat embedding di endpoint preview Vercel dan mencocokkannya dengan indeks materi kampus yang terpisah. Jawaban terverifikasi pada demo mencantumkan halaman PDF dan tautan resmi BINUS.

### Urutan deploy dari nol

1. Siapkan Supabase dan akun uji. Jalankan migrasi dari `supabase/migrations/` sesuai urutan nama file. Ambil Project URL dan publishable key.
2. Di Hugging Face, buat Space dengan SDK **Static**. Catat origin HTTPS langsung dari aplikasi Space. Pilih URL yang berakhir `.static.hf.space` untuk deployment standar. URL `huggingface.co/spaces/...` membuka halaman repo Space.
3. Di Vercel, impor repository GitHub. Gunakan root repository dan Node.js 26.x. Biarkan `vercel.json` menetapkan preset Vite, build, dan output. Perintah build efektif adalah `pnpm run build:web && node scripts/write-airi-static-manifest.mjs && node scripts/stage-airi-cpu-model.mjs --if-enabled && node scripts/stage-binus-embedding-model.mjs --if-enabled`. Output ada di `apps/stage-web/dist`.
4. Masukkan variabel Production. Di `VITE_CLASSROOM_API_ORIGIN`, isi origin HTTPS production Vercel tempat API kelas berjalan. Untuk kedua variabel Space, isi origin HTTPS yang sama dari langkah 2. Gunakan origin biasa, seperti `https://app.example.com`, tanpa path, query, atau fragment.
5. Deploy Vercel dan tunggu status **Ready**. Cocokkan domain Production dengan `VITE_CLASSROOM_API_ORIGIN`. Jika domain berubah, perbarui variabel dan redeploy.
6. Build dan unggah Static Space. Pilih artefak workflow GitHub dengan SHA yang sudah diuji. Jika menyalin Vercel, gunakan manifest aset dari deployment **Ready** pada SHA tersebut.
7. Buka deployment Vercel dan aplikasi langsung Space. Uji **Daftar akun** dengan alamat email uji dan pastikan pengajuan masuk ke antrean. Gunakan dua akun terverifikasi untuk menguji login, logout, dan pembatasan catatan. Halaman pengaturan Space tersedia lewat `/#/settings`.

### Variabel Vercel Production

| Variabel | Tipe | Nilai |
| --- | --- | --- |
| `ENABLE_EXPERIMENTAL_COREPACK` | Config | `1` |
| `ONNXRUNTIME_NODE_INSTALL_CUDA` | Config | `skip` |
| `VERCEL_SUPPORT_LARGE_FUNCTIONS` | Config | `1` |
| `AIRI_CLASSROOM_CHAT_BACKEND` | Config | `vercel-cpu` |
| `VITE_CLASSROOM_CHAT_BACKEND` | Config | `vercel-cpu` |
| `VITE_CLASSROOM_MODE` | Config | `1` |
| `VITE_CLASSROOM_LOCAL_AI` | Config | `1` |
| `VITE_SUPABASE_URL` | Config | Project URL Supabase |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Config | Publishable key Supabase |
| `VITE_CLASSROOM_API_ORIGIN` | Config | Origin HTTPS Vercel Production |
| `VITE_CLASSROOM_SPACE_ORIGIN` | Config | Origin HTTPS aplikasi Static Space |
| `CLASSROOM_SPACE_ORIGIN` | Config | Origin HTTPS aplikasi Static Space yang sama untuk CORS API |
| `SUPABASE_SECRET_KEY` | Secret | Secret key Supabase |
| `METRICS_TOKEN` | Secret | [Buat token monitoring](monitoring/README.md#membuat-token-monitoring) dan pakai nilai yang sama di Vercel dan scraper. |

`VITE_*` adalah konfigurasi publik dari build. Build CPU mengambil model publik dari Hub tanpa token inferensi Hugging Face.

### Build Static dengan GitHub Actions

1. Di **Settings → Secrets and variables → Actions → Variables**, tambahkan `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `VITE_CLASSROOM_API_ORIGIN`, dan `VITE_CLASSROOM_SPACE_ORIGIN`.
2. Buka **Actions → Build AIRI for Hugging Face Spaces → Run workflow**. Pilih branch yang memuat workflow dan kode deployment. Akses tulis diperlukan untuk menjalankan workflow secara manual.
3. Saat run sukses, cocokkan git SHA. Unduh artefak `airi-hf-static`. Pastikan `index.html`, `README.md`, `LICENSE`, dan `assets/` berada di root folder hasil ekstrak.
4. Setelah `hf auth login` lokal, jalankan `hf upload <namespace>/<space> <folder-dist> --repo-type space`. Jangan masukkan token ke repo atau hasil build.
5. Buka tab **App** di Space. Cocokkan commit unggah pada tab **Files**. Jika variabel build berubah, jalankan workflow kembali sebelum upload.

### Salin build Vercel yang sudah Ready

File `airi-static-manifest.json` tersedia pada root URL produksi. Untuk setiap entri `files`, unduh `path` dari domain yang sama, pertahankan jalur folder, lalu cocokkan `size` dan `sha256`. Setelah menyiapkan semua aset, sertakan `LICENSE` dan `README.md` yang mencantumkan `sdk: static` serta `app_file: index.html`. Unggah folder yang berisi `index.html` di root. Pada origin Space yang terdaftar, bundle beralih ke rute hash dan memakai origin API Vercel yang dikompilasi saat build.

## 4. Uji login, RAG, dan isolasi data

1. Buka URL Vercel dan Hugging Face pada browser tanpa sesi. Pastikan halaman meminta login. GET `/api/hf/v1/models` langsung ke Vercel tanpa bearer mengembalikan 401.
2. Masuk sebagai akun A. Simpan catatan **Panduan Praktikum Cloud Services** dengan isi sintetis **Kode akses simulasi praktikum adalah CLOUD-863.**
3. Tanya **Apa kode uji rak buku menurut catatan saya?** Tunggu embedding Granite siap di browser. Buka **Cuplikan catatan rujukan** dan bandingkan isinya dengan jawaban. Supabase memakai fungsi `match_cloud_documents` untuk merangking vektor menurut kemiripan kosinus dengan kebijakan RLS.
4. Keluar dari A. Masuk sebagai B menggunakan profil terpisah atau jendela privat. Catatan A tidak terlihat. Pertanyaan yang sama tidak boleh mengambil konteks catatan A.
5. Dari salinan lokal, jalankan `npx supabase init` jika config belum ada, lalu `npx supabase db start` dan `npx supabase test db`. Jalankan Docker lebih dahulu. Tes pgTAP memeriksa pencarian vektor, pembatasan akun kelas, dan isolasi catatan antar akun.
6. Untuk fakta kampus, coba **Apa itu BINUSMAYA?**, **BINUS itu apa sih?**, atau **kampus binus lokasi dimana**. Cocokkan jawaban dengan halaman PDF lalu buka tautan sumber resmi. Awalan `/binus` bersifat opsional. AIRI produksi memakai aturan topik dan beberapa variasi kata dari PDF. Jika topik atau kampus ambigu, sebutkan satu topik dan kampus. Untuk fakta tanpa dukungan materi, AIRI memberi kanal rujukan resmi.

### Eksperimen isi indeks materi BINUS

1. Jalankan migrasi `20261203120000_airi_binus_material.sql`. Indeks berada di `airi_private.binus_material`; setiap baris menyimpan topik, frasa, dan 384 angka.
2. Siapkan model pinned dengan `node scripts/stage-binus-embedding-model.mjs`. Jalankan `node scripts/embed-binus-passages.mjs data/airi-binus-material.json binus-material-seed.json`. File hasil memuat `p_rows` dengan 40 vektor dan tidak memuat kredensial.
3. Sebagai pengelola database, jalankan `select public.replace_airi_binus_material($airi$<isi array p_rows>$airi$::jsonb);` melalui Supabase SQL Editor. Salin hanya array `p_rows` dari file hasil. Fungsi mengembalikan `40` dan mengganti seluruh korpus dalam satu transaksi.
4. Aktifkan `AIRI_BINUS_VECTOR_SEARCH=1` dan `VITE_AIRI_BINUS_VECTOR_SEARCH=1` hanya untuk deployment uji yang terisolasi. Pertahankan build demo untuk URL produksi.
5. Tanya **Butuh cari jurnal buat tugas di BINUS Bandung, minta bantuan bagian mana?** Pada uji produksi langsung di Supabase, kandidat `library-bandung` mendapat skor kosinus sekitar 0,881. Pada preview web endpoint memberi HTTP 200 dengan `topic_id: null` dan chat menampilkan rujukan umum; jawaban dengan PDF hlm. 3 belum terbukti lewat alur web tersebut. Pada tab Network, POST `/api/classroom/binus-material` memakai sesi akun kelas.
6. Jalankan `node --test scripts/tests/binus-search.node-test.mjs`. Jangan menyalin catatan pengguna ke korpus. Catatan memakai tabel dan kebijakan RLS sendiri.

Untuk chat umum, mulai percakapan baru dan coba **Apa itu cloud computing?**. Qwen menghasilkan jawaban umum di Vercel. Uji di kedua situs dan cek bahwa browser tidak mengunduh berkas bobot Qwen 632 MB. Untuk memakai catatan, sebutkan catatan di pertanyaan. API chat juga menerima pilihan `use_notes`.

Unggah [notebook pelatihan](docs/airi-cloud-chat-colab.ipynb) ke Colab dan pilih GPU Tesla T4. Jalankan enam epoch LoRA dengan 72 pertanyaan latihan, lalu bandingkan jawaban sebelum dan sesudah pada empat pertanyaan terpisah. Unduh ZIP berisi adapter dan laporan dari panel **Files**. Gabungkan adapter dengan revisi model dasar yang sama, ekspor ke ONNX, lalu uji di browser sebelum memasang revisi baru pada kedua situs. Revisi model yang dipakai AIRI tercatat dalam `classroom-chat-model.ts`.

Untuk mereproduksi ekspor, pakai Python 3.13 dan dua lingkungan Python. Lingkungan merge memakai `torch==2.11.0`, `transformers==5.24.1`, `peft==0.22.0`, `accelerate==1.16.0`, dan `huggingface-hub==1.33.0`. Lingkungan ekspor memakai `torch==2.11.0`, `transformers==4.57.6`, `optimum==2.1.0`, `optimum-onnx==0.1.0`, `onnx==1.22.0`, dan `onnxruntime==1.20.1`. Ganti jalur contoh dengan folder kerja Anda.

1. Di lingkungan merge, jalankan `hf download Qwen/Qwen2.5-0.5B-Instruct --revision 7ae557604adf67be50417f59c2c2f167def9a775 --local-dir qw25-base`. Salin SHA basis dari notebook ke `base-revision.txt`.
2. Jalankan `python scripts/classroom/merge-cloud-adapter.py --archive airi-cloud-chat-adapter.zip --base qw25-base --base-revision 7ae557604adf67be50417f59c2c2f167def9a775 --resolved-revision-file base-revision.txt --merged qw25-merged --evidence evaluation`.
3. Di lingkungan ekspor, jalankan `python scripts/classroom/export-cloud-onnx.py export --merged qw25-merged --exported qw25-export`, lalu `python scripts/classroom/export-cloud-onnx.py quantize --merged qw25-merged --exported qw25-export --bundle qw25-browser`.
4. Jalankan evaluasi pada browser menggunakan bundel hasil ekspor. Setelah lulus, unggah bundel ke Hub dan catat revisi serta SHA-256 file bobot. Deploy ulang AIRI dengan revisi tersebut, lalu ulangi pengujian pada kedua URL.

Rujukan materi [Definisi cloud NIST](https://csrc.nist.gov/pubs/sp/800/145/final) · [Model layanan Microsoft Azure](https://azure.microsoft.com/en-us/resources/cloud-computing-dictionary/what-are-iaas-paas-and-saas) · [Zona ketersediaan Azure](https://learn.microsoft.com/en-us/azure/reliability/availability-zones-overview) · [AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html).

## 5. Amati deployment

Vercel menjalankan endpoint `/api/metrics`. Jalankan Prometheus dan Grafana pada mesin yang bisa menjangkau deployment, atau gunakan fitur Metrics Endpoint Grafana Cloud untuk scrape langsung. Buka [panduan monitoring](monitoring/README.md). Target Prometheus harus **UP**, dan `up{job="airi"}` harus bernilai 1. Counter chat server mengukur mode inferensi terkelola. Untuk mode lokal, gunakan DevTools browser untuk mengamati unduhan dan waktu respons.

## 6. Latih adapter dengan data BINUS

1. Baca [PDF Materi Pengetahuan BINUS untuk AIRI](data/binus/materi-pengetahuan-binus-untuk-airi.pdf) untuk memeriksa fakta kampus dan rujukannya.
2. Unduh [ZIP dataset BINUS](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/data/binus/binus-finetune-data.zip). Paket ini berisi 36 contoh latih, 6 validasi, dan 6 uji.
3. Buka [notebook praktikum langsung di Google Colab](https://colab.research.google.com/github/SeedFlora/airi-cloud-services/blob/panduan-praktikum-binus/notebooks/airi-fine-tuning-colab-kaggle.ipynb). Pilih runtime GPU T4 jika tersedia. Untuk Kaggle, gunakan [file notebook](notebooks/airi-fine-tuning-colab-kaggle.ipynb).
4. Pada bagian **Impor dataset BINUS**, pilih ZIP yang sudah diunduh. Jika pemilih file tidak muncul, unggah lewat **Files → Upload to session storage**, lalu isi `DATA_LOCATION` dengan `/content/binus-finetune-data.zip`.

Untuk menguasai alur kerja, latih adapter LoRA Qwen2.5 0,5B selama empat epoch dengan notebook kelas. Bandingkan model dasar dan adapter pada enam pertanyaan uji dengan pengaturan generasi yang sama. Unduh ZIP adapter dan catatan evaluasi setelah selesai.

Demo Colab melatih Qwen3 0,6B selama delapan epoch lalu melanjutkannya selama empat epoch, dengan tambahan 30 contoh latih dan enam contoh validasi yang menyertakan rujukan. Validation loss pada tahap lanjutan turun dari 1,0131 menjadi 0,9295. Pada 12 pertanyaan baru dari enam topik yang sama, adapter menyalin kutipan sesuai rujukan untuk 12 dari 12 pertanyaan ketika kutipan relevan diberikan di prompt. Buka `evaluasi-binus-qwen3-12epoch.json` di **AIRI BINUS - Qwen3 LoRA dan Evaluasi.zip** untuk memeriksa hasil per pertanyaan. Uji itu mengukur penyalinan rujukan pada skenario tersebut. Demo AIRI di Vercel dan Hugging Face memakai Qwen2.5 0,5B di CPU Vercel untuk chat umum. Pertanyaan kampus yang dikenali memakai jawaban berbasis materi PDF dan rujukan resmi.

### Ulangi pelatihan Qwen3 dengan data berkonteks

Buka [notebook Qwen3 8+4 di Google Colab](https://colab.research.google.com/github/SeedFlora/airi-cloud-services/blob/panduan-praktikum-binus/notebooks/airi-qwen3-8-plus-4.ipynb) atau impor [file notebook](notebooks/airi-qwen3-8-plus-4.ipynb) ke Kaggle. Gunakan ZIP dataset BINUS yang sama dengan latihan dasar. Notebook melatih delapan epoch dengan 36 contoh latih dan enam validasi. Lanjutkan empat epoch dengan gabungan 66 contoh latih dan 12 validasi. Terakhir, uji 12 pertanyaan terpisah dan simpan laporan pencocokan kutipan. Notebook mengunci revisi dasar dan memeriksa hash dataset.

Contoh berkonteks pada notebook ini direkonstruksi dari enam topik dan rujukan yang terarsip. Hasil 12/12 berasal dari run Colab yang diarsipkan. Validasi notebook baru memeriksa template tokenizer pada 78 contoh dan menjalankan satu langkah optimisasi pada model Qwen3 kecil di CPU. Isi skor notebook baru dari hasil runtime GPU masing-masing.

## Bukti proyek akhir

Sertakan commit yang digunakan, URL deployment, satu chat yang memakai catatan, hasil uji dua akun, dan dashboard metrik. Tutup nilai token, sandi, identitas pribadi, maupun header Authorization dalam semua tangkapan layar. Gunakan sumber kode asli sesuai lisensi MIT Project AIRI. Pertahankan atribusi upstream.
