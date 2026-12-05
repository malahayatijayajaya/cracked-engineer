# Tier 4 Labs — Sistem Terdistribusi, System Design & SRE

- **Target Modul:** `cs-distributed-systems-fundamentals`, `arch-system-design-event-driven`, `arch-api-contracts-and-ai-apps`, `devops-containers-cicd-iac-cloud`, `sec-infra-incident-response`, `prod-sre-slos-resilience-chaos`

---

## Lab 4.1 — Transactional Outbox & Worker Retry Full-Jitter (`Stage C -> E`)
- **Tugas:** Buat fungsi simpan pesanan + insert `outbox_events` dalam satu transaksi DB atomik, plus worker pengirim yang mengecek tabel deduplikasi idempotent dan memakai jeda *full-jitter exponential backoff*.

## Lab 4.2 — Estimasi Kapasitas & ADR System Design (`Stage D -> E`)
- **Tugas:** Rancang layanan pemendek URL atau pengiriman webhook untuk `50 juta` request/hari: hitung QPS rata-rata/puncak, ukuran disk 5 tahun, kunci partisi, dan tulis `1` ADR lengkap yang membandingkan Modular Monolith vs pemisahan worker ([ADR-003](file:///c:/Engineering%20Academy/docs/decisions/ADR-003-modular-monolith-vs-microservices.md)).

## Lab 4.3 — Audit Hardening Docker & Pipeline CI (`Stage C -> D`)
- **Tugas:** Perbaiki sebuah `Dockerfile` dan workflow GitHub Actions yang bermasalah dengan mengubah ke user non-root, memin SHA action, menambah `/healthz`, dan membuang secret yang bocor di image.

## Lab 4.4 — Hitungan Error Budget & Rencana Chaos Game-Day (`Stage D -> E`)
- **Tugas:** Dengan SLO bulanan `99.9%` (`43,2` menit jatah gagal), hitung berapa sisa budget setelah lonjakan error `25%` selama `12` menit, lalu rancang eksperimen chaos terkontrol (menyuntikkan latensi Redis) yang memverifikasi fallback aman ke database.

## Lab 4.5 — Kontrak OpenAPI, 12-Factor & Port AI Teruji (`arch-api-contracts-and-ai-apps`)
- **Tugas:** Definisikan kontrak endpoint `OpenAPI` yang aman berkembang secara aditif (*backward-compatible*), bungkus pemanggilan LLM di balik satu Hexagonal *Port* dengan validasi schema output + batas timeout, dan buat `5` kasus *eval* otomatis (termasuk `1` tes penolakan *prompt injection*).
