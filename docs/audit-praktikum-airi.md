# Audit praktikum AIRI untuk pembaca baru

Pemeriksaan 3 Desember 2026 menggunakan source cabang `panduan-praktikum-binus`, demo Vercel pengajar dan Hugging Face Static Space. Proyek yang dibuat mahasiswa memiliki konfigurasi dan kuota sendiri.

| Bagian | Pemeriksaan | Hasil dan batas |
|---|---|---|
| PowerPoint | 78 halaman materi, 10 halaman pemutar, 76 langkah | Setiap langkah memiliki tujuan visual, petunjuk tindakan, tanda berhasil, dan GIF. Ilustrasi perangkat dan simulasi diberi label. Rekaman browser ditambahkan pada 10 demonstrasi. Sepuluh MP4 dengan suara tertanam di berkas PowerPoint. |
| Video | 10 bab dengan narasi Indonesia | Ada daftar waktu per slide. Gerakan, seleksi, salin, pindah tab dan tempel dapat diulang melalui pemutar video. |
| Codespaces dan Git | Branch, versi Node/pnpm dan fast-forward | Fast-forward diuji pada remote lokal dengan commit asli. Gunakan hanya fork sendiri. Bukti build terverifikasi berasal dari arsip. |
| Database | Lima migrasi dari kosong, PostgreSQL lokal dengan pgvector dan fixture Auth | 68 asersi lulus, termasuk 29 pemeriksaan RLS. Dua akun uji membedakan catatan pemilik dari catatan akun lain. |
| Vercel dan Hugging Face | Login dan chat di browser dengan akun uji | Definisi cloud, IaaS/PaaS dan elastisitas benar pada kedua situs. Percobaan pertama dari Space mendapat HTTP 503. Pengujian ulang lengkap lulus. Nol unduhan berkas bobot Qwen pada browser selama enam jawaban yang lulus. |
| Materi BINUS | Tiga pertanyaan berbahasa Indonesia per situs | Enam jawaban lulus pemeriksaan fakta, halaman PDF dan tautan sumber. Tidak memerlukan awalan `/binus`. Pengenalan parafrasa di luar bahan masih terbatas. |
| Hugging Face Static | Alamat publik, CORS, konfigurasi dan validasi tujuan workflow | Cek tujuan menerima Space publik yang benar dan menolak ketidakcocokan. Alur publikasi baru tidak diulang ke Space baru milik mahasiswa saat audit. |
| Observabilitas | Metrik, lima kueri PromQL dan panel | Uji kueri berhasil. Contoh editor Grafana lokal dan hasil historis Grafana Cloud diberi konteks. CPU/RAM mencerminkan proses yang melayani permintaan metrik. |
| Fine-tuning Colab | PDF delapan halaman, ZIP, notebook publik dan uji lokal | 36 contoh latih, 6 validasi, 6 uji. Tahap impor ZIP dan tokenizer diuji ulang. Pelatihan empat epoch serta pengunduhan adapter pada sesi GPU baru tidak diulang dalam audit. |
| Tautan dan kredensial | Pemeriksaan anonim pada berkas publik dan sensor bukti | Membaca materi tidak memerlukan akun. Fork, deploy, administrasi, dan pemakaian GPU memerlukan login pada layanan terkait. Nilai token, sandi, dan sesi tidak disertakan pada tutorial. |

## Perbaikan dari uji pembaca pertama

- Peserta mulai dari mouse, klik, tab dan salin-tempel sebelum membuka repositori.
- Siswa menyiapkan `main` pada fork kelompok sebelum Vercel melakukan impor. SHA dipakai untuk memeriksa versi.
- Satu panduan Markdown mengikuti nomor halaman di PowerPoint. Kode panjang dapat disalin dari langkah yang sama. Membaca antrean dan menandai pengajuan selesai memiliki blok berbeda.
- Sesi A memakai jendela biasa, sesi B memakai jendela privat. Pengelola memeriksa status konfirmasi email dan keanggotaan kelas secara terpisah.
- Panduan membedakan model untuk chat umum, sumber jawaban BINUS, pencarian catatan pemilik, dan latihan adapter di Colab.
- Retensi metrik Grafana Free selama 14 hari dibedakan dari persetujuan langganan dan keberadaan dashboard.

[Buka panduan pembelajaran](../PRAKTIKUM_CLOUD_SERVICES.md) · [Video dan titik mulai per slide](media/praktikum-airi/README.md)
