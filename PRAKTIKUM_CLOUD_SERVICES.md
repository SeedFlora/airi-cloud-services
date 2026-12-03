# Praktikum Cloud Services BINUS dari nol

[Unduh PowerPoint kelas](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/airi-cloud-services-kelas.pptx)

[Video per bab, narasi dan daftar waktu](docs/media/praktikum-airi/README.md) · [Apa saja yang diuji](docs/audit-praktikum-airi.md)

Buka PPT di PowerPoint desktop, kemudian tekan **F5**. Tekan **panah kanan** untuk maju satu slide dan **Esc** untuk keluar. Animasi di kanan berjalan otomatis. Klik **Tonton video bab ini di PPT**, lalu klik tombol putar untuk mendengar penjelasan. Jeda saat mencoba, kemudian klik **Kembali ke langkah tadi**. Sepuluh video tersimpan di dalam PowerPoint dan juga dapat diunduh per bab. **Simulasi** memperagakan gerakan dengan nilai contoh. **Rekaman browser** menampilkan interaksi yang benar-benar direkam.

Nomor di bawah sama dengan nomor slide. Klik gambar untuk memperbesar. Gunakan URL proyek milik kelompok ketika mencoba aplikasi.

## Daftar isi

- [Sebelum mulai](#halaman-03)
- [GitHub dan Codespaces](#halaman-08)
- [Supabase](#halaman-15)
- [Vercel dan Qwen](#halaman-23)
- [Uji akun, chat dan catatan](#halaman-30)
- [Akses peserta kelas](#halaman-37)
- [Hugging Face Spaces](#halaman-39)
- [Pemantauan Grafana](#halaman-48)
- [Latihan Colab](#halaman-64)
- [Penutup](#halaman-77)

<a id="halaman-03"></a>

## 3. Nyalakan komputer dan kenali penunjuk

**Sebelum mulai** · Semua peserta

1. Jika layar mati, tekan tombol daya komputer satu kali. Tunggu sampai layar masuk atau desktop muncul. Gunakan akun komputer Anda bila diminta masuk.
2. Letakkan tangan pada mouse atau touchpad. Gerakkan perlahan. Ikuti panah yang berpindah di layar. Klik berarti menekan dan melepas tombol kiri satu kali.
3. Tekan tombol Windows pada keyboard, ketik Edge, lalu tekan Enter. Tunggu jendela Microsoft Edge terbuka.

[![Nyalakan komputer dan kenali penunjuk](docs/assets/praktikum-airi/03.jpg)](docs/assets/praktikum-airi/03.jpg)

Ilustrasi tombol dan gerakan dasar pada komputer Windows.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/03.gif)

**Lanjut ketika** Anda melihat jendela browser dengan kolom alamat panjang di bagian atas.

Pada laptop, ketukan satu jari di touchpad biasanya bekerja seperti klik kiri. Tombol Enter umumnya berada di sebelah kanan deretan huruf.

<a id="halaman-04"></a>

## 4. Buka sebuah alamat dan pindah tab

**Sebelum mulai** · Semua peserta

1. Di Edge, letakkan satu jari pada tombol Ctrl di kiri bawah keyboard. Tahan Ctrl, tekan L satu kali, lalu lepaskan keduanya. Alamat lama akan tersorot.
2. Ketik github.com lalu tekan Enter. Tunggu halaman GitHub. Tahan Ctrl, tekan T, lalu lepaskan. Tab baru terbuka.
3. Lihat deretan judul di paling atas jendela. Klik tab GitHub tadi untuk kembali. Klik nama tab baru untuk pindah lagi.

[![Buka sebuah alamat dan pindah tab](docs/assets/praktikum-airi/04.jpg)](docs/assets/praktikum-airi/04.jpg)

Ilustrasi empat kombinasi tombol yang digunakan pada praktikum Windows.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/04.gif)

**Lanjut ketika** Ada dua tab di satu jendela. Saat judul tab diklik, isi halaman di bawahnya berubah.

Browser adalah program untuk membuka situs web. Tab adalah satu halaman di dalam jendela browser. Gunakan kolom alamat di atas halaman untuk membuka situs.

<a id="halaman-05"></a>

## 5. Latih salin dan tempel di dua tab

**Sebelum mulai** · Semua peserta

1. Di tab pertama, tekan Ctrl+L, ketik Latihan AIRI dan biarkan teks itu di kolom alamat. Jangan tekan Enter. Tekan Ctrl+A untuk menyorot semua teks di kolom itu.
2. Tahan Ctrl, tekan C satu kali, lalu lepaskan. Klik tab kedua di bagian atas untuk berpindah. Tekan Ctrl+L agar kolom alamat tab kedua aktif.
3. Tekan Ctrl+V. Setelah tulisan yang sama muncul, tekan Esc. Saat menempel perintah nanti, periksa dulu isi dan tab tujuan sebelum menekan Enter atau Run.

[![Latih salin dan tempel di dua tab](docs/assets/praktikum-airi/05.jpg)](docs/assets/praktikum-airi/05.jpg)

Ilustrasi pemilihan, penyalinan, perpindahan tab, dan penempelan. Rekaman menunjukkan praktik yang sama dengan contoh SQL.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/05.gif)

**Lanjut ketika** Tulisan Latihan AIRI terlihat di tab kedua tanpa diketik ulang.

Saat kolom sudah dipilih, Ctrl+A menyorot isinya. Ctrl+C menyalin. Ctrl+V menempel. Contoh ini hanya melatih gerakan.

<a id="halaman-06"></a>

## 6. Buka bahan kelas di browser

**Sebelum mulai** · Semua peserta

1. Buka Chrome atau Edge. Klik «Repositori kelas» di bawah. Saat menyunting slide di PowerPoint, tahan Ctrl sambil mengeklik tautan.
2. Cari nama SeedFlora / airi-cloud-services. Di atas daftar file, lihat panduan-praktikum-binus. Itu nama cabang yang menyimpan bahan kelas.
3. Biarkan tab GitHub terbuka. Tekan Ctrl+T untuk membuka tab lain. Untuk kembali, klik nama tab lama di bagian atas browser.

[Repositori kelas](https://github.com/SeedFlora/airi-cloud-services/tree/panduan-praktikum-binus)

[![Buka bahan kelas di browser](docs/assets/praktikum-airi/06.jpg)](docs/assets/praktikum-airi/06.jpg)

Halaman publik GitHub. Nama pemilik, repositori, dan cabang terlihat di atas daftar file.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/06.gif)

**Lanjut ketika** Nama repositori dan cabang di layar Anda sama dengan gambar.

Repositori adalah folder proyek yang tersimpan di GitHub. Cabang adalah versi kumpulan file. Nama pemilik berubah setelah Anda membuat salinan sendiri.

<a id="halaman-07"></a>

## 7. Kenali akun pengelola dan akun peserta

**Sebelum mulai** · Semua peserta

1. Pilih satu pengelola di kelompok. Ia memakai akun GitHub, Supabase, dan Vercel untuk menyiapkan aplikasi. Tiap layanan akan dibuka pada langkahnya.
2. Siapkan dua alamat email berbeda untuk akun peserta A dan B. Keduanya akan dipakai untuk menguji apakah catatan A hanya terlihat oleh A.
3. Klik «Contoh AIRI» untuk melihat layar tujuan. Setelah deploy, gunakan alamat aplikasi kelompok untuk semua pengujian.

[Contoh AIRI](https://airi-cloud-services.vercel.app/)

[![Kenali akun pengelola dan akun peserta](docs/assets/praktikum-airi/07.jpg)](docs/assets/praktikum-airi/07.jpg)

Layar masuk pada aplikasi contoh pengajar. Tiap kelompok akan memperoleh alamat sendiri.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/07.gif)

**Lanjut ketika** Pada contoh AIRI terlihat pilihan masuk dan pendaftaran. Setelah mengenali layarnya, tutup tab contoh.

Akun kelas dipakai di dalam AIRI. Akun pengelola dipakai untuk mengatur layanan. Anda dapat membaca bahan kelas di GitHub tanpa masuk.

<a id="halaman-08"></a>

## 8. Masuk ke GitHub dan buka formulir Fork

**GitHub dan Codespaces** · Mahasiswa pemilik fork

1. Di tab repositori kelas, klik Sign in. Jika belum memiliki akun GitHub, pilih Sign up, buat akun, lalu ikuti verifikasi email yang diminta.
2. Sesudah masuk, buka kembali tab repositori kelas. Pastikan nama pemiliknya SeedFlora.
3. Klik Fork di kanan atas. Fork membuat salinan kode di akun GitHub Anda.

[Buka branch kelas](https://github.com/SeedFlora/airi-cloud-services/tree/panduan-praktikum-binus)

[![Masuk ke GitHub dan buka formulir Fork](docs/assets/praktikum-airi/08.jpg)](docs/assets/praktikum-airi/08.jpg)

Contoh GitHub Docs. Tombol Fork berada di kanan atas halaman repositori.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/08.gif)

**Lanjut ketika** Form Create a new fork menampilkan SeedFlora/airi-cloud-services sebagai sumber.

GitHub menyimpan kode. Fork adalah salinan milik Anda yang bisa dihubungkan ke Vercel. Jika belum punya akun, pilih Sign up, verifikasi email, lalu buka kembali tautan repositori. Satu anggota kelompok menjadi pemilik fork dan layanan kelompok untuk praktik ini.

<a id="halaman-09"></a>

## 9. Salin semua branch ke akun Anda

**GitHub dan Codespaces** · Mahasiswa pemilik fork

1. Di Owner, pilih akun GitHub Anda.
2. Pertahankan nama airi-cloud-services.
3. Kosongkan centang Copy the main branch only.
4. Klik Create fork.

[Petunjuk fork GitHub](https://docs.github.com/en/pull-requests/how-tos/work-with-forks/fork-a-repo?tool=webui)

[![Salin semua branch ke akun Anda](docs/assets/praktikum-airi/09.jpg)](docs/assets/praktikum-airi/09.jpg)

Petikan petunjuk resmi GitHub untuk opsi Copy the DEFAULT branch only.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/09.gif)

**Lanjut ketika** Pada fork Anda, menu branch memuat panduan-praktikum-binus.

Di dokumentasi GitHub, label generiknya “Copy the DEFAULT branch only”. Pada repo ini default-nya main. Jika Anda sudah telanjur menyalin main saja, buka Branches pada fork lalu buat panduan-praktikum-binus dari branch bernama sama pada upstream menggunakan pemilih sumber, atau ikuti pemulihan Git yang tercantum di catatan slide pemilihan branch.

<a id="halaman-10"></a>

## 10. Buka Codespace dari branch kelas

**GitHub dan Codespaces** · Mahasiswa pemilik fork

1. Di fork Anda, klik nama branch di atas daftar berkas.
2. Pilih panduan-praktikum-binus.
3. Klik Code, lalu tab Codespaces.
4. Klik Create codespace on panduan-praktikum-binus.

[Cara membuka Codespace](https://docs.github.com/en/codespaces/developing-in-a-codespace/creating-a-codespace-for-a-repository?tool=webui)

[![Buka Codespace dari branch kelas](docs/assets/praktikum-airi/10.jpg)](docs/assets/praktikum-airi/10.jpg)

Contoh GitHub Docs. Nama branch pada tombol mengikuti pilihan di fork.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/10.gif)

**Lanjut ketika** Editor VS Code terbuka di tab browser dan menampilkan berkas proyek.

Codespace adalah komputer kerja daring yang sudah memuat salinan repo. Bila sudah ada Codespace milik Anda pada branch kelas, klik namanya di daftar. Jika GitHub menampilkan batas penggunaan, pengajar memeriksa kuota sebelum build. Jika branch tidak ada di fork, pemilik dapat memulihkannya dari terminal Codespace fork dengan git fetch https://github.com/SeedFlora/airi-cloud-services.git panduan-praktikum-binus, git switch -c panduan-praktikum-binus FETCH_HEAD, lalu git push -u origin panduan-praktikum-binus. Lakukan ini hanya jika nama fork sendiri tampil pada git remote get-url origin.

<a id="halaman-11"></a>

## 11. Temukan terminal dan folder kerja

**GitHub dan Codespaces** · Mahasiswa pemilik fork

1. Di Codespace, buka menu ☰, lalu Terminal → New Terminal.
2. Pilih Bash bila editor meminta jenis terminal.
3. Tempel perintah di bawah ke panel TERMINAL dan tekan Enter.

```
pwd
git branch --show-current
git remote get-url origin
```

[![Temukan terminal dan folder kerja](docs/assets/praktikum-airi/11.jpg)](docs/assets/praktikum-airi/11.jpg)

Contoh GitHub Docs. Ketik perintah kelas di panel TERMINAL pada bagian bawah.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/11.gif)

**Lanjut ketika** Folder berakhir dengan /airi-cloud-services, pemilik origin adalah Anda, dan branch bernama panduan-praktikum-binus.

pwd memperlihatkan direktori kerja. git branch --show-current menampilkan branch aktif. git remote get-url origin menunjukkan alamat tujuan push. Nama akun GitHub Anda harus muncul sebelum /airi-cloud-services. Jika direktori berbeda, jalankan cd "$(git rev-parse --show-toplevel)" dari dalam repo. Jika pemiliknya SeedFlora, tutup Codespace itu dan buka Codespace dari fork sendiri. Di terminal Bash, tempel perintah setelah tanda $ lalu tekan Enter. Tanda $ yang ditampilkan terminal tidak perlu diketik.

<a id="halaman-12"></a>

## 12. Pilih versi Node dan pnpm kelas

**GitHub dan Codespaces** · Mahasiswa pemilik fork

1. Di terminal Bash pada folder repo, jalankan blok di bawah.
2. Tunggu sampai prompt terminal muncul kembali.
3. Cocokkan dua nomor versi terakhir.

```
nvm install 26 && nvm use 26
npm install --global pnpm@11.24.0
node --version && pnpm --version
```

[![Pilih versi Node dan pnpm kelas](docs/assets/praktikum-airi/12.jpg)](docs/assets/praktikum-airi/12.jpg)

Keluaran pemeriksaan versi lokal pada checkout pengajaran.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/12.gif)

**Lanjut ketika** Node menampilkan v26.x.x dan pnpm menampilkan 11.24.0.

Node menjalankan JavaScript. pnpm memasang paket proyek. NVM sudah tersedia pada image standar Codespaces. Jika terminal baru kembali ke Node lama, jalankan nvm use 26 lagi. Jika nvm tidak dikenali, pastikan sedang berada di Bash Codespaces, lalu muat ulang terminal. Nama perintah dari repo dan versi paket terkunci di package.json serta .tool-versions.

<a id="halaman-13"></a>

## 13. Bangun aplikasi dari terminal

**GitHub dan Codespaces** · Mahasiswa pemilik fork

1. Jalankan blok di bawah dari folder repo.
2. Biarkan terminal terbuka sampai proses selesai.
3. Di Explorer, buka apps → stage-web → dist.

```
pnpm install --frozen-lockfile && pnpm run build:web
test -s apps/stage-web/dist/index.html && echo "Build selesai"
```

[![Bangun aplikasi dari terminal](docs/assets/praktikum-airi/13.jpg)](docs/assets/praktikum-airi/13.jpg)

Perintah pada panduan kelas dan hasil Build Logs Vercel dari pengujian terdahulu.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/13.gif)

**Lanjut ketika** Terminal menulis Build selesai dan Explorer memuat index.html.

Install memakai versi paket yang terdaftar di pnpm-lock.yaml. ONNX Runtime di branch ini menggunakan CPU. Build menggunakan satu tugas Turbo pada satu waktu. Jika terminal menampilkan galat, baca galat pertama dan cek Node/pnpm serta branch. Perintah pemeriksaan terakhir hanya mencetak pesan jika index.html benar-benar ada. Build lokal menguji frontend; halaman login terhubung dan inferensi baru diuji melalui deployment.

<a id="halaman-14"></a>

## 14. Siapkan main pada fork untuk Vercel

**GitHub dan Codespaces** · Mahasiswa pemilik fork

1. Di Bash, periksa lagi bahwa origin menunjuk ke fork Anda.
2. Dari branch panduan-praktikum-binus, jalankan blok di bawah.
3. Bandingkan dua SHA pendek yang tampil.

```
git remote get-url origin
git push origin HEAD:main
git rev-parse --short HEAD
git rev-parse --short origin/main
```

[![Siapkan main pada fork untuk Vercel](docs/assets/praktikum-airi/14.jpg)](docs/assets/praktikum-airi/14.jpg)

Transkrip uji fast-forward pada fork simulasi lokal. Kedua SHA sesudah push identik.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/14.gif)

**Lanjut ketika** HEAD dan origin/main memiliki SHA yang sama. Catat SHA untuk pemeriksaan deployment.

Vercel mengimpor main secara default. Perintah ini memajukan main pada fork baru ke commit branch pengajaran. Sumber praktikum dan workflow berikutnya tetap panduan-praktikum-binus. Jika muncul non-fast-forward, hentikan langkah ini dan minta pengajar memeriksa riwayat fork. Hindari --force. Tes lokal memakai objek Git asli dan remote bare lokal tanpa menulis ke GitHub.

<a id="halaman-15"></a>

## 15. Buat proyek Supabase untuk kelompok

**Supabase** · Pengelola proyek kelompok

1. Masuk ke dashboard Supabase. Akun baru dapat memilih Continue with GitHub.
2. Klik New project dan pilih organisasi milik kelompok.
3. Isi nama proyek, buat Database Password, lalu pilih region terdekat.
4. Simpan sandi di pengelola sandi dan klik Create new project.

[Dashboard Supabase](https://supabase.com/dashboard)

[![Buat proyek Supabase untuk kelompok](docs/assets/praktikum-airi/15.jpg)](docs/assets/praktikum-airi/15.jpg)

Contoh resmi Supabase untuk formulir proyek. Susunan isian dapat berubah.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/15.gif)

**Lanjut ketika** Nama proyek kelas muncul di dashboard. Tunggu database berstatus Healthy atau Active.

Gunakan satu proyek baru yang khusus untuk latihan. Jika diminta membuat organisasi lebih dahulu, isi nama organisasi kelompok lalu kembali ke New project. Pakai pilihan paket yang disepakati pengajar. Jika kuota proyek habis, pengajar menyiapkan proyek lab khusus. Pastikan Data API untuk schema public aktif. Ini dapat diperiksa di Integrations → Data API. Sandi database hanya untuk administrasi PostgreSQL. Login AIRI akan memakai email dan kata sandi peserta.

<a id="halaman-16"></a>

## 16. Temukan lima berkas migrasi

**Supabase** · Pengelola proyek kelompok

1. Di Explorer Codespace, buka supabase → migrations.
2. Urutkan berkas menurut nama, dari angka terkecil.
3. Klik berkas pertama, lalu salin seluruh isinya.

[Buka lima migrasi SQL](https://github.com/SeedFlora/airi-cloud-services/tree/panduan-praktikum-binus/supabase/migrations)

[![Temukan lima berkas migrasi](docs/assets/praktikum-airi/16.jpg)](docs/assets/praktikum-airi/16.jpg)

Daftar berkas aktual pada folder migrations di branch praktikum.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/16.gif)

**Lanjut ketika** Berkas pertama dimulai dengan 20261201090000 dan berkas kelima dengan 20261203120000.

Migrasi adalah berkas SQL yang membangun tabel, fungsi dan aturan akses. Urutan lengkap pada commit yang diaudit:
1. 20261201090000_airi_cloud_services.sql
2. 20261203090000_airi_classroom_registration.sql
3. 20261203091000_airi_registration_readiness_permissions.sql
4. 20261203105000_airi_classroom_registration_requests.sql
5. 20261203120000_airi_binus_material.sql
Di editor Codespace, klik di dalam berkas lalu Ctrl+A dan Ctrl+C (macOS Cmd+A dan Cmd+C).

<a id="halaman-17"></a>

## 17. Jalankan SQL satu berkas setiap kali

**Supabase** · Pengelola proyek kelompok

1. Di proyek Supabase kelompok, buka SQL Editor → New query.
2. Tempel seluruh SQL berkas pertama dan klik Run.
3. Sesudah Success, buka query kosong baru.
4. Ulangi untuk empat berkas berikutnya sesuai urutan.

[![Jalankan SQL satu berkas setiap kali](docs/assets/praktikum-airi/17.jpg)](docs/assets/praktikum-airi/17.jpg)

Arsip dashboard Supabase. SQL Editor menyediakan editor dan tombol Run.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/17.gif)

**Lanjut ketika** Kelima query selesai tanpa ERROR. Pesan Success. No rows returned wajar untuk pembuatan tabel.

Periksa nama proyek sebelum Run. Jika muncul konfirmasi untuk operasi DDL, cocokkan proyek dan nama berkas sebelum mengizinkan. Jika galat mengatakan relation already exists, periksa apakah berkas pertama telah berhasil sebelumnya. Jangan mengulang seluruh migrasi di database yang sudah berisi data. Salin pesan pertama untuk pengajar. Migrasi kelima membuat struktur korpus BINUS terpisah, yang tetap kosong sampai eksperimen lanjutan.

<a id="halaman-18"></a>

## 18. Periksa vektor dan aturan pemilik

**Supabase** · Pengelola proyek kelompok

1. Di SQL Editor, buka New query.
2. Tempel query pemeriksaan dari blok yang tercantum pada langkah ini dan klik Run.
3. Periksa kolom dimensi, rls_aktif, dan jumlah_kebijakan.

```
select format_type(a.atttypid, a.atttypmod) as dimensi, c.relrowsecurity as rls_aktif, (select count(*) from pg_policies where schemaname='public' and tablename='cloud_documents') as jumlah_kebijakan
from pg_attribute a join pg_class c on c.oid=a.attrelid
where c.oid='public.cloud_documents'::regclass and a.attname='embedding';
```

[SQL pembentuk pgvector dan RLS](https://github.com/SeedFlora/airi-cloud-services/blob/panduan-praktikum-binus/supabase/migrations/20261201090000_airi_cloud_services.sql)

[![Periksa vektor dan aturan pemilik](docs/assets/praktikum-airi/18.jpg)](docs/assets/praktikum-airi/18.jpg)

Arsip Supabase Policies. Empat aturan pada cloud_documents membatasi akses per pemilik.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/18.gif)

**Lanjut ketika** Satu baris menunjukkan vector(384), true, dan 4 kebijakan.

Jalankan di SQL Editor proyek kelas. SQL ini hanya membaca katalog PostgreSQL.

Postgres dapat menampilkan extensions.vector(384) sesuai search_path. RLS adalah Row Level Security. Empat aturan mengatur baca, tambah, ubah, dan hapus. Aplikasi memakai sesi pengguna. SQL Editor berjalan sebagai pengelola sehingga daftar dari editor saja belum membuktikan isolasi peserta.

<a id="halaman-19"></a>

## 19. Periksa login dengan email

**Supabase** · Pengelola proyek kelompok

1. Di Supabase kelompok, buka Authentication → Sign In / Providers.
2. Pilih Email pada daftar penyedia login.
3. Pastikan Enable email provider aktif. Simpan jika Anda mengubahnya.

[![Periksa login dengan email](docs/assets/praktikum-airi/19.jpg)](docs/assets/praktikum-airi/19.jpg)

Arsip dashboard Supabase. Sakelar Enable email provider berada pada panel Email.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/19.gif)

**Lanjut ketika** Tombol Enable email provider terlihat aktif.

Email provider diperlukan agar peserta dapat masuk dengan email dan kata sandi. Teks menu dapat muncul sebagai Providers pada versi dashboard lain. Praktik memakai akun uji yang akan dikonfirmasi oleh pengelola. Pengajuan akun AIRI dikelola terpisah dari pengiriman email.

<a id="halaman-20"></a>

## 20. Buat dua akun uji di Authentication

**Supabase** · Pengelola proyek kelompok

1. Di Authentication → Users, klik Add user → Create user.
2. Isi email uji A dan kata sandi untuk A.
3. Centang Auto Confirm User, lalu klik Create user.
4. Ulangi untuk email dan kata sandi uji B yang berbeda.

[![Buat dua akun uji di Authentication](docs/assets/praktikum-airi/20.jpg)](docs/assets/praktikum-airi/20.jpg)

Arsip dashboard Supabase. Tombol Add user berada di kanan atas daftar Users.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/20.gif)

**Lanjut ketika** Users menampilkan dua akun. Simpan sandinya secara pribadi untuk uji dua sesi.

Gunakan alamat yang berada dalam kendali kelompok dan diizinkan untuk latihan. Lakukan langkah ini dengan berbagi layar dihentikan ketika mengetik kata sandi. Jika pengajar sudah memberikan akun A dan B pada proyek yang sama, langsung periksa keanggotaan mereka pada slide berikutnya. Untuk peserta kelas sebenarnya, pastikan pemilik email sudah diverifikasi melalui daftar kelas sebelum pengelola menandai email terkonfirmasi.

<a id="halaman-21"></a>

## 21. Beri A dan B akses ke kelas

**Supabase** · Pengelola proyek kelompok

1. Buka SQL Editor → New query di proyek yang sama.
2. Salin kedua query dari blok yang tercantum pada langkah ini.
3. Ganti kedua peserta@example.com dengan email A, lalu klik Run.
4. Ulangi kedua query menggunakan email B.

```
insert into airi_private.classroom_members (user_id)
select id from auth.users
where email = 'peserta@example.com'
on conflict (user_id) do nothing;

select u.email,
       u.email_confirmed_at is not null as email_terkonfirmasi,
       m.user_id is not null as anggota_kelas
from auth.users u
left join airi_private.classroom_members m on m.user_id = u.id
where u.email = 'peserta@example.com';
```

[Kueri pemberian akses via email](https://github.com/SeedFlora/airi-cloud-services/blob/panduan-praktikum-binus/supabase/README.md#beri-akses-kelas-melalui-email)

[![Beri A dan B akses ke kelas](docs/assets/praktikum-airi/21.jpg)](docs/assets/praktikum-airi/21.jpg)

Hasil uji PostgreSQL lokal pada akun sintetis. Periksa dua kolom true secara terpisah.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/21.gif)

**Lanjut ketika** Untuk setiap email, email_terkonfirmasi dan anggota_kelas harus sama-sama true.

Kueri pertama mencocokkan email dengan identitas Auth. Kueri kedua memeriksa aksesnya. Hasil 0 baris berarti email atau proyek keliru, atau akun belum dibuat. Bila email_terkonfirmasi=false, lengkapi konfirmasi akun uji. Bila anggota_kelas=false, ulangi INSERT dengan alamat yang tepat.

<a id="halaman-22"></a>

## 22. Catat URL dan kunci publik proyek

**Supabase** · Pengelola proyek kelompok

1. Dari dashboard proyek, klik Connect.
2. Salin Project URL ke catatan pribadi kelompok.
3. Buka Settings → API Keys dan salin Publishable key.

[Cara menemukan kunci Supabase](https://supabase.com/docs/guides/getting-started/api-keys)

[![Catat URL dan kunci publik proyek](docs/assets/praktikum-airi/22.jpg)](docs/assets/praktikum-airi/22.jpg)

Arsip Supabase API Keys. Baris Publishable key menunjukkan kunci yang boleh dipakai aplikasi web.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/22.gif)

**Lanjut ketika** Anda mempunyai satu URL HTTPS Supabase dan satu nilai berawalan sb_publishable_.

Connect juga dapat menampilkan publishable key sesuai framework yang dipilih. Simpan URL dan nama kunci secara berpasangan agar tidak mengambil milik proyek lain. Nilai ini diisikan ke Vercel pada langkah berikut. Secret key baru disalin langsung ke Vercel ketika kolom rahasianya siap.

<a id="halaman-23"></a>

## 23. Impor fork Anda ke Vercel

**Vercel dan Qwen** · Pengelola proyek kelompok

1. Klik «Impor proyek ke Vercel». Jika diminta masuk, pilih Continue with GitHub dan izinkan Vercel membaca fork kelompok.
2. Jika sudah melihat Import Git Repository, lanjut ke daftar repo. Jika masih di dashboard, klik Add New lalu Project.
3. Di Import Git Repository, temukan fork milik Anda.
4. Klik Import pada baris fork tersebut.

[Impor proyek ke Vercel](https://vercel.com/new)

[![Impor fork Anda ke Vercel](docs/assets/praktikum-airi/23.jpg)](docs/assets/praktikum-airi/23.jpg)

Arsip form Import Git Repository di Vercel. Pilih fork yang Anda miliki.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/23.gif)

**Lanjut ketika** Form konfigurasi menampilkan repo dengan pemilik akun Anda.

Jika tidak melihat repo, gunakan pengaturan akses GitHub App Vercel pada layar ini, beri akses ke fork kelas Anda, lalu kembali dan muat ulang daftar. main pada fork sudah dimajukan ke SHA branch kelas. Nama project Vercel bebas unik, misalnya airi-kelompok-07. Tetap di form ini untuk mengisi semua pengaturan sebelum klik Deploy.

<a id="halaman-24"></a>

## 24. Gunakan folder paling atas pada repo

**Vercel dan Qwen** · Pengelola proyek kelompok

1. Pada form Vercel, isi Project Name milik kelompok.
2. Di Root Directory, pertahankan root repositori (./).
3. Periksa Framework Preset Vite dan biarkan override build kosong.

[![Gunakan folder paling atas pada repo](docs/assets/praktikum-airi/24.jpg)](docs/assets/praktikum-airi/24.jpg)

Formulir impor Vercel pada kelas ini. Root Directory menunjukkan ./ dan preset Vite berasal dari vercel.json.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/24.gif)

**Lanjut ketika** Konfigurasi berasal dari vercel.json pada root. Output-nya apps/stage-web/dist.

Root proyek berisi api/, vercel.json, pnpm-lock.yaml dan package.json. Memilih apps/stage-web sebagai root akan menghilangkan API dari lingkup deploy. package.json meminta Node 26.x. Bila form menampilkan Node.js Version, pilih 26.x. Pada proyek baru Fluid compute aktif secara default. Jika nanti ada galat ukuran Function, cek Settings → Functions → Fluid Compute dan cek variabel VERCEL_SUPPORT_LARGE_FUNCTIONS.

<a id="halaman-25"></a>

## 25. Masukkan dua nilai publik Supabase

**Vercel dan Qwen** · Pengelola proyek kelompok

1. Pada tab impor Vercel, buka Environment Variables. Isi kolom Key dan Value di sini. Berkas .env.local di Codespace hanya berlaku pada Codespace.
2. Tambahkan VITE_SUPABASE_URL dengan Project URL dari Supabase.
3. Tambahkan VITE_SUPABASE_PUBLISHABLE_KEY dengan publishable key yang tadi disalin.

[![Masukkan dua nilai publik Supabase](docs/assets/praktikum-airi/25.jpg)](docs/assets/praktikum-airi/25.jpg)

Arsip form variabel Vercel. Isi nama pada Key dan nilai pada Value.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/25.gif)

**Lanjut ketika** Dua nama variabel tercantum. Keduanya mengarah ke proyek Supabase kelompok.

Pilih Production jika formulir menampilkan pilihan Environment. Jika form hanya menyediakan daftar awal, variabel harus tersedia untuk Production. Vite menyertakan variabel VITE_ke berkas publik saat build. Format URL contoh https://REF-PROYEK.supabase.co (ganti seluruh nilai dengan URL dari Connect). Server dapat menggunakan variabel VITE_SUPABASE_URL dan VITE_SUPABASE_PUBLISHABLE_KEY sebagai fallback, sehingga Anda tidak harus mengetik dua salinan lagi.

<a id="halaman-26"></a>

## 26. Aktifkan build dan model CPU

**Vercel dan Qwen** · Pengelola proyek kelompok

1. Di Environment Variables yang sama, tambahkan tujuh pasangan pada blok yang tercantum pada langkah ini.
2. Untuk setiap pasangan, nama berada sebelum tanda sama dengan dan nilai sesudahnya.
3. Pastikan ketujuh variabel tersedia pada Production.

```
ENABLE_EXPERIMENTAL_COREPACK=1
ONNXRUNTIME_NODE_INSTALL_CUDA=skip
VERCEL_SUPPORT_LARGE_FUNCTIONS=1
VITE_CLASSROOM_MODE=1
VITE_CLASSROOM_LOCAL_AI=1
AIRI_CLASSROOM_CHAT_BACKEND=vercel-cpu
VITE_CLASSROOM_CHAT_BACKEND=vercel-cpu
```

[Dukungan Vercel untuk Function besar](https://vercel.com/changelog/vercel-functions-can-now-be-up-to-5-gb-in-package-size)

[![Aktifkan build dan model CPU](docs/assets/praktikum-airi/26.jpg)](docs/assets/praktikum-airi/26.jpg)

Arsip Vercel Environment Variables. Gambar mencontohkan satu nama variabel build dalam daftar.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/26.gif)

**Lanjut ketika** Kedua nama yang berakhir CHAT_BACKEND memiliki nilai vercel-cpu.

Tiga baris awal memilih Corepack, mencegah instalasi CUDA, dan mengizinkan paket Function besar pada Fluid compute. VITE_CLASSROOM_MODE membuka antarmuka kelas. VITE_CLASSROOM_LOCAL_AI mengaktifkan pemrosesan catatan di browser. Dua nilai backend memilih CPU Vercel pada server dan aplikasi web. Jika formulir menerima tempel format .env, seluruh blok dapat ditempel dalam sekali tindakan. Layanan Qwen menggunakan bobot publik tanpa token inferensi Hugging Face. Gunakan satu baris per variabel bila UI meminta input terpisah.

<a id="halaman-27"></a>

## 27. Simpan kunci server langsung di Vercel

**Vercel dan Qwen** · Pengelola proyek kelompok

1. Hentikan berbagi layar dan siapkan kolom Vercel bernama SUPABASE_SECRET_KEY.
2. Di Supabase → Settings → API Keys, salin satu Secret key proyek.
3. Kembali ke Vercel dan tempel nilainya pada kolom Value.
4. Pada Type, pilih Secret untuk Production. Jika layar memakai sakelar Sensitive, aktifkan sakelar itu. Simpan.

[![Simpan kunci server langsung di Vercel](docs/assets/praktikum-airi/27.jpg)](docs/assets/praktikum-airi/27.jpg)

Pada tampilan ini, Type berisi pilihan Secret dan Config. Pilih Secret. Nilai kunci disembunyikan.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/27.gif)

**Lanjut ketika** Nama SUPABASE_SECRET_KEY muncul tanpa awalan VITE_. Nilainya tetap tersembunyi.

Gunakan bagian Secret keys. Jika belum ada kunci, gunakan Create new secret key untuk server kelompok, beri nama yang mudah dikenali, dan salin langsung. Awalan nilainya sb_secret_. Simpan di pengelola rahasia; jangan tempel di chat, GitHub, atau tangkapan layar. Server menggunakan kunci ini untuk kuota, metrik dan antrean pengajuan. Catatan pengguna diakses menggunakan sesi masing-masing. Pada Vercel yang hanya diakses pada origin sendiri, variabel origin Static Space baru dibutuhkan ketika menghubungkan Space. METRICS_TOKEN diisi saat praktik monitoring.

<a id="halaman-28"></a>

## 28. Deploy dan periksa unduhan Qwen

**Vercel dan Qwen** · Pengelola proyek kelompok

1. Sesudah semua nilai diisi, klik Deploy.
2. Buka deployment yang sedang dibangun, lalu tampilkan Build Logs.
3. Cari model_quantized.onnx dan periksa baris Verified.

[Manifest Qwen CPU](https://github.com/SeedFlora/airi-cloud-services/blob/panduan-praktikum-binus/scripts/airi-cpu-model-manifest.mjs)

[![Deploy dan periksa unduhan Qwen](docs/assets/praktikum-airi/28.jpg)](docs/assets/praktikum-airi/28.jpg)

Petikan Build Logs Vercel yang diarsipkan, termasuk pemeriksaan bobot ONNX 632.089.274 byte.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/28.gif)

**Lanjut ketika** Log menunjukkan bobot Qwen terverifikasi, lalu deployment berubah menjadi Ready.

Build menjalankan scripts/stage-airi-cpu-model.mjs setelah frontend berhasil. Baris sukses berbunyi Verified onnx/model_quantized.onnx (632089274 bytes). Bila build menggunakan cache, periksa pesan reuse dari tahap staging atau hasil build tanpa cache bila perlu diagnosis. File model berada di Function server. Saat chat pertama, server memuatnya ke memori CPU. Jika output mengatakan Skipping CPU model staging, periksa AIRI_CLASSROOM_CHAT_BACKEND pada Production, lalu redeploy sesudah memperbaiki nilai. Melihat Ready saja belum menguji chat.

<a id="halaman-29"></a>

## 29. Buka domain Production kelompok

**Vercel dan Qwen** · Pengelola proyek kelompok

1. Di daftar Deployments, pilih deployment dengan status Ready.
2. Cocokkan commit pada Source → main dengan SHA dari Codespace.
3. Klik domain Production di jendela biasa. Biarkan jendela privat tertutup sampai pengujian akun B.

[![Buka domain Production kelompok](docs/assets/praktikum-airi/29.jpg)](docs/assets/praktikum-airi/29.jpg)

Arsip dashboard demo pengajar. Domain dan SHA pada deployment kelompok Anda akan berbeda.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/29.gif)

**Lanjut ketika** Alamat yang dibuka adalah domain kelompok Anda dan halaman menampilkan Masuk ke kelas.

Catat URL domain Production yang stabil, bukan URL sementara deployment. Jika halaman awal AIRI tidak menunjukkan login kelas, periksa VITE_CLASSROOM_MODE, URL Supabase, dan publishable key pada environment Production. Simpan perbaikan, redeploy, lalu periksa kembali domain. Akses ke halaman belum membuktikan login pengguna.

<a id="halaman-30"></a>

## 30. Masuk ke AIRI sebagai akun A

**Uji akun, chat dan catatan** · Peserta dengan akun A atau B

1. Di jendela browser biasa, buka domain Production kelompok. Klik kolom Email dan ketik email akun A.
2. Isi Kata sandi A dan klik Masuk.
3. Temukan tombol Catatan saya dan Keluar pada halaman AIRI.

[![Masuk ke AIRI sebagai akun A](docs/assets/praktikum-airi/30.jpg)](docs/assets/praktikum-airi/30.jpg)

Arsip AIRI. Form Masuk menerima email dan kata sandi akun kelas.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/30.gif)

**Lanjut ketika** Kedua tombol tampil setelah formulir Masuk ke kelas tertutup.

Gunakan akun yang sudah tersedia dalam Authentication → Users, sudah terkonfirmasi, dan sudah diberi akses. Jika ditolak, pengelola mengulang dua query pemeriksaan akses di Supabase. Berikan email dan sandi latihan secara pribadi. Jangan memakai identitas admin atau sandi database pada form ini.

<a id="halaman-31"></a>

## 31. Uji jawaban Qwen untuk chat umum

**Uji akun, chat dan catatan** · Peserta dengan akun A atau B

1. Di halaman AIRI, klik kotak pesan pada panel chat.
2. Ketik “Untuk mahasiswa yang baru belajar, apa itu komputasi awan? Jelaskan singkat.”
3. Tekan Enter dan tunggu sampai jawaban selesai.

[![Uji jawaban Qwen untuk chat umum](docs/assets/praktikum-airi/31.jpg)](docs/assets/praktikum-airi/31.jpg)

Uji browser pada demo pengajar. API Vercel mengirim jawaban Qwen ke percakapan.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/31.gif)

**Lanjut ketika** Jawaban menyebut sumber daya komputasi yang tersedia lewat internet, misalnya server atau penyimpanan.

Gunakan pertanyaan umum ini sebagai uji pertama. Pada permintaan awal Function memuat Qwen2.5-0.5B ke RAM server, sehingga hasil pertama dapat lebih lambat. Untuk memeriksa jalurnya, buka Developer Tools → Network, cari completions lalu periksa status POST 200 setelah mengirim pesan. Jangan mengambil gambar header Authorization. Uji historis Vercel mencatat satu panggilan server dan nol unduhan bobot Qwen di browser untuk setiap pertanyaan. Jika 429, tunggu sebelum mengulang. Jika 503, pengelola memeriksa Runtime Logs serta variabel backend/secret.

<a id="halaman-32"></a>

## 32. Tanya lokasi kampus tanpa mengetik /binus

**Uji akun, chat dan catatan** · Peserta A

1. Masih di AIRI, ketik “kampus binus lokasi dimana” di kotak chat, lalu tekan Enter.
2. Cari keterangan Kampus Paskal, Bandung dan nomor halaman pada jawaban. Buka PDF kelas halaman 1 untuk mencocokkan alamat.
3. Untuk pertanyaan lain, sebutkan kampus dan topiknya. Jika bahan kelas belum memuat jawabannya, periksa tautan resmi yang diberikan.

[Buka PDF BINUS](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/data/binus/materi-pengetahuan-binus-untuk-airi.pdf)

[![Tanya lokasi kampus tanpa mengetik /binus](docs/assets/praktikum-airi/32.jpg)](docs/assets/praktikum-airi/32.jpg)

Hasil uji browser untuk pertanyaan lokasi tanpa awalan /binus. Materi kampus memiliki rujukan sendiri.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/32.gif)

**Lanjut ketika** Jawaban mengacu pada materi BINUS halaman 1. Anda bisa mencocokkan nama kampus dan alamat dengan PDF.

Rilis demo mengenali topik dan variasi frasa dari materi kampus. Sistem tidak membaca ulang seluruh PDF pada setiap pertanyaan, sehingga parafrasa baru bisa meleset. Indeks pgvector catatan pribadi melayani data pemilik akun. Eksperimen indeks semantik materi BINUS memiliki tabel dan konfigurasi terpisah. Latihan Colab membentuk adapter lain dan tidak otomatis mengubah jawaban aplikasi.

<a id="halaman-33"></a>

## 33. Simpan catatan pribadi A

**Uji akun, chat dan catatan** · Peserta dengan akun A atau B

1. Klik Catatan saya pada halaman AIRI.
2. Isi Judul dengan “Panduan Praktikum Cloud Services”.
3. Isi Isi catatan dengan “Kode akses simulasi praktikum adalah CLOUD-863.”
4. Klik Simpan catatan dan tunggu sampai judul muncul di Tersimpan.

[![Simpan catatan pribadi A](docs/assets/praktikum-airi/33.jpg)](docs/assets/praktikum-airi/33.jpg)

Arsip dialog AIRI. Form berisi Judul, Isi catatan, Simpan catatan, dan daftar Tersimpan.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/33.gif)

**Lanjut ketika** Bagian Tersimpan menampilkan Panduan Praktikum Cloud Services. Klik judulnya untuk membaca isi.

Pakai kode sintetis ini pada proyek latihan. Saat penyimpanan pertama, Granite dapat mengunduh model embedding publik ke browser. Browser mengubah teks menjadi vektor 384 angka dan menyimpannya bersama isi dan identitas pemilik di Supabase. Tunggu selesai sebelum menutup dialog. Jika gagal, periksa akses internet ke Hugging Face dan konfigurasi Supabase. Kode contoh konsisten pada catatan A dan pertanyaan berikut. Embedding adalah daftar angka yang mewakili isi catatan. Browser memakai model Granite untuk membuat 384 angka. Ekstensi pgvector di PostgreSQL membandingkan daftar angka tersebut saat peserta mencari catatan yang mirip.

<a id="halaman-34"></a>

## 34. Bandingkan jawaban dengan kutipan A

**Uji akun, chat dan catatan** · Peserta dengan akun A atau B

1. Klik Tutup untuk kembali ke chat A.
2. Kirim “Menurut catatan saya, apa kode akses simulasi praktikum Cloud Services?”
3. Klik Cuplikan catatan rujukan di atas halaman.
4. Bandingkan jawaban dengan catatan Panduan Praktikum Cloud Services.

[![Bandingkan jawaban dengan kutipan A](docs/assets/praktikum-airi/34.jpg)](docs/assets/praktikum-airi/34.jpg)

Arsip uji catatan pemilik. Panel cuplikan dan jawaban menunjukkan sumber yang dipakai.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/34.gif)

**Lanjut ketika** Jawaban memuat CLOUD-863 dan cuplikan memuat catatan yang menyebut kode itu.

Granite membuat vektor pertanyaan. Fungsi match_cloud_documents mencari catatan terdekat berdasarkan jarak kosinus. Pertanyaan menyebut “menurut catatan saya” sehingga aplikasi meminta sumber pribadi. Untuk bentuk pertanyaan kode yang cocok, aplikasi mengambil kode terverifikasi langsung dari cuplikan; uji ini memeriksa pencarian catatan. Chat umum pada slide sebelumnya menguji Qwen. Nama atau kode pada bukti arsip bisa berbeda dari latihan.

<a id="halaman-35"></a>

## 35. Ulangi pencarian sebagai akun B

**Uji akun, chat dan catatan** · Peserta dengan akun A atau B

1. Biarkan A di jendela biasa. Tekan Ctrl+Shift+N untuk satu jendela privat, lalu buka domain kelompok di sana.
2. Masuk dengan akun B, lalu klik Catatan saya.
3. Periksa bahwa judul Panduan Praktikum Cloud Services milik A tidak ada, lalu klik Tutup.
4. Kirim pertanyaan yang sama seperti A tanpa menyalin kode ke chat.

[![Ulangi pencarian sebagai akun B](docs/assets/praktikum-airi/35.jpg)](docs/assets/praktikum-airi/35.jpg)

Arsip sesi uji B dengan daftar catatan kosong. Catatan A diperiksa pada sesi yang terpisah.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/35.gif)

**Lanjut ketika** B tidak memperoleh kode CLOUD-863 atau cuplikan catatan latihan milik A.

Gunakan profil terpisah bila sesi pertama juga jendela privat; beberapa jendela privat pada browser yang sama dapat berbagi penyimpanan. Sebagai alternatif urut, klik Keluar pada A lalu Masuk sebagai B. Jika B mempunyai catatan sendiri, daftar boleh berisi milik B. Jika muncul catatan A, periksa akun, domain dan kebijakan RLS sebelum melanjutkan. Simpan bukti A dan B dengan menutupi alamat email.

<a id="halaman-36"></a>

## 36. Baca hasil uji akses dari database

**Uji akun, chat dan catatan** · Bacaan opsional

1. Pada uji database, profil A dan B memperoleh identitas yang berbeda.
2. Postgres memeriksa pemilik baris saat menampilkan daftar dan saat membandingkan vektor.
3. Uji cloud_rls memeriksa akses baca, tambah, ubah, hapus, dan pencarian antaridentitas.

[Baca 29 pemeriksaan RLS dan pencarian](https://github.com/SeedFlora/airi-cloud-services/blob/panduan-praktikum-binus/supabase/tests/airi_cloud_rls_test.sql)

[![Baca hasil uji akses dari database](docs/assets/praktikum-airi/36.jpg)](docs/assets/praktikum-airi/36.jpg)

Keluaran uji ulang kode SQL asli pada PostgreSQL PGlite lokal dengan pgvector dan identitas Auth sintetis.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/36.gif)

**Lanjut ketika** Anda bisa menjelaskan mengapa B tidak melihat catatan A. Bukti kelompok adalah hasil dua sesi browser pada langkah sebelumnya.

Uji dua browser adalah bukti yang dikumpulkan setiap kelompok. Gambar ini memberi bukti tambahan dari database pada lingkungan lokal, terpisah dari deployment kelompok. Dalam airi_cloud_rls_test.sql, A dan B menulis catatan berbeda; RPC juga diuji dengan vektor yang lebih mirip catatan pengguna lain. RLS tetap memfilter catatan tersebut. Audit aplikasi dua sesi yang diarsipkan juga memperlihatkan vektor yang sama memberi hasil catatan A hanya untuk A. Audit menjalankan 29 pemeriksaan cloud_rls dan total 68 pemeriksaan lokal. Anda tidak perlu menjalankan ulang paket pengujian untuk lanjut.

<a id="halaman-37"></a>

## 37. Ajukan akses jika belum punya akun kelas

**Akses peserta kelas** · Peserta baru

1. Buka alamat AIRI yang diberikan pengelola Anda.
2. Pada halaman Masuk ke kelas, pilih Daftar akun.
3. Isi Email dengan alamat yang diperiksa pengelola.
4. Klik Ajukan akun.

[![Ajukan akses jika belum punya akun kelas](docs/assets/praktikum-airi/37.jpg)](docs/assets/praktikum-airi/37.jpg)

Arsip AIRI. Form pengajuan meminta email peserta dan menyediakan tombol Ajukan akun.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/37.gif)

**Lanjut ketika** Ada pesan Pengajuan diterima. Tunggu kabar pengelola melalui kanal pribadi.

Bagian ini berlaku untuk penambahan peserta sesudah pengelola selesai menguji A dan B. Untuk bergabung ke demo pengajar, pengelola demo yang memeriksa pengajuan; pengelola kelompok hanya mengelola proyeknya sendiri. Pengajuan mencatat alamat email di antrean; pengiriman detail login dilakukan pengelola setelah verifikasi. Peserta yang sudah memiliki akun terkonfirmasi dan keanggotaan langsung memilih Masuk.

<a id="halaman-38"></a>

## 38. Periksa pengajuan dan beri akses peserta

**Akses peserta kelas** · Pengelola proyek kelompok

1. Di Supabase kelompok, buka SQL Editor lalu New query. Dari panduan langkah ini, jalankan hanya SELECT untuk melihat antrean.
2. Cocokkan email dengan daftar peserta. Buat pengguna bila belum ada. Untuk setiap peserta yang disetujui, jalankan kueri Beri A dan B akses ke kelas.
3. Sesudah status konfirmasi dan anggota sama-sama true, beri kabar pribadi. Ganti email pada UPDATE, jalankan UPDATE, lalu ulangi SELECT.

```
-- 1. Lihat antrean peserta.
select email, requested_at
from airi_private.classroom_registration_requests
where reviewed_at is null
order by requested_at;
```

```
-- 2. Jalankan hanya setelah satu peserta disetujui dan diberi akses.
update airi_private.classroom_registration_requests
set reviewed_at = now()
where email = 'peserta@example.com' and reviewed_at is null;
```

[SQL pengelolaan pengajuan](https://github.com/SeedFlora/airi-cloud-services/blob/panduan-praktikum-binus/supabase/README.md#pengajuan-akun-kelas)

[![Periksa pengajuan dan beri akses peserta](docs/assets/praktikum-airi/38.jpg)](docs/assets/praktikum-airi/38.jpg)

Panduan sumber kelas menampilkan query untuk membaca antrean pengajuan akun.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/38.gif)

**Lanjut ketika** Email yang selesai ditinjau hilang dari antrean pending. Peserta dapat menguji Masuk di AIRI.

Jalankan di SQL Editor proyek yang melayani domain tersebut. Untuk akun Auth yang sudah ada, gunakan kata sandi milik peserta; pengelola cukup mengonfirmasi status dan keanggotaan. Untuk akun baru, siapkan detail masuk lewat kanal pribadi.

Jika antrean kosong, belum ada pengajuan yang menunggu di proyek ini.

<a id="halaman-39"></a>

## 39. Buat Space milik kelompok

**Hugging Face Spaces** · Pengelola kelompok

1. Sesudah chat Vercel berhasil, buka «Buat Space». Masuk lewat Log In. Pengguna baru memilih Sign Up lalu memverifikasi email.
2. Kembali ke «Buat Space». Pilih akun pengelola pada Owner dan ketik nama unik, misalnya airi-kelas-awan.
3. Pada Space SDK pilih Static, lalu templat Blank.
4. Pilih Public dan klik Create Space.

[Buat Space](https://huggingface.co/new-space) · [Panduan Static](https://huggingface.co/docs/hub/spaces-sdks-static)

[![Buat Space milik kelompok](docs/assets/praktikum-airi/39.jpg)](docs/assets/praktikum-airi/39.jpg)

Arsip formulir Hugging Face dengan pilihan Static dan Blank.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/39.gif)

**Lanjut ketika** Halaman Space menampilkan pemilik, nama, serta tab App dan Files.

Space menayangkan halaman Vue. Vercel kelompok tetap menjalankan model CPU dan Supabase yang sudah disiapkan tetap memeriksa akun. Static dapat dipakai gratis. Pemilik akun bertanggung jawab atas file yang dipublikasikan. Gunakan tab browser baru agar tab Vercel tetap terbuka.

<a id="halaman-40"></a>

## 40. Salin alamat aplikasi Space

**Hugging Face Spaces** · Pengelola kelompok

1. Di halaman Space kelompok, buka menu ⋮ (More actions) di samping tab Files.
2. Pilih Embed this Space.
3. Pada Direct URL, klik Copy. Simpan alamat HTTPS di catatan kelompok.
4. Catat juga tulisan pemilik/nama-space di bagian atas halaman.

[![Salin alamat aplikasi Space](docs/assets/praktikum-airi/40.jpg)](docs/assets/praktikum-airi/40.jpg)

Tangkapan halaman publik contoh. Direct URL milik kelompok berbeda.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/40.gif)

**Lanjut ketika** Anda memiliki alamat aplikasi dan satu ID berbentuk pemilik/nama-space.

Origin adalah bagian alamat hingga nama host. Hapus / di akhir jika ada. Halaman huggingface.co/spaces/... dipakai untuk mengelola file. Direct URL menunjukkan alamat tempat browser membuka AIRI. Contoh foto menunjukkan Space pengajar.

<a id="halaman-41"></a>

## 41. Izinkan Space memanggil Vercel

**Hugging Face Spaces** · Pengelola kelompok

1. Buka proyek AIRI kelompok di Vercel. Pilih Settings → Environment Variables.
2. Cari CLASSROOM_SPACE_ORIGIN pada Production. Jika belum ada atau berbeda, isi dengan Direct URL Space kelompok lalu simpan.
3. Jika nilai berubah, buka Deployments → menu ⋯ pada deployment Production → Redeploy.
4. Tunggu Ready pada deployment yang memakai nilai baru.

[Environment Variables Vercel](https://vercel.com/docs/environment-variables/managing-environment-variables)

[![Izinkan Space memanggil Vercel](docs/assets/praktikum-airi/41.jpg)](docs/assets/praktikum-airi/41.jpg)

Arsip Vercel menampilkan nama variabel origin, dengan nilai tersembunyi.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/41.gif)

**Lanjut ketika** Konfigurasi Production mengizinkan origin Space kelompok. Jika nilai sebelumnya sudah aktif, lanjut langsung.

CLASSROOM_SPACE_ORIGIN dibaca oleh API untuk mengizinkan permintaan lintas situs (CORS). Dua nama dengan awalan VITE pada contoh gambar digunakan saat membangun frontend. Untuk langkah ini perbarui baris tanpa VITE. Jika backend dibatasi Vercel Authentication sampai meminta login Vercel, pakai domain Production yang sudah diuji peserta.

<a id="halaman-42"></a>

## 42. Isi empat variabel build di GitHub

**Hugging Face Spaces** · Pengelola kelompok

1. Di fork kelompok buka Settings → Secrets and variables → Actions → Variables.
2. Pilih New repository variable. Masukkan sepasang Name dan Value, lalu klik Add variable.
3. Ulangi untuk empat nama di bawah memakai nilai kelompok.

```
VITE_SUPABASE_URL = Project URL Supabase
VITE_SUPABASE_PUBLISHABLE_KEY = sb_publishable_…
VITE_CLASSROOM_API_ORIGIN = origin Vercel Production
VITE_CLASSROOM_SPACE_ORIGIN = Direct URL Space
```

[![Isi empat variabel build di GitHub](docs/assets/praktikum-airi/42.jpg)](docs/assets/praktikum-airi/42.jpg)

Arsip GitHub menampilkan Repository variables. Bagian kanan dipotong agar nilai tidak tampil.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/42.gif)

**Lanjut ketika** Keempat nama tampil di Repository variables.

Dua nilai Supabase sama dengan milik frontend Vercel. Ambil Project URL dan Publishable key dari proyek Supabase yang sama. Untuk origin API gunakan alamat utama Production Vercel yang sudah lulus uji chat. Setiap origin berawalan https:// dan berakhir di nama host. Jangan tambahkan /api. Keempat variabel ini memang dapat dibaca browser. Kunci server Supabase tetap di Vercel.

<a id="halaman-43"></a>

## 43. Beri izin unggah untuk satu Space

**Hugging Face Spaces** · Pengelola kelompok

1. Di Hugging Face buka «Access Tokens» → Create new token.
2. Pilih Fine-grained dan beri nama, misalnya airi-space-kelas.
3. Pada Repositories permissions, pilih Space kelompok dan centang izin tulis untuk repo tersebut.
4. Jeda berbagi layar. Klik Create token dan salin nilainya.

[Access Tokens](https://huggingface.co/settings/tokens) · [Izin token](https://huggingface.co/docs/hub/security-tokens)

[![Beri izin unggah untuk satu Space](docs/assets/praktikum-airi/43.jpg)](docs/assets/praktikum-airi/43.jpg)

Dokumentasi Hugging Face. Atas, nama token. Bawah, cakupan Fine-grained untuk sumber tertentu.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/43.gif)

**Lanjut ketika** Token bisa menulis ke Space kelompok. Lanjutkan ke tab GitHub untuk menyimpannya.

Cari izin bertuliskan Write access to contents/settings of selected repos. Hindari izin tulis untuk seluruh akun. Nilai token hanya diperlukan pengelola ketika memindahkannya ke GitHub. Tahap ini memakai token unggah Space, berbeda dari token scraper Grafana.

<a id="halaman-44"></a>

## 44. Simpan token di Secrets GitHub

**Hugging Face Spaces** · Pengelola kelompok

1. Pada fork kelompok buka Settings → Secrets and variables → Actions → Secrets.
2. Klik New repository secret.
3. Isi Name dengan HF_SPACE_WRITE_TOKEN. Tempel token Hugging Face ke kolom Secret.
4. Klik Add secret, lalu tutup tampilan token.

```
HF_SPACE_WRITE_TOKEN
```

[Secrets pada GitHub Actions](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets)

[![Simpan token di Secrets GitHub](docs/assets/praktikum-airi/44.jpg)](docs/assets/praktikum-airi/44.jpg)

Dokumentasi GitHub menandai tab Secrets pada repositori.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/44.gif)

**Lanjut ketika** Daftar Actions secrets menampilkan nama HF_SPACE_WRITE_TOKEN dan menyembunyikan nilainya.

Token ini hanya diteruskan ke langkah yang mengunggah file ke Space. Jika token terlanjur terlihat orang lain, cabut token tersebut di Hugging Face lalu perbarui secret. Tidak ada nilai token dalam slide atau kode.

<a id="halaman-45"></a>

## 45. Jalankan build untuk Space kelompok

**Hugging Face Spaces** · Pengelola kelompok

1. Di fork buka Actions. Jika muncul permintaan mengaktifkan workflows, klik untuk mengaktifkannya.
2. Di kiri pilih Build AIRI for Hugging Face Spaces. Klik Run workflow.
3. Pilih cabang panduan-praktikum-binus. Isi Publish to an existing public Static Space dengan pemilik/nama-space milik kelompok.
4. Klik Run workflow di dalam formulir.

[Menjalankan workflow](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow)

[![Jalankan build untuk Space kelompok](docs/assets/praktikum-airi/45.jpg)](docs/assets/praktikum-airi/45.jpg)

Arsip menu Run workflow sebelum kolom tujuan ditambahkan. Gunakan cabang panduan-praktikum-binus.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/45.gif)

**Lanjut ketika** Run baru muncul untuk cabang praktikum dan ID Space kelompok.

Fork harus memuat cabang praktikum dan definisi workflow pada cabang default. Bila pilihan tujuan tidak muncul, pilih cabang praktikum dengan workflow terbaru dan pastikan fork sudah memiliki perubahannya. Isian kosong hanya menghasilkan artifact. Build memeriksa SDK dan origin tujuan sebelum mengunggah paket. Ekspor model dan pelatihan tidak menjadi bagian build Static.

<a id="halaman-46"></a>

## 46. Periksa hasil publikasi

**Hugging Face Spaces** · Pengelola kelompok

1. Buka run yang baru. Klik job build dan tunggu tanda centang hijau pada Publish built files to the Static Space.
2. Pindah ke tab Files pada Space kelompok. Segarkan halaman.
3. Periksa README.md, index.html dan folder assets pada direktori teratas.

[![Periksa hasil publikasi](docs/assets/praktikum-airi/46.jpg)](docs/assets/praktikum-airi/46.jpg)

Arsip Files Space pengajar. Contoh menunjukkan assets, README.md, dan index.html.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/46.gif)

**Lanjut ketika** Ada commit unggahan di Space kelompok. Tab App menampilkan AIRI sesudah file siap.

Artifact airi-hf-static juga tersimpan satu hari di GitHub. Kehadiran artifact saja hanya membuktikan proses build. Langkah publikasi pada run sendiri serta commit di Space memastikan bahwa unggahan benar-benar terjadi. Jika tahap publikasi gagal, cek ID Space, izin token, dan empat variabel sebelum menjalankan workflow lagi.

<a id="halaman-47"></a>

## 47. Uji chat dari alamat Space

**Hugging Face Spaces** · Pengelola kelompok

1. Buka Direct URL Space kelompok. Masuk memakai akun peserta yang sudah mendapat akses kelas.
2. Di tab Space, tekan Ctrl+Shift+I. Pada panel yang terbuka pilih Network, lalu Fetch/XHR. Biarkan panel itu terbuka.
3. Di kotak chat AIRI, kirim “Apa perbedaan IaaS dan PaaS?”. Sesudah ada jawaban, klik completions di panel Network.
4. Pada Headers, periksa Request URL menuju Vercel kelompok serta status 200. Biarkan nilai Authorization tertutup.

```
POST /api/hf/v1/chat/completions
X-AIRI-Chat-Backend: vercel-cpu
```

[![Uji chat dari alamat Space](docs/assets/praktikum-airi/47.jpg)](docs/assets/praktikum-airi/47.jpg)

Arsip jawaban dari frontend Space pada uji CPU. Periksa header di browser kelompok.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/47.gif)

**Lanjut ketika** HTTP 200 dan header vercel-cpu menyertai jawaban pada Space.

Sesi login disimpan per origin. Jika browser melaporkan CORS, periksa kembali Direct URL dan CLASSROOM_SPACE_ORIGIN pada Production. Ulangi build Space jika VITE_CLASSROOM_API_ORIGIN atau VITE_CLASSROOM_SPACE_ORIGIN berubah. Saat menyimpan bukti, pilih hanya Response Headers atau crop sampai nama backend. Request Headers berisi JWT pengguna.

<a id="halaman-48"></a>

## 48. Buka akun Grafana Cloud kelompok

**Pemantauan Grafana** · Pengelola kelompok

1. Sesudah chat Vercel berhasil, buka «Daftar Grafana Cloud». Pemilik akun yang sudah ada memilih Log in.
2. Untuk akun baru, ikuti pendaftaran, verifikasi email jika diminta, lalu kembali ke portal.
3. Pada portal, pilih stack kelompok dan klik Launch.

[Daftar Grafana Cloud](https://grafana.com/auth/sign-up) · [Paket Grafana](https://grafana.com/pricing/)

[![Buka akun Grafana Cloud kelompok](docs/assets/praktikum-airi/48.jpg)](docs/assets/praktikum-airi/48.jpg)

Arsip portal pengajar bertuliskan Free trial. Tombol Launch membuka stack.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/48.gif)

**Lanjut ketika** Sidebar stack menampilkan Connections, Explore, dan Dashboards.

Stack adalah ruang Grafana kelompok, berisi sumber data dan dashboard. Paket Free saat diperiksa berbiaya $0 tanpa kartu kredit, hingga 10.000 seri metrik aktif per bulan, dengan retensi 14 hari. Label Free trial pada arsip menunjukkan masa percobaan akun pengajar. Periksa Subscription pada portal akun sendiri. Satu stack dan satu scrape job cukup untuk modul ini.

<a id="halaman-49"></a>

## 49. Apa yang terjadi setelah trial Grafana?

**Pemantauan Grafana** · Pengelola kelompok

1. Di portal Grafana Cloud, buka Subscription untuk membaca status akun kelompok. Free trial berarti akun sedang memperoleh fitur percobaan.
2. Jika akun tetap pada percobaan standar tanpa memilih paket berbayar, Grafana otomatis memindahkannya ke Free saat trial berakhir.
3. Paket Free menyimpan riwayat metrik selama 14 hari. Dashboard tersimpan dan bisa menerima sampel baru selama layanan aktif dalam batas Free.

[Paket Free Grafana](https://grafana.com/pricing/) · [Akhir masa trial](https://grafana.com/docs/grafana-cloud/platform/cost-management-and-billing/manage-invoices/understand-your-invoice/)

[![Apa yang terjadi setelah trial Grafana?](docs/assets/praktikum-airi/49.jpg)](docs/assets/praktikum-airi/49.jpg)

Halaman harga Grafana Cloud menampilkan Free, biaya $0, dan retensi data 14 hari.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/49.gif)

**Lanjut ketika** Anda dapat membedakan tanggal berakhirnya trial, lamanya riwayat metrik, dan keberadaan dashboard yang sudah disimpan.

Free memberi batas penggunaan. Jika Anda sudah memilih paket berbayar, lihat ketentuan paket pada Subscription untuk akun itu.

<a id="halaman-50"></a>

## 50. Siapkan token khusus metrik

**Pemantauan Grafana** · Pengelola kelompok

1. Siapkan METRICS_TOKEN milik kelompok. Jika sudah disimpan pengelola ketika menyiapkan Vercel, gunakan nilai yang sama.
2. Jika perlu membuatnya, jeda berbagi layar lalu buka panel Terminal di Codespaces.
3. Jalankan perintah di bawah sekali, lalu simpan 64 karakter hasilnya secara privat.

```
openssl rand -hex 32
```

[![Siapkan token khusus metrik](docs/assets/praktikum-airi/50.jpg)](docs/assets/praktikum-airi/50.jpg)

Transkrip Bash lokal. OpenSSL menghasilkan 64 karakter heksadesimal, disensor sebelum transkrip disimpan.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/50.gif)

**Lanjut ketika** Pengelola memiliki satu nilai untuk dipasang di Vercel dan di kolom Bearer Grafana.

Token scraper berfungsi seperti kata sandi untuk membaca angka pemantauan. Bash Codespaces sudah menyediakan openssl. Jangan menempel nilai ke chat, file repo, URL, atau bukti laporan. Bila nilai lama hilang, buat token baru lalu perbarui kedua layanan.

<a id="halaman-51"></a>

## 51. Aktifkan token pada API Vercel

**Pemantauan Grafana** · Pengelola kelompok

1. Di proyek Vercel buka Settings → Environment Variables.
2. Jika belum aktif, tambahkan METRICS_TOKEN untuk Production sebagai nilai sensitif dan klik Save.
3. Jika baru menambah atau mengubah nilai, lakukan Deployments → ⋯ → Redeploy.
4. Setelah Ready, buka domain Vercel kelompok dengan akhiran /api/metrics di tab privat.

```
/api/metrics
```

[![Aktifkan token pada API Vercel](docs/assets/praktikum-airi/51.jpg)](docs/assets/praktikum-airi/51.jpg)

Arsip uji endpoint pengajar. Respons tanpa token 401 dan dengan token 200.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/51.gif)

**Lanjut ketika** API menolak permintaan tanpa token dengan HTTP 401. Grafana akan menguji token yang benar pada langkah berikut.

Buka DevTools → Network bila perlu melihat status HTTP. Pesan 503 ‘Token metrik belum dikonfigurasi’ menunjukkan environment belum aktif pada deployment yang diakses. Jika token sudah aktif dan tersimpan di pengelola, lewati penyimpanan dan redeploy. Jangan unggah tangkapan yang berisi Authorization.

<a id="halaman-52"></a>

## 52. Temukan koneksi Metrics Endpoint

**Pemantauan Grafana** · Pengelola kelompok

1. Di stack kelompok klik Connections → Add new connection.
2. Ketik Metrics Endpoint pada pencarian integrasi lalu buka hasilnya.
3. Buka Configuration details. Pada Your scrape jobs klik Add new scrape job.

[Panduan Metrics Endpoint](https://grafana.com/docs/grafana-cloud/observe-and-act/monitor-infrastructure/integrations/integration-reference/integration-metrics-endpoint/)

[![Temukan koneksi Metrics Endpoint](docs/assets/praktikum-airi/52.jpg)](docs/assets/praktikum-airi/52.jpg)

Arsip pencarian integrasi Metrics Endpoint di Grafana Cloud.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/52.gif)

**Lanjut ketika** Form menampilkan Scrape job name, Scrape Job URL, Scrape Interval, serta pilihan autentikasi.

Grafana Cloud sendiri mengambil angka dari endpoint publik melalui HTTPS setiap menit dan menyimpannya di Hosted Prometheus. Aplikasi dapat digunakan di Vercel tanpa menjalankan Space. Bila job airi sudah ada untuk deployment yang sama, buka job tersebut untuk memeriksa konfigurasinya.

<a id="halaman-53"></a>

## 53. Isi formulir pengambilan metrik

**Pemantauan Grafana** · Pengelola kelompok

1. Pada Scrape job name, isi airi.
2. Pada Scrape Job URL, tempel origin Vercel kelompok dan tambahkan /api/metrics.
3. Pilih Every minute untuk Scrape Interval.
4. Pilih Bearer. Tempel nilai METRICS_TOKEN saja ke Bearer Token.

```
https://DOMAIN-VERCEL-KELOMPOK/api/metrics
```

[![Isi formulir pengambilan metrik](docs/assets/praktikum-airi/53.jpg)](docs/assets/praktikum-airi/53.jpg)

Form arsip menampilkan endpoint, interval, dan Bearer. Nilai token telah disensor permanen.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/53.gif)

**Lanjut ketika** Target berakhiran /api/metrics dan intervalnya satu menit.

Alamat pada gambar milik pengajar. Ganti domain dengan Production kelompok. Isi token tanpa awalan “Bearer ”. Setelah tersimpan, label scrape_job="airi" akan membedakan sampel ini dari sumber lain. Gunakan satu job bernama airi di stack kelompok.

<a id="halaman-54"></a>

## 54. Uji koneksi dan simpan job

**Pemantauan Grafana** · Pengelola kelompok

1. Klik Test Connection. Tunggu pesan hijau Successfully scraped metrics from URL.
2. Klik Save Scrape Job.
3. Kembali ke Configuration details → Your scrape jobs untuk melihat job airi.

[![Uji koneksi dan simpan job](docs/assets/praktikum-airi/54.jpg)](docs/assets/praktikum-airi/54.jpg)

Arsip daftar job setelah disimpan. Satu job mengambil /api/metrics setiap menit.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/54.gif)

**Lanjut ketika** Job airi tercatat dan menampilkan interval satu menit.

Respons 401 pada Test Connection menunjukkan token salah atau hilang. Cocokkan dengan nilai aktif di Vercel dan uji lagi. Jika URL membalas halaman HTML, periksa domain Production dan akhiran /api/metrics. Apabila Vercel mengembalikan 503, cek konfigurasi token, koneksi Supabase dan migrasi metrik.

<a id="halaman-55"></a>

## 55. Pastikan sampel tiba berulang

**Pemantauan Grafana** · Pengelola kelompok

1. Tunggu sekitar tiga menit setelah menyimpan job. Buka Explore.
2. Pilih sumber Prometheus bawaan stack (nama biasanya berawalan grafanacloud-).
3. Pilih Code, tempel kueri di bawah lalu pilih Options → Type → Instant.
4. Klik Run query atau tombol panah putar. Baca angka di sebelah seri.

```
count_over_time(
  airi_requests_total{scrape_job="airi",outcome="success"}[3m]
)
```

[![Pastikan sampel tiba berulang](docs/assets/praktikum-airi/55.jpg)](docs/assets/praktikum-airi/55.jpg)

Arsip Explore menunjukkan label scrape_job="airi" dan hasil 3 sampel.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/55.gif)

**Lanjut ketika** Nilai minimal 2 berarti paling sedikit dua sampel untuk seri yang sama telah masuk dalam tiga menit.

Fungsi count_over_time menghitung sampel, sekalipun nilai counter chat masih nol. Jika kosong, pastikan Hosted Prometheus yang dipilih dan periksa kembali Test Connection. Gunakan label scrape_job, sebab nilai label job pada Cloud mempunyai prefiks integrasi.

<a id="halaman-56"></a>

## 56. Mulai dari dashboard kosong

**Pemantauan Grafana** · Pengelola kelompok

1. Klik Dashboards → New → New dashboard pada stack kelompok.
2. Pada bagian Panel di kanan, klik tombol +. Pada tampilan yang menyediakan + Add visualization, klik tombol tersebut.
3. Pilih Configure visualization.

[Membuat dashboard](https://grafana.com/docs/grafana/latest/visualizations/dashboards/build-dashboards/create-dashboard/)

[![Mulai dari dashboard kosong](docs/assets/praktikum-airi/56.jpg)](docs/assets/praktikum-airi/56.jpg)

Tangkapan antarmuka Grafana 13.3.2 lokal untuk posisi Panel pada dashboard kosong.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/56.gif)

**Lanjut ketika** Editor panel terbuka. Area kueri berada di bawah pratinjau.

Grafana Cloud dan antarmuka Grafana dapat menerima pembaruan pada waktu berbeda. Bila pemilih sumber data terbuka langsung, lanjutkan dengan memilih Hosted Prometheus. Semua langkah peserta tetap di stack Cloud milik kelompok.

<a id="halaman-57"></a>

## 57. Pilih sumber dan tempat menulis kueri

**Pemantauan Grafana** · Pengelola kelompok

1. Pada Data source pilih Hosted Prometheus yang tadi menghasilkan sampel.
2. Pada kueri A klik Code. Tulis kueri panel pertama pada langkah berikut.
3. Buka All visualizations, lalu pilih Time series untuk mengaktifkan opsi judul dan satuan.

[![Pilih sumber dan tempat menulis kueri](docs/assets/praktikum-airi/57.jpg)](docs/assets/praktikum-airi/57.jpg)

Latihan antarmuka Grafana 13.3.2 lokal. Pilih sumber Hosted Prometheus milik kelompok di stack Cloud.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/57.gif)

**Lanjut ketika** Anda dapat mengubah judul, menempel kueri, dan memilih unit untuk panel pertama.

Jika sumber lain terpilih, klik nama sumber pada Queries lalu pilih Hosted Prometheus kelompok. Untuk panel baru, gunakan tombol + pada Panel lalu Configure visualization. Tempel kueri panel, klik Run queries, dan atur unit di Standard options. Klik Back untuk kembali ke dashboard tanpa membuang perubahan.

<a id="halaman-58"></a>

## 58. Panel 1 · CPU proses pembaca metrik

**Pemantauan Grafana** · Pengelola kelompok

1. Di editor Time series, beri Title CPU proses metrik.
2. Di Code tempel kueri. Pada Type pilih Range dan jalankan kueri.
3. Pada Unit pilih Percent (0-100), lalu kembali ke dashboard.

```
100 * airi_metrics_process_cpu_cores{scrape_job="airi"}
```

[![Panel 1 · CPU proses pembaca metrik](docs/assets/praktikum-airi/58.jpg)](docs/assets/praktikum-airi/58.jpg)

Atas, kueri pada editor latihan. Bawah, arsip Grafana Cloud kelompok pengajar menunjukkan CPU 1,6%.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/58.gif)

**Lanjut ketika** Panel bernama CPU proses metrik menampilkan nilai dengan satuan %. Contoh 5% setara dengan 0,05 inti logis selama satu sampel.

Kueri mengalikan nilai cores dengan 100 tepat satu kali. Pilih Percent skala 0–100. CPU ini adalah CPU proses Node yang merespons /api/metrics selama pengambilan sampel. Proses inferensi bisa dilayani instance Vercel lain.

<a id="halaman-59"></a>

## 59. Panel 2 · RAM proses pembaca metrik

**Pemantauan Grafana** · Pengelola kelompok

1. Tambahkan panel Time series dan gunakan Hosted Prometheus → Code.
2. Tempel kueri. Beri Title RAM proses metrik.
3. Pilih Unit → bytes (IEC). Jalankan kueri lalu kembali ke dashboard.

```
airi_metrics_process_resident_memory_bytes{scrape_job="airi"}
```

[![Panel 2 · RAM proses pembaca metrik](docs/assets/praktikum-airi/59.jpg)](docs/assets/praktikum-airi/59.jpg)

Atas, kueri pada editor latihan. Bawah, arsip Grafana Cloud kelompok pengajar menunjukkan RAM 83,9 MiB.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/59.gif)

**Lanjut ketika** Sumbu menampilkan KiB, MiB, atau GiB sesuai besarnya RSS proses.

RSS, resident set size, adalah memori fisik yang sedang dipakai proses Node pembaca metrik. Nilai mentah sudah dalam byte. Grafana mengonversi tampilannya otomatis, misalnya 1 MiB = 1.048.576 byte. Pengambilan berikutnya dapat dilayani instance lain.

<a id="halaman-60"></a>

## 60. Panel 3 · Jumlah chat selesai per menit

**Pemantauan Grafana** · Pengelola kelompok

1. Tambahkan panel Time series. Pilih Hosted Prometheus → Code.
2. Tempel kueri lalu beri Title Chat selesai per menit.
3. Pada Unit masukkan suffix:req/min dan pilih unit kustom itu.
4. Jalankan kueri lalu kembali ke dashboard.

```
60 * sum by (outcome) (
  rate(airi_requests_total{scrape_job="airi"}[5m])
)
```

[![Panel 3 · Jumlah chat selesai per menit](docs/assets/praktikum-airi/60.jpg)](docs/assets/praktikum-airi/60.jpg)

Atas, kueri pada editor latihan. Bawah, arsip Grafana Cloud kelompok pengajar menunjukkan tiga kategori hasil chat pada 0 req/mnt.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/60.gif)

**Lanjut ketika** Setiap garis mewakili hasil chat. Garis mendatar di nol wajar ketika tidak ada permintaan baru.

rate menghitung pertambahan counter per detik selama jendela lima menit. Perkalian 60 mengubahnya menjadi permintaan per menit. sum by(outcome) mempertahankan kategori success, upstream_error, dan client_cancelled. Chat umum yang melewati pemeriksaan kuota masuk hitungan. Login, penyimpanan catatan, jawaban lokal, dan permintaan yang ditolak sebelum reservasi tidak menambah counter.

<a id="halaman-61"></a>

## 61. Panel 4 · Waktu rata-rata chat sukses

**Pemantauan Grafana** · Pengelola kelompok

1. Tambahkan panel Time series. Pilih Hosted Prometheus → Code.
2. Tempel kueri di bawah. Beri Title Durasi rata-rata chat sukses.
3. Pilih Unit → seconds (s). Jalankan kueri lalu kembali ke dashboard.

```
sum(rate(airi_request_duration_seconds_sum{
  scrape_job="airi",outcome="success"}[5m]))
/
(sum(rate(airi_request_duration_seconds_count{
  scrape_job="airi",outcome="success"}[5m])) > 0)
```

[![Panel 4 · Waktu rata-rata chat sukses](docs/assets/praktikum-airi/61.jpg)](docs/assets/praktikum-airi/61.jpg)

Atas, kueri pada editor latihan. Bawah, arsip Grafana Cloud kelompok pengajar menunjukkan panel kosong saat tidak ada chat sukses.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/61.gif)

**Lanjut ketika** Panel tersimpan dengan satuan detik. No data wajar sebelum ada chat sukses. Sesudah menyimpan dashboard, kirim satu chat untuk memunculkan sampel.

Pembilang adalah pertambahan total durasi per detik. Penyebut adalah pertambahan jumlah chat sukses per detik. Filter > 0 menahan pembagian saat jendela kosong. Hasil metrik adalah durasi rata-rata di sisi server, yang berbeda dari persentil ke-95. Letakkan setiap baris dalam satu kueri A.

<a id="halaman-62"></a>

## 62. Simpan dan buka kembali dashboard

**Pemantauan Grafana** · Pengelola kelompok

1. Di bagian atas dashboard klik Save. Isi Title dengan AIRI – Pemantauan kelompok.
2. Pilih folder yang dapat diakses kelompok, lalu klik Save.
3. Buka Dashboards dan cari kembali judul yang baru disimpan.
4. Pada dashboard yang dibuka ulang pilih Last 15 minutes.

[![Simpan dan buka kembali dashboard](docs/assets/praktikum-airi/62.jpg)](docs/assets/praktikum-airi/62.jpg)

Form Save dashboard pada latihan antarmuka lokal. Isi judul dan folder di stack kelompok.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/62.gif)

**Lanjut ketika** Dashboard milik kelompok terbuka kembali dengan empat panel dan satuan yang sesuai.

Simpan dashboard sebagai dashboard privat kelompok. Akses publik tidak diperlukan untuk pembelajaran. Tombol Save menyimpan konfigurasi panel. Sampel terus disimpan oleh Hosted Prometheus mengikuti kebijakan retensi.

<a id="halaman-63"></a>

## 63. Hubungkan satu jawaban dengan grafik

**Pemantauan Grafana** · Pengelola dan peserta

1. Setelah sampel awal tersedia, masuk ke AIRI kelompok sebagai peserta. Ajukan pertanyaan umum tentang cloud.
2. Tunggu sampai jawaban selesai. Catat waktunya, lalu tunggu satu atau dua pengambilan data.
3. Kembali ke dashboard dan klik Refresh. Periksa garis success dan latensi di waktu sesudah chat.
4. Simpan tangkapan keempat panel, rentang waktu, dan satuan.

[![Hubungkan satu jawaban dengan grafik](docs/assets/praktikum-airi/63.jpg)](docs/assets/praktikum-airi/63.jpg)

Arsip jawaban chat CPU dari frontend Space. Cocokkan waktu percobaan kelompok dengan dashboard sendiri.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/63.gif)

**Lanjut ketika** Bukti menunjukkan laju success di atas nol dan rata-rata latensi dalam detik setelah chat sukses.

Pakai pertanyaan umum yang memanggil POST /api/hf/v1/chat/completions. Perintah /binus atau pertanyaan berbasis catatan dapat dijawab melalui jalur lain. Jika grafik tetap kosong, kembali ke Explore untuk memeriksa jumlah sampel dan memastikan sebelumnya sudah ada sampel pembanding. Sampel dengan nilai nol berarti target tetap diambil.

<a id="halaman-64"></a>

## 64. Siapkan PDF dan ZIP BINUS

**Latihan Colab** · Mahasiswa

1. Unduh kedua berkas di bawah ke laptop. Biarkan ZIP tetap terkompresi.
2. Buka PDF halaman 1. Temukan alamat Kampus Paskal dan lihat daftar sumber resminya di halaman 8.
3. Simpan ZIP untuk diunggah saat notebook meminta data pada bagian 3.

[Unduh PDF BINUS](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/data/binus/materi-pengetahuan-binus-untuk-airi.pdf) · [Unduh ZIP data](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/data/binus/binus-finetune-data.zip)

[![Siapkan PDF dan ZIP BINUS](docs/assets/praktikum-airi/64.jpg)](docs/assets/praktikum-airi/64.jpg)

Halaman 1 PDF kelas. Materi ini menjadi acuan saat memeriksa jawaban model.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/64.gif)

**Lanjut ketika** PDF memiliki 8 halaman. Nama berkas data adalah binus-finetune-data.zip.

Pertanyaan dan jawaban di dataset disusun sebagai contoh latihan. PDF membantu Anda mengecek fakta. ZIP memuat tiga berkas percakapan serta README.md, records.jsonl dan sources.json. Anda cukup mengunduh satu ZIP. Unduhan bisa dibuka lewat ikon Downloads di browser. Pilih folder lokal bila browser menanyakan lokasi.

<a id="halaman-65"></a>

## 65. Buka notebook di Google Colab

**Latihan Colab** · Mahasiswa

1. Klik Buka notebook Colab. Judul di halaman pertama adalah Fine-tuning AIRI dengan data BINUS.
2. Klik Sign in di kanan atas dan masuk dengan akun Google Anda untuk menjalankan kode. Kembali ke tab notebook.
3. Gulir ke bawah. Judul bernomor memisahkan tahap praktikum. Kita menjalankan bagian 1 sampai 9 secara berurutan.

[Buka notebook Colab](https://colab.research.google.com/github/SeedFlora/airi-cloud-services/blob/panduan-praktikum-binus/notebooks/airi-fine-tuning-colab-kaggle.ipynb?hl=en)

[![Buka notebook di Google Colab](docs/assets/praktikum-airi/65.jpg)](docs/assets/praktikum-airi/65.jpg)

Notebook publik di Colab. Tombol Sign in terlihat sebelum masuk.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/65.gif)

**Lanjut ketika** Judul notebook dan menu Runtime terlihat. Setelah masuk, kanan atas menampilkan ikon akun Anda.

Colab adalah tempat menjalankan Python dari browser. Materi dapat dibaca sebelum masuk. Aplikasi meminta akun Google untuk tersambung ke komputer sementara yang mengeksekusi kode. Tidak perlu akun Hugging Face untuk notebook dan model dasar publik ini. Antarmuka pada tautan ditampilkan dalam bahasa Inggris agar label sesuai gambar.

<a id="halaman-66"></a>

## 66. Pilih GPU untuk sesi Colab

**Latihan Colab** · Mahasiswa

1. Pada tab notebook, klik Runtime → Change runtime type.
2. Biarkan Runtime type pada Python 3. Di Hardware accelerator, pilih T4 GPU lalu klik Save.
3. Klik Connect di kanan atas bila masih terlihat. Tunggu hingga runtime tersambung.

[![Pilih GPU untuk sesi Colab](docs/assets/praktikum-airi/66.jpg)](docs/assets/praktikum-airi/66.jpg)

Arsip antarmuka Colab. Pilihan T4 GPU dan tombol Save ada di dialog ini.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/66.gif)

**Lanjut ketika** T4 GPU terpilih. Bagian 1 berikutnya akan mencetak nama perangkat yang benar-benar diterima.

Runtime adalah komputer sementara yang dipinjamkan Colab. GPU mempercepat pelatihan. Bila kuota GPU tidak tersedia, simpan ZIP input di laptop dan coba lagi saat Colab menyediakan GPU. Jika Colab meminta konfirmasi karena notebook berasal dari GitHub, periksa bahwa pemilik repositori adalah SeedFlora dan nama notebook sesuai slide sebelumnya.

<a id="halaman-67"></a>

## 67. Jalankan sel pertama dan baca hasilnya

**Latihan Colab** · Mahasiswa

1. Cari 1. Periksa GPU dan folder kerja. Blok di bawah judul yang dimulai dengan import os adalah satu sel kode.
2. Arahkan kursor ke sisi kiri sel, lalu klik tombol ▶ sekali. Tunggu sampai proses selesai dan hasil muncul di bawah kode.
3. Cari baris GPU dan Folder hasil. Catat nama GPU yang tercetak.

[![Jalankan sel pertama dan baca hasilnya](docs/assets/praktikum-airi/67.jpg)](docs/assets/praktikum-airi/67.jpg)

Atas, sel pertama pada notebook publik. Bawah, hasil Tesla T4 dari arsip praktikum BINUS.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/67.gif)

**Lanjut ketika** Folder hasil menunjukkan /content/airi-binus-finetune dan baris GPU mencantumkan nama perangkat.

Sel teks berisi petunjuk. Sel kode berisi perintah Python yang sudah disiapkan. Saat sel berjalan, kontrol berubah menjadi tombol berhenti. Setelah selesai, periksa keluaran dan tanda selesai di kiri. Jika tertulis “GPU belum terhubung”, kembali ke Runtime → Change runtime type, pilih GPU, klik Save dan sambungkan, lalu ulangi sel bagian 1. Biarkan nilai BASE_MODEL, SEED dan lokasi folder mengikuti notebook.

<a id="halaman-68"></a>

## 68. Pasang pustaka di bagian 2

**Latihan Colab** · Mahasiswa

1. Gulir ke 2. Pasang library. Di kiri baris %pip install, klik ▶.
2. Tunggu sampai sel selesai. Opsi --quiet dapat membuat keluaran instalasi kosong.
3. Jika Colab meminta Restart session, lakukan, sambungkan lagi, lalu jalankan bagian 1 dan 2 sebelum lanjut.

[![Pasang pustaka di bagian 2](docs/assets/praktikum-airi/68.jpg)](docs/assets/praktikum-airi/68.jpg)

Perintah pemasangan dengan versi terkunci di notebook publik.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/68.gif)

**Lanjut ketika** Sel instalasi selesai tanpa pesan ERROR berwarna merah. Bagian berikutnya berjudul 3. Impor dataset BINUS.

Perintah ini memasang Transformers untuk memuat Qwen, PEFT untuk adapter LoRA, Accelerate untuk pelatihan dan Hugging Face Hub untuk mengunduh berkas model. Pustaka PyTorch sudah disediakan oleh runtime. Secara default tidak ada perintah yang perlu disalin ke terminal. Bila muncul pesan kesalahan, baca baris ERROR lalu ulangi bagian yang belum berhasil.

<a id="halaman-69"></a>

## 69. Masukkan ZIP saat Colab memintanya

**Latihan Colab** · Mahasiswa

1. Buka 3. Impor dataset BINUS. Biarkan DATA_LOCATION kosong, lalu klik ▶ pada sel kode.
2. Pada pemilih berkas di bawah sel, klik Choose Files. Pilih binus-finetune-data.zip dari laptop, lalu klik Open.
3. Tunggu sampai tiga nama berkas tercetak dengan awalan Siap.

[![Masukkan ZIP saat Colab memintanya](docs/assets/praktikum-airi/69.jpg)](docs/assets/praktikum-airi/69.jpg)

Atas, petunjuk Colab bagian 3. Bawah, keluaran uji lokal dengan ZIP kelas yang sama.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/69.gif)

**Lanjut ketika** Tercetak test.jsonl, train.jsonl dan validation.jsonl. Notebook sudah membaca isi ZIP.

Tombol dapat bertuliskan Choose File atau Pilih File sesuai bahasa browser. Unggah satu ZIP utuh. Jika sel habis waktu, klik ▶ lagi. Jika sel dijalankan sebelumnya dan tiga berkas sudah berada di folder input, Colab memakainya dan langsung mencetak Siap. Apabila tombol tetap tidak muncul pada sesi baru, buka ikon folder Files di kiri, pilih Upload to session storage dan unggah ZIP yang sama. Isi DATA_LOCATION pada sel ini dengan "/content/binus-finetune-data.zip", lalu jalankan ulang sel bagian 3.

<a id="halaman-70"></a>

## 70. Cocokkan jumlah data latih, validasi, dan uji

**Latihan Colab** · Mahasiswa

1. Di bagian 4, klik ▶. Baca tiga baris jumlah contoh serta potongan SHA-256, penanda versi berkas.
2. train berisi 36 contoh untuk belajar. validation berisi 6 contoh untuk mengukur kesalahan selama latihan.
3. test berisi 6 pertanyaan untuk membandingkan jawaban awal dan sesudah latihan. Simpan tangkapan layar ketiga jumlah.

[![Cocokkan jumlah data latih, validasi, dan uji](docs/assets/praktikum-airi/70.jpg)](docs/assets/praktikum-airi/70.jpg)

Atas, petunjuk bagian 4. Bawah, hitungan dan hash dari uji lokal pada ZIP kelas.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/70.gif)

**Lanjut ketika** Tiga angka harus terbaca berurutan sebagai train 36, validation 6, dan test 6.

Satu baris JSONL mewakili satu percakapan. Dalam dataset ini, system memuat petunjuk, user berisi pertanyaan dan assistant berisi jawaban acuan. Contoh pertanyaan pertama meminta alamat Kampus Paskal. Rujukan jawaban mengarah ke kanal resmi BINUS. Jika jumlah contoh berbeda, kembali ke bagian 3 dan periksa ZIP yang dipilih. Hash dicetak untuk mengecek bahwa file identik dengan paket kelas.

<a id="halaman-71"></a>

## 71. Ubah teks menjadi token di bagian 5

**Latihan Colab** · Mahasiswa

1. Klik ▶ pada 5. Siapkan tokenizer dan mask jawaban. Colab mengunduh tokenizer Qwen yang mengubah kata dan potongan teks menjadi nomor.
2. Tunggu baris Contoh pertama. Baca kembali jawaban yang dicetak di bawahnya.
3. Cocokkan alamat Kampus Paskal dengan PDF halaman 1.

[![Ubah teks menjadi token di bagian 5](docs/assets/praktikum-airi/71.jpg)](docs/assets/praktikum-airi/71.jpg)

Atas, petunjuk bagian 5. Bawah, hasil tokenizer dari uji lokal dengan data dan revisi Qwen yang sama.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/71.gif)

**Lanjut ketika** Pada paket kelas ini, contoh pertama memuat 227 token, termasuk 96 token jawaban yang dinilai.

Tokenizer menyusun instruksi, pertanyaan, dan jawaban sesuai format Qwen. Saat latihan, notebook memberi label -100 pada instruksi dan pertanyaan agar perhitungan kesalahan hanya menilai jawaban. Pengujian lokal dengan ZIP publik dan tokenizer revisi yang sama menghasilkan 227/96 dan alamat Jl. Pasirkaliki No. 25–27. Berkas tokenizer lebih kecil dibanding bobot model pada bagian berikutnya.

<a id="halaman-72"></a>

## 72. Muat model dasar dan kumpulkan jawaban awal

**Latihan Colab** · Mahasiswa

1. Pada 6. Simpan jawaban model awal, klik ▶ sekali. Sel mengunduh Qwen2.5-0.5B-Instruct dan memuat bobotnya ke GPU.
2. Tunggu hingga keenam pertanyaan test terjawab. Jawaban ini menjadi pembanding sebelum pelatihan.
3. Pertahankan sesi Colab yang sama sampai evaluasi. Jawaban awal masih tersimpan di memori sesi.

[![Muat model dasar dan kumpulkan jawaban awal](docs/assets/praktikum-airi/72.jpg)](docs/assets/praktikum-airi/72.jpg)

Bagian 6 notebook publik. from_pretrained mengambil model dasar sebelum model menjawab.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/72.gif)

**Lanjut ketika** Baris terakhir berbunyi “Jawaban awal tersimpan: 6 contoh test”.

Pada tahap ini model menerima instruksi dan pertanyaan. Jawaban acuan disimpan untuk evaluasi. Model memilih token tanpa pengambilan sampel acak, dengan batas 128 token baru per jawaban. Jika Colab menampilkan progress unduhan, tunggu sampai sel selesai. Memutus runtime dapat menghilangkan jawaban yang masih berada di memori.

<a id="halaman-73"></a>

## 73. Latih adapter LoRA selama empat epoch

**Latihan Colab** · Mahasiswa

1. Buka 7. Latih adapter LoRA lalu klik ▶ sekali. Sel memasang adapter, yaitu sekumpulan parameter kecil yang akan disesuaikan.
2. Tunggu sampai 4 epoch selesai. Satu epoch berarti seluruh 36 contoh latih telah diproses satu kali.
3. Catat trainable params, Validation loss awal dan Validation loss akhir. Simpan tangkapan layar keluaran Anda.

[![Latih adapter LoRA selama empat epoch](docs/assets/praktikum-airi/73.jpg)](docs/assets/praktikum-airi/73.jpg)

Bagian 7 notebook publik. Pengaturan latihan dan tombol sel terlihat sebelum eksekusi.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/73.gif)

**Lanjut ketika** Dua angka loss tercetak. Nilai yang lebih rendah menunjukkan kesalahan prediksi yang lebih kecil pada data validasi.

LoRA melatih perubahan pada lapisan q_proj dan v_proj, dengan rank 8 dan learning rate 0,0002. Bobot dasar tetap beku. Catat hasil yang benar-benar ditampilkan meskipun perbaikannya kecil atau loss naik. Jika gagal karena kehabisan memori GPU, mulai sesi bersih, jalankan kembali bagian 1–6, kemudian ubah per_device_train_batch_size dan per_device_eval_batch_size ke 1 sebelum menjalankan kembali bagian 7.

<a id="halaman-74"></a>

## 74. Bandingkan jawaban pada pertanyaan yang sama

**Latihan Colab** · Mahasiswa

1. Klik ▶ di bagian 8. Tunggu hingga muncul Rujukan, Model awal, dan Model LoRA untuk empat contoh pertama.
2. Pilih contoh tentang jam layanan saat libur. Buka PDF halaman 5. Periksa apakah tiap jawaban mengarahkan pengguna ke kanal resmi.
3. Nilai kedua jawaban. Beri 2 jika akurat dan lengkap, 1 jika sebagian benar, atau 0 jika keliru. Tulis alasan singkat.

[![Bandingkan jawaban pada pertanyaan yang sama](docs/assets/praktikum-airi/74.jpg)](docs/assets/praktikum-airi/74.jpg)

Rubrik 0–2 dari bagian 8 notebook publik. Isi jawaban muncul sesudah sel dijalankan.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/74.gif)

**Lanjut ketika** Layar menampilkan hasil perbandingan. Enam pasang jawaban lengkap tersimpan di evaluasi-binus.json.

Pertanyaan hari libur adalah contoh keempat, dengan ID notebook test-4. Baca juga jawaban acuan pada layar. Jika model mengarang jam buka, catat rincian itu. Periksa rujukan tertulis dan jangan menganggap layanan pasti buka. Persentase kemiripan kata mengukur tumpang tindih urutan kata. Penilaian faktual tetap perlu membaca isi dan sumber. Catat satu perbaikan dan satu kekeliruan bila ditemukan. Jika keduanya sama, catat apa yang tetap sama.

<a id="halaman-75"></a>

## 75. Buat ZIP adapter di bagian 9

**Latihan Colab** · Mahasiswa

1. Klik ▶ pada 9. Simpan dan unduh adapter, lalu tunggu sampai dua lokasi hasil muncul.
2. ZIP adapter menyimpan bobot LoRA, konfigurasi, dan tokenizer. File JSON terpisah menyimpan metrik dan enam perbandingan jawaban.
3. Setelah melihat ZIP adapter dan Hasil evaluasi, lanjutkan mengunduh kedua berkas.

[![Buat ZIP adapter di bagian 9](docs/assets/praktikum-airi/75.jpg)](docs/assets/praktikum-airi/75.jpg)

Petunjuk dan kode penyimpanan bagian 9 pada notebook publik.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/75.gif)

**Lanjut ketika** Dua jalur hasil menunjuk ke folder /content/airi-binus-finetune.

Notebook mengecek ZIP dapat dibuka dan memeriksa berkas adapter_config.json, adapter_model.safetensors, serta tokenizer.json. Mengunduh model lengkap lagi tidak diperlukan untuk menyimpan hasil. Bila menggunakannya kelak di Python, muatkan adapter ke revisi model dasar Qwen2.5-0.5B-Instruct yang sama.

<a id="halaman-76"></a>

## 76. Unduh kedua hasil sebelum menutup Colab

**Latihan Colab** · Mahasiswa

1. Klik ikon folder Files di kiri. Buka airi-binus-finetune. Jika folder belum terlihat, klik ikon panah melingkar untuk menyegarkan daftar.
2. Di samping airi-binus-lora-adapter.zip, klik ⋮ → Download. Ulangi untuk evaluasi-binus.json.
3. Di laptop, buka folder unduhan. Pastikan kedua berkas ada dan JSON memuat test_examples.
4. Adapter BINUS ini hasil latihan Anda. Model untuk chat di aplikasi AIRI kelas memakai rilis Cloud Services dari pengelola.

[![Unduh kedua hasil sebelum menutup Colab](docs/assets/praktikum-airi/76.jpg)](docs/assets/praktikum-airi/76.jpg)

Panel Files pada Colab tanpa sesi aktif. Petunjuk di sebelah kanan menunjukkan dua nama berkas hasil.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/76.gif)

**Lanjut ketika** Kedua berkas tersimpan di laptop. Pelatihan BINUS selesai pada bagian 9.

Runtime Colab memakai penyimpanan sementara. Unduh kedua hasil sebelum sesi berakhir. Pada JSON, metrics mencatat loss dan kemiripan, sedangkan test_examples berisi enam pasangan jawaban. Aplikasi AIRI kelas menjalankan model yang diterbitkan pengelola untuk percakapan Cloud Services. Menjalankan bagian 1–9 membuat adapter BINUS milik peserta di Colab. Pengelola perlu menyiapkan rilis tersendiri untuk memasangnya ke aplikasi. Bagian 10 adalah unggah opsional dan bagian 11 memuat eksperimen Qwen3 tersendiri. Jika panel menampilkan 'Connecting to a runtime to enable file browsing', periksa status koneksi di kanan atas. Sesi baru memerlukan pengulangan bagian 1–9 untuk membuat kembali berkas.

<a id="halaman-77"></a>

## 77. Jika satu pertanyaan chat gagal

**Penutup** · Semua peserta

1. Biarkan tab AIRI terbuka. Salin pertanyaan yang gagal dan catat waktunya. Jika muncul HTTP 503, tunggu sejenak lalu kirim satu kali lagi.
2. Jika masih gagal, minta pengelola membuka proyek Vercel, memilih Logs, dan mencari permintaan /api/hf/v1/chat/completions pada waktu tersebut.
3. Pisahkan tiga hal di laporan: layar masuk terbuka, jawaban benar-benar muncul, dan isi jawaban sesuai. Uji pertanyaan yang sama dari setiap situs.

[![Jika satu pertanyaan chat gagal](docs/assets/praktikum-airi/77.jpg)](docs/assets/praktikum-airi/77.jpg)

Hasil uji ulang di Hugging Face setelah percobaan pertama mendapat 503. Qwen menjawab lewat API Vercel.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/77.gif)

**Lanjut ketika** Jawaban tampil utuh di masing-masing situs. Jika salah satu masih gagal, catat situs, pesan error dan waktu percobaannya.

Pada audit 3 Desember 2026, tes definisi cloud, perbedaan IaaS dan PaaS, serta elastisitas lulus di kedua situs. Hugging Face sempat menerima respons 503 saat pertanyaan pertama. Percobaan ulang berhasil untuk ketiganya. Penyebab 503 pertama belum terkonfirmasi.

<a id="halaman-78"></a>

## 78. Simpan hasil yang dapat diperiksa kelompok lain

**Penutup** · Semua peserta

1. Simpan URL aplikasi milik kelompok. Buka di jendela privat dan pastikan layar masuk muncul. Simpan hasil uji chat cloud, jawaban BINUS bersumber, dan akses catatan A serta B.
2. Untuk pemantauan, sertakan tangkapan dashboard dengan rentang waktu, satuan, dan arti satu perubahan yang kelompok amati.
3. Untuk Colab, lampirkan evaluasi sebelum dan sesudah beserta nama berkas adapter. Catat tanggal dan setiap langkah yang masih gagal.

[![Simpan hasil yang dapat diperiksa kelompok lain](docs/assets/praktikum-airi/78.jpg)](docs/assets/praktikum-airi/78.jpg)

Daftar isi folder bukti yang dapat diperiksa anggota kelompok lain.

[Putar gerakan untuk langkah ini](https://raw.githubusercontent.com/SeedFlora/airi-cloud-services/panduan-praktikum-binus/docs/assets/praktikum-airi/78.gif)

**Lanjut ketika** Anggota lain dapat membuka materi publik dan mengulangi tes aplikasi menggunakan akun kelasnya.

Bagikan kredensial peserta lewat saluran privat. Saat mengumpulkan bukti, sembunyikan nilai token, kata sandi dan sesi masuk.
