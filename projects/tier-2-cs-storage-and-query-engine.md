# Proyek Tier 2 — Mesin Cache LRU & Buku Besar PostgreSQL

- **Domain Terintegrasi:** `01-computer-science` (Big-O, Linear DS, Hash Table, Tree, Concurrency), `03-database-engineering`
- **Prasyarat:** Modul CS & Database Tier 2

## Spesifikasi Bangun Sendiri
1. **Bagian A (Mesin CS):** Bangun **LRU Cache $O(1)$** (kombinasi Hash Table + Doubly Linked List) dan **Prefix Autocomplete Trie** dari nol dengan tes yang memverifikasi kecepatannya.
2. **Bagian B (Ledger PostgreSQL):** Rancang tabel `accounts` dan `ledger_entries` berpenjaga `CHECK`, query riwayat dengan *composite index* & *keyset pagination* (terbukti Index Scan di `EXPLAIN (ANALYZE, BUFFERS)`), serta tes stres `50` transfer paralel tanpa saldo minus.
3. **Refleksi Arsitek:** Tulis penjelasan 1 halaman tentang bagaimana Hash Table, B-Tree, dan urutan kunci anti-deadlock muncul di Bagian A maupun Bagian B.
