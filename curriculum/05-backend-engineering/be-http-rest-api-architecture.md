# Apa Itu API? HTTP, Desain REST API & Arsitektur Server Berlapis (`be-http-rest-api-architecture`)

- **ID Topik:** `be-http-rest-api-architecture` | **Domain:** `05-backend-engineering` | **Tier:** Core (Tier 3)
- **Prasyarat:** `prog-oop-fp-modules`, `cs-networking-fundamentals`, `db-relational-sql-design`

---

## 1. Tujuan Belajar

1. **Mengerti dari Nol Apa Itu API:** Paham cara aplikasi depan (*Browser / Mobile*) mengobrol dengan dapur server (*Backend*) lewat permintaan dan balasan terstruktur.
2. **Merancang Endpoint REST yang Rapi:** Mengerti metode HTTP (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`), arti *Status Code*, dan format JSON.
3. **Arsitektur Server 3 Lapisan & Idempotency:** Memisahkan **Controller -> Service -> Repository** serta mencegah transaksi ganda saat sinyal user putus.

---

## 2. Apa Itu API? (Analogi Pelayan & Buku Menu Restoran)

Saat kamu membuka aplikasi di HP, aplikasi itu **tidak boleh** langsung menyambung ke database perusahaan (berbahaya—semua orang bisa mengintip password!). Di tengah-tengahnya ada **API (*Application Programming Interface*)**.

Bayangkan API seperti **pelayan restoran**:
- **Client (Tamu):** Aplikasi web/HP yang memesan makanan.
- **API Endpoint (Pelayan + Daftar Menu Resmi):** Pintu komunikasi dengan aturan jelas—kamu hanya boleh memesan sesuai menu (`GET /products`, `POST /orders`), bukan menerobos masuk ke dapur!
- **Backend & Database (Dapur & Gudang):** Mengolah pesanan, mengecek stok, lalu menyerahkan hasil matang (`JSON`) kembali lewat pelayan.

### Anatomi 1 Percakapan HTTP (Request -> Response)
```text
REQUEST (Dari Browser/HP ke Server):
  GET /api/products?category=buku   <-- Method (GET) + Alamat/Endpoint
  Authorization: Bearer <token>     <-- Header (identitas / format)

RESPONSE (Balasan Server ke Browser/HP):
  200 OK                            <-- Status Code (2xx = Sukses, 4xx = Salah Client, 5xx = Error Server)
  Content-Type: application/json    <-- Format data balasan
  { "items": [{ "id": 1, "nama": "Buku Catatan", "harga": 25000 }] }
```

### Kamus Cepat Metode & Status Code REST
- `GET` (ambil data, aman diulang) | `POST` (buat data baru) | `PATCH` (ubah sebagian field) | `DELETE` (hapus data).
- `200 OK` | `201 Created` | `400 Bad Request` (input salah) | `401 Unauthorized` (belum login) | `403 Forbidden` (tidak punya hak) | `404 Not Found` | `409 Conflict` | `429 Too Many Requests` | `500 Internal Server Error`.

---

## 3. Arsitektur 3 Lapisan di Dalam Server (*Backend Code Design*)

Jangan menulis validasi form, aturan diskon, dan query SQL di dalam satu fungsi route! Pisahkan menjadi 3 tanggung jawab:

```text
[Controller = Kasir/Resepsionis]  ──▶ baca permintaan HTTP, cek format input, kirim status code
        │
        ▼
[Service = Kepala Koki]           ──▶ jalankan aturan bisnis murni (tidak tahu menahu soal HTTP!)
        │
        ▼
[Repository = Staf Gudang]        ──▶ ambil & simpan data ke PostgreSQL dengan SQL aman
```

**Kenapa harus dipisah?** Kalau logika diskon & validasi ada di `Service` (tanpa menyentuh objek `req`/`res`), logika itu bisa dites super cepat dengan *unit test* dan bisa dipanggil ulang oleh antrean background maupun CLI!

---

## 4. Keamanan Transaksi Ulang: Idempotency Key (Pola Stripe)

`GET` aman diulang 10 kali, tapi **`POST /bayar` bisa memotong saldo 2 kali** jika internet user putus persis setelah server memproses pembayaran dan aplikasi melakukan *retry*!
**Solusi industri:** Wajibkan client mengirim header unik `Idempotency-Key: <uuid>`, simpan hasil pertamanya di database secara atomik, dan kembalikan hasil yang sama jika kunci identik dikirim ulang.

---

## 5. Sumber & Lisensi

- *Pola struktur & REST:* `nodebestpractices` (`CC-BY-SA-4.0`), `skills-for-antigravity` (`Apache-2.0`), Stripe Idempotency Docs (`Reference Only`).
- *Penjelasan dasar API & contoh:* Engineering Academy (`MIT`).
