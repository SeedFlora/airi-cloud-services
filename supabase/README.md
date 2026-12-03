# Supabase untuk AIRI Cloud Lab

Supabase menjalankan login email dan kata sandi serta PostgreSQL dengan pgvector. Setiap catatan punya satu pemilik. Postgres mengambil `owner_id` dari identitas sesi dan memeriksa keanggotaan kelas serta kepemilikan pada setiap operasi.

## Siapkan proyek

1. Pilih proyek Supabase yang akan menampung lab. Terapkan file di `migrations/` menurut urutan nama. Jika proyek dipakai bersama aplikasi lain, periksa bahwa nama tabel dan fungsi AIRI belum digunakan dan pertahankan pengaturan Auth yang sudah ada.
2. Buat akun uji A dan B pada menu **Authentication → Users**. Saat menyiapkan akun uji, admin bisa menandai email sebagai sudah dikonfirmasi. Pengiriman undangan atau email konfirmasi ke peserta memerlukan SMTP yang bisa menjangkau alamat mereka. Tambahkan masing-masing UUID akun peserta ke daftar akses AIRI. [Panduan SMTP Supabase](https://supabase.com/docs/guides/auth/auth-smtp)
3. Ambil URL proyek dan publishable key dari dashboard Supabase. Set `VITE_CLASSROOM_MODE=1`, `VITE_SUPABASE_URL`, dan `VITE_SUPABASE_PUBLISHABLE_KEY` untuk frontend Vercel. Gunakan URL dan publishable key yang sama pada `SUPABASE_URL` dan `SUPABASE_PUBLISHABLE_KEY` untuk server.
4. Simpan `SUPABASE_SECRET_KEY` sebagai Secret server di Vercel untuk mengajukan akun, mengatur kuota, dan mencatat metrik agregat melalui RPC. Endpoint catatan dan pencarian vektor memakai JWT peserta agar RLS tetap berlaku. [Panduan API key Supabase](https://supabase.com/docs/guides/getting-started/api-keys)

Untuk menambahkan peserta, jalankan perintah berikut di SQL Editor dengan UUID yang sesuai dari daftar akun Auth. Akun yang belum terdaftar dapat masuk ke Supabase sesuai konfigurasi proyek, lalu akses ruang kelas AIRI ditolak.

```sql
insert into airi_private.classroom_members (user_id)
values ('<uuid-peserta>'::uuid)
on conflict do nothing;
```

## Pengajuan akun kelas

1. Peserta memilih **Daftar akun** di AIRI, mengisi **Email**, lalu memilih **Ajukan akun**. Aplikasi mengirim `POST /api/classroom/register` dengan `{ "email": "peserta@example.com" }`. `202 Accepted` menandakan pengajuan diterima untuk diperiksa.
2. Jalankan kueri berikut di SQL Editor sebagai pengelola. Cocokkan alamat email dengan daftar peserta sebelum memberikan akses.

   ```sql
   select email, requested_at
   from airi_private.classroom_registration_requests
   where reviewed_at is null
   order by requested_at;
   ```

3. Untuk peserta yang disetujui, gunakan akun Auth yang ada atau buat akun baru di **Authentication → Users**. Setelah memverifikasi alamatnya, tambahkan UID ke daftar akses AIRI dengan perintah di atas. Sampaikan detail masuk melalui kanal pribadi peserta. Akun yang sudah ada tetap menggunakan kata sandinya sendiri.
4. Tandai pengajuan yang telah ditinjau menggunakan SQL Editor.

   ```sql
   update airi_private.classroom_registration_requests
   set reviewed_at = now()
   where email = 'peserta@example.com';
   ```

RPC `request_airi_classroom_registration` hanya dapat dipanggil oleh `service_role`. Aplikasi menyimpan satu baris per email, dengan batas bersama 120 pengajuan baru per jam dan 400 per 24 jam.

## Uji isolasi dua peserta

1. Masuk sebagai A. Tambahkan catatan yang menyebut kode contoh `KELAS-A-417`.
2. Masuk sebagai B dari profil browser lain. Pastikan daftar catatan hanya berisi milik B. Jika integrasi retrieval aktif, ajukan pertanyaan yang cocok dengan topik catatan A. Konteks pribadi A tidak ikut dikirim ke model.
3. Masuk kembali sebagai A. Pastikan catatan masih dapat dibaca dan dihapus oleh A.

Untuk memeriksa hak baca, tambah, ubah, hapus, dan pencarian secara langsung di database, jalankan tes pgTAP dengan `supabase test db` pada stack Supabase lokal yang telah diinisialisasi dan menerapkan migrasi. Tes membuat dua identitas sementara dan menggunakan `rollback` agar data uji tidak tersimpan. [Panduan pengujian RLS](https://supabase.com/docs/guides/database/postgres/testing-row-level-security)

## Kuota dan metrik

Chat dibatasi 8 permintaan per menit dan 60 per hari UTC untuk tiap akun. Deployment berbagi batas 30 permintaan per menit dan 180 per hari UTC. Batas dicatat secara atomik di Postgres agar beberapa Vercel Function mematuhi hitungan yang sama.

Agregat chat hanya menyimpan jenis hasil, jumlah permintaan, dan total durasi. Prometheus dan Grafana menerima angka agregat melalui endpoint metrik yang dilindungi. Pesan dan dokumen pengguna tidak masuk ke tabel metrik.
