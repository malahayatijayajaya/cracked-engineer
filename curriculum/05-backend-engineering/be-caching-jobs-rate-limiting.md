# Apa Itu Caching? Cache, Background Jobs & Rate Limiting (`be-caching-jobs-rate-limiting`)

- **ID Topik:** `be-caching-jobs-rate-limiting` | **Domain:** `05-backend-engineering` | **Tier:** Intermediate (Tier 3)
- **Prasyarat:** `be-auth-validation-error-handling`, `db-indexing-and-query-optimization`, `cs-data-structures-hash-tables`

---

## 1. Tujuan Belajar

1. **Mengerti dari Nol Apa Itu Caching:** Paham kenapa menyimpan salinan data sementara di memori cepat (RAM/Redis) membuat aplikasi jauh lebih gesit, lengkap dengan konsep *Cache Hit*, *Cache Miss*, dan *TTL*.
2. **Pola Cache Aman:** Mengerti pola **Cache-Aside**, risiko data basi (*stale data*), dan cara mencegah **Cache Stampede**.
3. **Menjaga Server Tetap Responsif:** Memindahkan tugas lambat ke **Background Jobs + DLQ** dan membatasi lalu lintas dengan **Rate Limiting** (`HTTP 429`).

---

## 2. Apa Itu Caching? (Analogi Meja Kerja vs Gudang Arsip)

Bayangkan kamu bekerja sebagai petugas informasi yang setiap 5 menit ditanya: *"Apa saja 10 produk terlaris hari ini?"*
- **Tanpa Cache:** Setiap kali ada yang bertanya, kamu berjalan ke gudang arsip belakang (**Database di Disk**), menghitung ulang semua catatan penjualan, lalu kembali. Jika `10.000` orang bertanya bersamaan, jalan ke gudang langsung macet total!
- **Dengan Cache:** Kamu menaruh salinan jawaban tersebut di kertas tempel di **atas meja kerjamu (RAM / Redis)** yang aksesnya ribuan kali lebih cepat:
  - **Cache Hit:** Jawaban sudah ada di meja -> langsung jawab dalam `< 1 ms`!
  - **Cache Miss:** Belum ada di meja (atau kertasnya sudah kedaluwarsa) -> ambil ke gudang DB, taruh salinan baru di meja, lalu jawab.
  - **TTL (*Time-To-Live*):** Tanggal kedaluwarsa kertas tempel (misal `60 detik`) agar data tidak basi selamanya saat produk berubah.

---

## 3. Urutan Optimasi & Perlindungan Produksi (Jangan Terbalik!)

1. **Perbaiki Query & Index SQL Dulu:** Jangan memasang Redis hanya untuk menutupi query tanpa index yang lemot!
2. **Cache-Aside dengan TTL + Jitter Acak:** Tambahkan variasi waktu acak (`+/- 15%`) agar `10.000` kunci cache tidak kedaluwarsa pada detik yang sama dan menyerbu database bersamaan (**Cache Stampede**).
3. **Pindahkan Tugas Lambat ke Background Worker:** Mengirim email, membuat PDF, atau memanggil API pihak ketiga sebaiknya masuk antrean (*Job Queue*) sehingga user langsung mendapat balasan HTTP cepat (`202 Accepted`), lengkap dengan *retry* dan **Dead-Letter Queue (DLQ)** untuk tugas yang gagal permanen.
4. **Rate Limiting di Pintu Masuk:** Batasi percobaan login gagal per IP dan jumlah request API per user/tenant agar server tidak tumbang oleh spam atau serangan brute-force, dengan balasan `429 Too Many Requests` + header `Retry-After`.

---

## 4. Sumber & Lisensi

- *Pola caching, queue & node:* `donnemartin/system-design-primer` (`CC-BY-4.0`), `skills-for-antigravity` (`Apache-2.0`), `nodebestpractices` (`CC-BY-SA-4.0`).
- *Penjelasan dasar caching & analogi:* Engineering Academy (`MIT`).
