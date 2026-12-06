# Tier 2 Labs — Algoritma CS & Internal PostgreSQL

- **Target Modul:** `devops-shell-data-automation`, `cs-math-discrete-probability`, `cs-architecture-memory-basics`, `cs-algorithm-analysis-big-o`, `cs-data-structures-linear`, `cs-data-structures-hash-tables`, `cs-recursion-and-trees`, `cs-algorithms-sorting-graphs-dp`, `cs-os-processes-concurrency`, `db-relational-sql-design`, `db-indexing-and-query-optimization`, `db-transactions-acid-postgresql`, `db-nosql-search-migrations`
- **File Starter Siap Jalan:** [01-ring-buffer.js](starter/tier-2/01-ring-buffer.js) (`node --test exercises/starter/tier-2/01-ring-buffer.test.js`)

---

## Lab 2.0 — Parsing JSON/CSV & Regex Aman (`devops-shell-data-automation`)
- **Tugas:** Buat skrip CLI kecil yang membaca log/CSV transaksi, menyaring baris error dengan Regex sederhana tanpa *nested quantifier* (anti-ReDoS), lalu mengeluarkan ringkasan `JSON` valid dengan *exit code* `0` jika sukses dan `1` jika file tidak ditemukan.

## Lab 2.1 — Ring Buffer & Linear-Probing Hash Table dari Nol (`Stage C`)
- **Starter Terpandu:** Lengkapi `enqueue()` dan `dequeue()` pada [01-ring-buffer.js](starter/tier-2/01-ring-buffer.js) hingga seluruh kasus uji di [01-ring-buffer.test.js](starter/tier-2/01-ring-buffer.test.js) lulus (`PASS`).
- **Tugas Lanjutan:** Bangun `LinearHashTable` (mendukung `set`, `get`, penanda *tombstone* saat hapus, serta pembesaran ukuran di load factor `> 0.65`) di Python atau JS tanpa memakai `Map`/`dict` untuk penyimpanan inti.
- **Verifikasi:** Jalankan tes acak membandingkan seluruh operasi terhadap `Map`/`dict` bawaan.

## Lab 2.2 — Binary Search Monotonik & Kahn DAG Sort (`Stage C -> D`)
- **Tugas:** Selesaikan masalah pencarian kapasitas server minimal memakai *binary search* monotonik, dan implementasikan *topological sort* pendeteksi siklus (`O(V + E)`).
- **Analisis:** Jelaskan kenapa *adjacency list* jauh lebih hemat memori daripada *adjacency matrix* untuk graf ketergantungan modul.

## Lab 2.3 — Normalisasi SQL, Composite Index & `EXPLAIN` (`Stage B -> D`)
- **Tugas:** Pecah tabel pesanan datar yang masih dobel data menjadi `customers`, `orders`, `order_items` berpenjaga `CHECK` & `FOREIGN KEY`, lalu rancang satu *Composite B-Tree Index* untuk `WHERE tenant_id = $1 AND status = 'paid' ORDER BY created_at DESC LIMIT 20` memakai *keyset pagination*.

## Lab 2.4 — Simulasi Race Condition & Transaksi Atomik (`Stage D -> E`)
- **Tugas:** Reproduksi bug saldo minus akibat 2 permintaan paralel di `Read Committed`, lalu perbaiki memakai pengurutan kunci konsisten serta `UPDATE ... WHERE balance_rp >= $1`.

## Lab 2.5 — Rencana Migrasi Expand-and-Contract & Pilihan Storage (`db-nosql-search-migrations`)
- **Tugas:** Susun skenario 3 langkah deploy untuk mengganti kolom `orders.note` menjadi `orders.customer_note` tanpa menjatuhkan server yang sedang berjalan, lalu jelaskan kapan data sebaiknya masuk PostgreSQL (`JSONB`) vs Redis (`TTL`).
