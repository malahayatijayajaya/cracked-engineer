# NoSQL, Redis, Full-Text Search & Migrasi Skema Zero-Downtime (`db-nosql-search-migrations`)

- **ID Topik:** `db-nosql-search-migrations` | **Domain:** `03-database-engineering` | **Tier:** Intermediate (Tier 2–3)
- **Prasyarat:** `db-relational-sql-design` (terkait erat dengan [ADR-002](file:///c:/Engineering%20Academy/docs/decisions/ADR-002-sql-vs-nosql-data-modeling.md))

---

## 1. Tujuan Belajar

1. **Paham Pilihan Storage:** Membedakan kapan tetap memakai **PostgreSQL** (`SQL` + `JSONB` + `GIN`), kapan memakai **Redis** (Key-Value cepat), dan kapan butuh mesin pencarian khusus.
2. **Migrasi Tanpa Matikan Server:** Menguasai pola **Expand-and-Contract** agar perubahan tabel tidak menjatuhkan aplikasi yang sedang melayani user.
3. **Hindari Table Lock:** Tahu kenapa `ALTER TABLE` atau `CREATE INDEX` sembarangan bisa mengunci seluruh tabel produksi.

---

## 2. Kapan Keluar dari Tabel Relasional Biasa?

| Kebutuhan | Pilihan Tepat | Alasannya |
| :--- | :--- | :--- |
| Data transaksi, relasi user/order | **PostgreSQL (Relational)** | Butuh transaksi ACID, Foreign Key, & query fleksibel. |
| Atribut produk beda-beda per kategori | **PostgreSQL `JSONB` + `GIN Index`** | Dapat fleksibilitas dokumen tanpa menambah database baru! |
| Cache sementara, sesi, *rate limiter* | **Redis (Key-Value in-memory)** | Baca/tulis mikrodetik & punya masa kedaluwarsa otomatis (`TTL`). |
| Pencarian teks ratusan juta dokumen | **Full-Text Search Engine** | Butuh ranking relevansi, toleransi typo, & pembobotan kata. |

---

## 3. Pola *Expand-and-Contract* (Jangan Rename Kolom Langsung!)

Bayangkan mengganti nama kolom `nama` menjadi `nama_lengkap` di sistem yang punya 2 juta user:
- **SALAH (Langsung Rename):** Server versi lama masih mengirim query `SELECT nama ...` -> aplikasi langsung error `500` saat deploy berjalan!
- **BENAR (3 Tahap Aman):**
  1. **Expand:** Tambah kolom baru `nama_lengkap` (boleh `NULL` dulu), dan buat kode baru menulis ke **keduanya** (`nama` dan `nama_lengkap`).
  2. **Backfill:** Salin data lama `nama` -> `nama_lengkap` secara bertahap (per batch kecil, bukan sekaligus agar DB tidak macet).
  3. **Contract:** Setelah seluruh server membaca `nama_lengkap` dan data terisi penuh, barulah hapus kolom `nama`.

---

## 4. Sumber & Lisensi

- *Konsep NoSQL & trade-off:* `system-design-primer` (`CC-BY-4.0`) & `learn-postgresql` (`MIT`).
- *Aturan migrasi aman:* `skills-for-antigravity` (`Apache-2.0`) & Stripe Engineering (`Reference Only`); sintesis oleh Engineering Academy (`MIT`).
