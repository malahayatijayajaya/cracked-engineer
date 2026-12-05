# Kenapa Database Jadi Lambat? Index B-Tree, `EXPLAIN` & Optimasi Query (`db-indexing-and-query-optimization`)

- **ID Topik:** `db-indexing-and-query-optimization` | **Domain:** `03-database-engineering` | **Tier:** Intermediate (Tier 2)
- **Prasyarat:** `db-relational-sql-design`, `cs-recursion-and-trees`, `cs-data-structures-hash-tables`

---

## 1. Tujuan Belajar

1. **Paham Masalahnya Dulu:** Mengerti kenapa tabel yang awalnya ngebut saat berisi `100` baris mendadak lemot saat berisi `5 juta` baris.
2. **Mengerti Apa Itu Index:** Menghubungkan konsep daftar isi buku (dan struktur **B-Tree** / **Hash**) langsung ke cara kerja PostgreSQL.
3. **Praktik Diagnostik & Tuning:** Membaca `EXPLAIN (ANALYZE, BUFFERS)`, menyusun urutan *Composite Index*, dan mengganti `OFFSET` yang lambat dengan *Keyset Pagination*.

---

## 2. Kenapa Query Bisa Lambat & Apa Itu Index? (Analogi Daftar Isi Buku)

Bayangkan kamu mencari kata `"PostgreSQL"` di buku tebal berisi `1.000` halaman **tanpa daftar isi**. Mau tidak mau kamu harus membuka halaman `1, 2, 3...` sampai halaman `1.000`. Di database, ini disebut **Sequential Scan (`Seq Scan`)**—membaca setiap baris satu per satu dari disk!

**Index** adalah **daftar isi terurut** yang disimpan database di samping tabel utama:
- Daftar isi mencatat: `"budi@mail.com" -> ada di halaman disk #412`.
- Dengan struktur **B-Tree**, mencari 1 baris dari **10 juta data** tidak butuh 10 juta langkah, melainkan cukup sekitar **`3–4` lompatan**!
- **Trade-off Index (Tidak Gratis!):** Index mempercepat baca (`SELECT`), tetapi membuat tulis (`INSERT`/`UPDATE`/`DELETE`) sedikit lebih lambat dan memakan ruang disk karena daftar isi harus ikut diperbarui setiap data berubah. Jadi buatlah index hanya pada kolom yang sering dicari/di-`JOIN`/diurutkan!

---

## 3. Tiga Aturan Praktis Indexing PostgreSQL

1. **Urutan Composite Index (`Equality -> Sort -> Range`):**
   Untuk query `WHERE tenant_id = $1 AND status = 'paid' ORDER BY created_at DESC`, buat index `(tenant_id, status, created_at DESC)`. Kolom yang memakai `=` ditaruh paling depan!
2. **Jangan Bungkus Kolom Terindex dengan Fungsi:**
   Menulis `WHERE LOWER(email) = 'budi@mail.com'` atau `WHERE DATE(created_at) = '2026-12-03'` membuat index normal pada `email` / `created_at` gagal dipakai! Gunakan rentang waktu (`created_at >= '2026-12-03' AND created_at < '2026-12-04'`) atau *expression index*.
3. **Jangan Pakai `OFFSET 100000` untuk Halaman Belakang:**
   `OFFSET 100000` tetap memaksa database membaca dan membuang `100.000` baris pertama! Gunakan **Keyset Cursor Pagination** (`WHERE (created_at, id) < ($cursor_time, $cursor_id)`).

---

## 4. Contoh Diagnostik & Keyset Pagination

```sql
-- Cek apakah PostgreSQL memakai Index Scan atau malah Seq Scan:
EXPLAIN (ANALYZE, BUFFERS)
SELECT id, created_at FROM orders
WHERE tenant_id = $1 AND (created_at, id) < ($2, $3)
ORDER BY created_at DESC, id DESC
LIMIT 20;
```

---

## 5. Sumber & Lisensi

- *Latihan & pola PostgreSQL:* `fahimahammed/learn-postgresql` (`MIT`) & `skills-for-antigravity` (`Apache-2.0`).
- *Analogi & contoh:* Engineering Academy (`MIT`).
