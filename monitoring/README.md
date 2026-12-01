# Monitoring AIRI untuk praktik Cloud Services

Vercel menyediakan endpoint `/api/metrics`. Prometheus mengumpulkan sampel berkala, lalu Grafana menjalankan kueri PromQL dan menampilkan hasilnya. Counter agregat berasal dari Supabase sehingga tetap konsisten di antara instance Vercel Functions. Endpoint memerlukan token monitoring tersendiri.

## Prometheus dan Grafana lokal

1. Pada project Vercel AIRI, tetapkan `METRICS_TOKEN` sebagai Secret dan deploy. Pakai token khusus monitoring yang panjang dan acak.
2. Di folder ini, buat `.secrets/metrics-token` yang hanya memuat nilai `METRICS_TOKEN`, tanpa awalan `Bearer`. Simpan `GRAFANA_ADMIN_PASSWORD` di `.env` lokal. Kedua lokasi sudah tercantum di `.gitignore`.
3. Ganti `your-airi-deployment.example.invalid` di `prometheus.yml` dengan hostname deployment. Pilih deployment yang dapat dijangkau scraper. Endpoint sendiri memeriksa bearer token.
4. Jalankan `docker compose up -d` dari folder ini. Buka `http://localhost:9090/targets` dan cek target `airi`. Port Prometheus dan Grafana hanya dibuka pada loopback.
5. Buka `http://localhost:3000` dengan akun `admin` dan kata sandi dari `.env`. Buka **Dashboards → Cloud Services → AIRI · Observabilitas layanan chat**. Jalankan beberapa chat dan tunggu setidaknya dua scrape agar `rate()` dapat dihitung.

Compose menyimpan database Prometheus dan Grafana dalam volume Docker. Jika penyimpanan komputer hanya diizinkan pada drive D:, tempatkan disk image Docker di D: sebelum menjalankan Compose.

## Grafana Cloud tanpa collector lokal

1. Di Grafana Cloud buka **Connections → Add new connection → Metrics Endpoint**.
2. Tambahkan `https://<deployment>/api/metrics`, pilih autentikasi **Bearer**, lalu masukkan `METRICS_TOKEN` pada kolom kredensial.
3. Jalankan **Test Connection** dan **Save Scrape Job**. Scrape dikelola Grafana Cloud dan berjalan setiap 60 detik.
4. Impor dashboard `grafana/dashboards/airi-overview.json` dan pilih sumber Prometheus Grafana Cloud pada dropdown **Sumber data**. Pastikan label `job` pada panel status cocok dengan label scrape di Cloud. Jika label berbeda, sesuaikan filter `up{job="airi"}`.

## Membaca metrik

| Kueri | Cara membaca |
|---|---|
| `min(up{job="airi"})` | Nilai 1 berarti scrape endpoint berhasil. |
| `sum by(outcome) (rate(airi_requests_total[5m]))` | Hasil chat per detik selama 5 menit. Kalikan 60 untuk chat per menit. |
| `sum(rate(airi_request_duration_seconds_sum{outcome="success"}[5m])) / (sum(rate(airi_request_duration_seconds_count{outcome="success"}[5m])) > 0)` | Durasi rata-rata chat sukses dalam detik. Jendela tanpa chat sukses tidak menghasilkan nilai. |

Dashboard mengamati hasil chat yang melewati batas pemakaian. Pemeriksaan model, pembuatan catatan, dan request yang ditolak oleh autentikasi atau kuota berada di luar hitungan ini.

Rujukan [Konfigurasi Prometheus](https://prometheus.io/docs/prometheus/latest/configuration/configuration/) · [Provisioning Grafana](https://grafana.com/docs/grafana/latest/administration/provisioning/) · [Grafana Cloud Metrics Endpoint](https://grafana.com/docs/grafana-cloud/send-data/metrics/metrics-prometheus/prometheus-config-examples/integration-guide/).
