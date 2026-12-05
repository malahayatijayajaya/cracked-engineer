# Transaksi, ACID, Isolation Level, PostgreSQL & Backup

- **ID Topik:** `db-transactions-acid-postgresql` | **Domain:** `03-database-engineering` | **Tier:** Intermediate (Tier 2)
- **Prasyarat:** `db-indexing-and-query-optimization`, `cs-os-processes-concurrency`

---

## 1. Tujuan Belajar

1. **Paham Konsep:** Mengerti jaminan **ACID**, catatan anti-hilang **WAL (*Write-Ahead Log*)**, serta bagaimana **MVCC** PostgreSQL melayani pembaca & penulis bersamaan.
2. **Analisis Bahaya:** Menemukan bug *race condition* (saldo minus / kupon dipakai dobel) akibat membaca saldo dulu di kode aplikasi lalu mengupdate secara terpisah.
3. **Operasi Aman:** Menjaga transaksi tetap atomik (`BEGIN...COMMIT`), menghindari deadlock, dan menguji pemulihan backup (*PITR*).

---

## 2. Jebakan Klasik: Saldo Minus saat 2 Request Datang Bersamaan

Jika user klik tombol **"Bayar Rp 100.000"** dua kali dalam 1 milidetik saat saldonya cuma Rp 100.000:
- **Cara Salah (Baca di App -> Cek `if saldo >= 100000` -> Baru `UPDATE`):** Kedua request sama-sama sempat membaca saldo masih Rp 100.000, lalu keduanya memotong -> **saldo jadi minus -100.000!**
- **Cara Benar (Atomik di SQL / `FOR UPDATE`):** Biarkan PostgreSQL mengecek dan memotong dalam **1 perintah atomik** atau mengunci barisnya lebih dulu!

```sql
BEGIN;
UPDATE accounts
SET balance_rp = balance_rp - $1
WHERE id = $2 AND balance_rp >= $1;
-- Pastikan jumlah baris terdampak === 1 sebelum mencatat mutasi & COMMIT!
COMMIT;
```

---

## 3. Aturan Backup Produksi

- *Logical Backup (`pg_dump`):* Bagus untuk migrasi kecil dan arsip harian.
- *Physical WAL Backup (`PITR`):* Memungkinkan memutar ulang waktu ke detik tepat sebelum insiden salah `DELETE`.
- **Backup yang tidak pernah dites restore = belum punya backup!** Selalu latih memulihkan backup ke container kosong secara berkala.

---

## 4. Sumber & Lisensi

- *Pola PostgreSQL & CS internals:* `skills-for-antigravity` (`Apache-2.0`), `ossu/computer-science` (`MIT`), Stripe Engineering (`Reference Only`).
- *Penjelasan & SQL atomik:* Engineering Academy (`MIT`).
