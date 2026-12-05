# Dasar Database, SQL & Database Design dari Nol (`db-relational-sql-design`)

- **ID Topik:** `db-relational-sql-design` | **Domain:** `03-database-engineering` | **Tier:** Core (Tier 2)
- **Prasyarat:** `prog-language-data-structures`

---

## 1. Tujuan Belajar

1. **Mengerti dari Nol:** Paham apa itu **Database**, **Tabel**, **Baris (*Row/Record*)**, **Kolom (*Column/Field*)**, dan tipe data tanpa bingung.
2. **Mampu Merancang Database (*Database Design*):** Bisa mengubah cerita bisnis menjadi tabel-tabel terhubung (`1-to-1`, `1-to-Many`, `Many-to-Many`), *Primary Key*, *Foreign Key*, dan normalisasi `1NF–3NF`.
3. **Menulis SQL Dasar hingga Analitik:** Menguasai `SELECT`, `WHERE`, `JOIN`, `GROUP BY`, *constraints* keamanan data, serta **CTE** & **Window Function**.

---

## 2. Apa Itu Database, Tabel, Baris, dan Kolom? (Analogi Lemari Arsip / Excel)

Ketika kamu mematikan program JavaScript atau Python, semua nilai di dalam **variabel** RAM langsung hilang! **Database** adalah gudang penyimpanan permanen di disk yang rapi, super cepat dicari, dan aman dipakai ratusan pengguna secara bersamaan.

Di dalam **Database Relasional (seperti PostgreSQL)**, data disimpan dalam **Tabel** yang bentuknya persis seperti satu *sheet* Excel:
- **Tabel (`users`):** Satu topik data (misal: daftar pengguna).
- **Kolom (*Column / Field*):** Sifat atau atribut yang dicatat untuk setiap item (`id`, `nama`, `email`, `umur`) beserta **tipe datanya** (`BIGINT`, `TEXT`, `INT`, `TIMESTAMPTZ`).
- **Baris (*Row / Record*):** Satu entri data nyata (misal: satu orang bernama Budi).

```text
Tabel: users
+----+------------+-------------------+---------------+
| id | nama       | email             | created_at    |  <-- KOLOM (atribut/struktur)
+----+------------+-------------------+---------------+
|  1 | Sari Dewi  | sari@mail.test    | 2026-12-01    |  <-- BARIS ke-1 (1 record user)
|  2 | Budi Sant. | budi@mail.test    | 2026-12-02    |  <-- BARIS ke-2 (1 record user)
+----+------------+-------------------+---------------+
  ▲
  Primary Key (kartu KTP unik: tidak boleh kosong & tidak boleh kembar!)
```

---

## 3. Cara Merancang Database (*Database Design Step-by-Step*)

Jangan langsung mengetik `CREATE TABLE` sebelum merancang! Ikuti 4 langkah ini setiap membangun fitur baru:

### Langkah 1: Temukan Entitas (Kata Benda Utama) & Kunci Unik
Misal untuk aplikasi **Toko Online**: kita punya `customers` (pelanggan), `orders` (pesanan), dan `products` (produk).
- Setiap tabel wajib punya **Primary Key (`PK`)** — identitas unik yang tidak pernah berubah (biasanya kolom `id`).
- Untuk menghubungkan tabel satu ke tabel lain, kita menyimpan `PK` tabel induk sebagai **Foreign Key (`FK`)** di tabel anak (contoh: `orders.customer_id` menunjuk ke `customers.id`).

### Langkah 2: Tentukan Jenis Relasi Antar Tabel
1. **One-to-One (`1:1`):** Satu user punya satu profil detail (`users` <-> `user_profiles`).
2. **One-to-Many (`1:N` — paling sering!):** Satu `customer` bisa punya banyak `orders`, tetapi satu `order` hanya milik satu `customer`. **Aturan:** Taruh `Foreign Key` (`customer_id`) di sisi "Banyak" (`orders`).
3. **Many-to-Many (`M:N`):** Satu `order` bisa berisi banyak `products`, dan satu `product` bisa muncul di banyak `orders`! **Aturan:** Buat **tabel perantara (*Junction Table*)** bernama `order_items` yang menyimpan `(order_id, product_id, qty, harga_saat_beli)`.

```text
[customers] 1 ──────< N [orders] 1 ──────< N [order_items] N >────── 1 [products]
(id PK)                 (id PK)               (order_id FK)            (id PK)
                        (customer_id FK)      (product_id FK)
```

### Langkah 3: Normalisasi (`1NF -> 3NF`) — Mencegah Data Kembar & Kacau
- **1NF:** Satu sel hanya menyimpan **1 nilai** (jangan tulis `"Buku, Pulpen"` dalam 1 kolom teks!).
- **2NF & 3NF:** Jangan simpan data profil pelanggan (`alamat_customer`) berulang-ulang di setiap baris tabel `orders`. Simpan alamat di `customers` saja; kalau alamat berubah, cukup ubah di `1` baris! *(Pengecualian bisnis penting: `harga_saat_beli` tetap disalin ke `order_items` supaya riwayat nota lama tidak berubah saat harga produk naik besok!)*

---

## 4. Perintah Dasar SQL (CRUD + JOIN + Aturan Ketat)

```sql
-- 1. Membuat tabel dengan penjaga keamanan di level database (Constraints)
CREATE TABLE customers (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nama TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE
);

CREATE TABLE orders (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  customer_id BIGINT NOT NULL REFERENCES customers(id) ON DELETE RESTRICT,
  total_rp INT NOT NULL CHECK (total_rp >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Membaca & menggabungkan 2 tabel (JOIN)
SELECT o.id AS order_id, c.nama, o.total_rp
FROM orders o
INNER JOIN customers c ON c.id = o.customer_id
WHERE o.total_rp >= 50000
ORDER BY o.created_at DESC;

-- 3. Mengambil 3 transaksi terbaru untuk SETIAP customer (CTE + Window Function)
WITH urut AS (
  SELECT id, customer_id, total_rp,
         ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY created_at DESC) AS nomor
  FROM orders
)
SELECT id, customer_id, total_rp FROM urut WHERE nomor <= 3;
```

**Aturan Emas:** Selalu taruh validasi inti (`NOT NULL`, `UNIQUE`, `CHECK`, `REFERENCES`) di **database**, bukan cuma di kode aplikasi! Dan pahami SQL mentah dulu sebelum memakai ORM ([ADR-004](file:///c:/Engineering%20Academy/docs/decisions/ADR-004-orm-vs-raw-sql-and-query-builders.md)) serta alasan memakai SQL secara default ([ADR-002](file:///c:/Engineering%20Academy/docs/decisions/ADR-002-sql-vs-nosql-data-modeling.md)).

---

## 5. Sumber & Lisensi

- *Latihan SQL & PostgreSQL:* `fahimahammed/learn-postgresql` (`MIT`) & `skills-for-antigravity` (`Apache-2.0`).
- *Penjelasan dasar tabel, desain relasi & contoh:* Engineering Academy (`MIT`).
