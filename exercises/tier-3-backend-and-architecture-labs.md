# Tier 3 Labs — Backend, React, Security & Modular Architecture

- **Target Modul:** `cs-networking-fundamentals`, `fe-react-nextjs-state`, `fe-a11y-perf-testing-security`, `be-http-rest-api-architecture`, `be-auth-validation-error-handling`, `be-caching-jobs-rate-limiting`, `be-realtime-webhooks-api-protocols`, `sec-fundamentals-threat-modeling`, `sec-appsec-owasp-db-secrets`, `testing-integration-e2e-perf-review`, `arch-modular-monolith-ddd-patterns`

---

## Lab 3.1 — REST API 3 Lapisan Idempotent + Integration Test (`Stage C -> E`)
- **Tugas:** Bangun endpoint `POST /v1/invoices` dengan pemisahan ketat `controller -> service -> repository`, validasi input pintu masuk, dukungan `Idempotency-Key` (balas hasil sama saat retry, tolak `409` jika payload beda), serta tes integrasi HTTP ke database uji.

## Lab 3.2 — Threat Model STRIDE & Tes Negatif Anti-BOLA (`Stage D`)
- **Tugas:** Gambar diagram aliran data aplikasi multi-tenant, identifikasi 6 ancaman STRIDE, dan tulis tes negatif yang memastikan User A mendapat `403`/`404` ketika mencoba melihat atau mengubah invoice milik User B.

## Lab 3.3 — React Derived State & Uji Aksesibilitas Keyboard (`Stage C -> D`)
- **Tugas:** Refaktor komponen React yang salah menyalin `props` ke `useState` lewat `useEffect` menjadi hitungan langsung saat render, tambahkan `role="status"` aksesibel, dan uji lewat interaksi yang dijalankan user.

## Lab 3.4 — Modul Vertikal Hexagonal (`Stage C -> E`)
- **Tugas:** Pisahkan modul `billing/` di mana entity domain menjaga aturan `total >= 0` secara mandiri dan menerima interface `PaymentGatewayPort`—lulus `100%` tes unit domain tanpa mengimpor library HTTP atau database apa pun.

## Lab 3.5 — Webhook HMAC Receiver & Pilihan SSE vs WebSocket (`be-realtime-webhooks-api-protocols`)
- **Tugas:** Tulis handler `POST /webhooks/payment` yang memverifikasi signature `HMAC-SHA256` memakai `crypto.timingSafeEqual`, menolak timestamp kedaluwarsa (`> 5 menit`), dan memastikan `event_id` yang sama tidak diproses 2 kali; sertakan alasan memilih SSE vs WebSocket untuk feed notifikasi.
