# Monitoring AIRI untuk praktik Cloud Services

Vercel menyediakan endpoint `/api/metrics`. Prometheus mengumpulkan sampel berkala, lalu Grafana menjalankan kueri PromQL dan menampilkan hasilnya. Counter agregat berasal dari Supabase sehingga tetap konsisten di antara instance Vercel Functions. Endpoint memerlukan token monitoring tersendiri.

## Membuat token monitoring

Buat `METRICS_TOKEN` saat menyiapkan monitoring. Pilih satu perintah sesuai terminal yang kamu pakai. Keduanya menghasilkan token dari 32 byte acak.

**GitHub Codespaces (Bash).** Jeda berbagi layar, lalu jalankan perintah berikut. Salin 64 karakter yang muncul di terminal.

```bash
openssl rand -hex 32
```

**PowerShell di Windows dengan Node.js.** Perintah ini langsung menyalin token ke clipboard.

```powershell
Set-Clipboard -Value (node -p "require('node:crypto').randomBytes(32).toString('hex')")
```

Di Vercel, buka proyek AIRI → **Settings → Environment Variables**. Simpan token sebagai `METRICS_TOKEN` dengan tipe **Secret** untuk **Production**, lalu deploy ulang.

Di Grafana Cloud, pilih **Bearer** pada **Metrics Endpoint**. Tempel token yang sama tanpa awalan `Bearer`, lalu klik **Test Connection**.

## Prometheus dan Grafana lokal

1. Siapkan `METRICS_TOKEN` di Vercel sesuai [langkah pembuatan token](#membuat-token-monitoring).
2. Di folder ini, buat `.secrets/metrics-token` yang hanya memuat nilai `METRICS_TOKEN`, tanpa awalan `Bearer`. Simpan `GRAFANA_ADMIN_PASSWORD` di `.env` lokal. Kedua lokasi sudah tercantum di `.gitignore`.
3. Ganti `your-airi-deployment.example.invalid` di `prometheus.yml` dengan hostname deployment. Pilih deployment yang dapat dijangkau scraper. Endpoint sendiri memeriksa bearer token.
4. Jalankan `docker compose up -d` dari folder ini. Buka `http://localhost:9090/targets` dan cek target `airi`. Port Prometheus dan Grafana hanya dibuka pada loopback.
5. Buka `http://localhost:3000` dengan akun `admin` dan kata sandi dari `.env`. Buka **Dashboards → Cloud Services → AIRI · Observabilitas layanan chat**. Jalankan beberapa chat dan tunggu setidaknya dua scrape agar `rate()` dapat dihitung.

Compose menyimpan database Prometheus dan Grafana dalam volume Docker. Jika penyimpanan komputer hanya diizinkan pada drive D:, tempatkan disk image Docker di D: sebelum menjalankan Compose.

## Grafana Cloud tanpa collector lokal

1. Di Grafana Cloud buka **Connections → Add new connection → Metrics Endpoint**.
2. Buat scrape job `airi` untuk `https://<deployment>/api/metrics` dengan interval 60 detik.
3. Pilih autentikasi **Bearer**. Isi kolom kredensial dengan nilai `METRICS_TOKEN`.
4. Klik **Test Connection**. Jika berhasil, klik **Save Scrape Job**.
5. Buka **Explore** dan pilih Hosted Prometheus. Jalankan `count_over_time(airi_requests_total{scrape_job="airi",outcome="success"}[3m])`. Nilai minimal 2 menunjukkan pengambilan berulang.
6. Buka **Dashboards → New → Import**. Unggah [dashboard AIRI · Operasi Server](grafana/import/airi-operasi-server-dashboard.json).
7. Pilih Hosted Prometheus pada kolom **DS_PROMETHEUS**. Klik **Import**.

Grafana Cloud memberi label `scrape_job="airi"` dan namespace pada `job`. Prometheus lokal memakai `job="airi"`. Dashboard mendukung kedua sumber.

Jika perlu cek respons scraper Cloud, jalankan `metrics_endpoint_export_response_success{scrape_job="airi"}`. Lihat label `status_code` dan waktu sampel.

## Membaca metrik

| Kueri | Cara membaca |
|---|---|
| `min(up{job="airi"})` | Nilai 1 berarti scrape endpoint berhasil. |
| `sum by(outcome) (rate(airi_requests_total[5m]))` | Hasil chat per detik selama 5 menit. Kalikan 60 untuk chat per menit. |
| `sum(rate(airi_request_duration_seconds_sum{outcome="success"}[5m])) / (sum(rate(airi_request_duration_seconds_count{outcome="success"}[5m])) > 0)` | Durasi rata-rata chat sukses dalam detik. Jendela tanpa chat sukses tidak menghasilkan nilai. |
| `100 * airi_metrics_process_cpu_cores{job="airi"}` | CPU proses Node.js saat pengambilan metrik. Nilai 100% setara satu inti logis. |
| `airi_metrics_process_resident_memory_bytes{job="airi"}` | RAM resident proses Node.js yang menjawab `/api/metrics`. |
| `airi_metrics_collection_duration_seconds{job="airi"}` | Waktu pengumpulan metrik setelah otorisasi. |

Dashboard mengamati hasil chat yang melewati batas pemakaian. Pemeriksaan model, pembuatan catatan, dan request yang ditolak oleh autentikasi atau kuota berada di luar hitungan ini.

CPU dan RAM mengukur proses Vercel yang menangani scrape. Pengambilan berikutnya dapat mencapai instance berbeda. Mode Qwen di browser menggunakan sumber daya perangkat pengguna.

Rujukan [Konfigurasi Prometheus](https://prometheus.io/docs/prometheus/latest/configuration/configuration/) · [Provisioning Grafana](https://grafana.com/docs/grafana/latest/administration/provisioning/) · [Grafana Cloud Metrics Endpoint](https://grafana.com/docs/grafana-cloud/send-data/metrics/metrics-prometheus/prometheus-config-examples/integration-guide/).
