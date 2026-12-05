# Komunikasi Real-Time (`WebSockets`/`SSE`), Webhooks & Protokol API (`be-realtime-webhooks-api-protocols`)

- **ID Topik:** `be-realtime-webhooks-api-protocols` | **Domain:** `05-backend-engineering` | **Tier:** Intermediate (Tier 3)
- **Prasyarat:** `be-http-rest-api-architecture`, `prog-async-concurrency-patterns`

---

## 1. Tujuan Belajar

1. **Pilih Kanal Real-Time Paling Sederhana:** Membedakan **Short Polling**, **Server-Sent Events (SSE)**, dan **WebSockets**.
2. **Keamanan Webhook:** Memverifikasi tanda tangan digital (`HMAC-SHA256`) dan mencegah serangan ulang (*replay attack*) pada notifikasi pembayaran/pihak ketiga.
3. **REST vs GraphQL vs gRPC:** Mengerti keunggulan dan biaya masing-masing agar tidak salah pilih arsitektur.

---

## 2. Kapan Pakai `Polling`, `SSE`, atau `WebSockets`?

| Pola | Arah Data | Cocok Untuk | Catatan Penting |
| :--- | :---: | :--- | :--- |
| **Polling** | Client tanya berkala | Status proses jarang berubah | Boros request kalau interval terlalu rapat. |
| **SSE (`text/event-stream`)** | **Server -> Client** (1 arah) | Streaming jawaban AI, notifikasi live, feed harga | Berjalan di atas HTTP biasa; reconnect otomatis! |
| **WebSockets** | **2 Arah** (*full-duplex*) | Chat live, kolaborasi dokumen, game multiplayer | Butuh manajemen state koneksi & heartbeat ping/pong. |

---

## 3. Wajib Aman di Webhook (Contoh Callback Pembayaran)

Jangan pernah langsung percaya isi JSON dari `POST /webhooks/payment`! Siapa saja di internet bisa menembak URL itu dengan status `"PAID"`.
1. **Verifikasi Signature HMAC:** Hitung HMAC dari *raw body* memakai secret bersama, lalu bandingkan dengan fungsi **constant-time** (`crypto.timingSafeEqual`).
2. **Cek Timestamp Window:** Tolak webhook yang usianya lebih tua dari misal `5 menit` untuk mencegah *replay attack*.
3. **Wajib Idempotent:** Simpan `event_id` yang sudah diproses agar pengiriman ulang dari penyedia pembayaran tidak menambah saldo 2 kali!

---

## 4. Sumber & Lisensi

- *Perbandingan REST/RPC & asinkroni:* `system-design-primer` (`CC-BY-4.0`) & `nodebestpractices` (`CC-BY-SA-4.0`).
- *Keamanan endpoint API:* `briiirussell/cybersecurity-skills` (`MIT`); sintesis oleh Engineering Academy (`MIT`).
