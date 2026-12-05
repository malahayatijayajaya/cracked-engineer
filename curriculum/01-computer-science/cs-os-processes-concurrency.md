# Sistem Operasi: Process, Thread & Concurrency

- **ID Topik:** `cs-os-processes-concurrency` | **Domain:** `01-computer-science` | **Tier:** Intermediate (Tier 2)
- **Prasyarat:** `cs-architecture-memory-basics`, `cs-data-structures-linear`

---

## 1. Tujuan Belajar

1. **Paham Konsep:** Membedakan **Process**, **Thread**, *Virtual Memory*, serta beda **Async Event Loop** (Node.js / Python `asyncio`) vs **Multi-Thread/Multi-Process**.
2. **Analisis:** Menangkap **Race Condition** (balapan ubah data bersamaan) dan **Deadlock** (saling tunggu selamanya).
3. **Insting Architect:** Menerapkan *Little's Law* untuk membatasi *connection pool* agar server tidak tumbang saat traffic tinggi.

---

## 2. Analogi Dapur Restoran: Process vs Thread vs Event Loop

- **Process = Dapur Terpisah:** Tiap dapur punya kulkas dan kompor sendiri (*isolated virtual memory*). Kalau 1 dapur meledak/crash, dapur lain tetap aman, tapi butuh biaya besar menyalin bahan antar dapur.
- **Thread = Banyak Koki di 1 Dapur:** Mereka berbagi kulkas yang sama (*shared memory*). Komunikasi super cepat, **tapi bahaya kalau dua koki mengambil telur terakhir bersamaan tanpa antre kunci (*Mutex / Lock*)** -> terjadi *Race Condition*!
- **Async Event Loop (Node.js / Python `asyncio`) = 1 Koki Super Lincah:** Koki menaruh panci di kompor (`query database`), dan **selama air mendidih ia langsung memotong sayur pesanan lain**—bukan diam melamun menunggu air! Sangat hemat untuk `I/O` (HTTP/DB), **tetapi macet total** jika kamu menyuruh koki itu menghitung rumus berat (*CPU-bound*) di jalur utama!

---

## 3. Contoh Aman Anti-Deadlock (Kunci Selalu Diurutkan)

Deadlock terjadi jika Thread 1 mengunci A lalu menunggu B, sementara Thread 2 mengunci B lalu menunggu A. Solusi paling sederhana: **selalu kunci dari ID terkecil terlebih dahulu!**

```python
import threading

def transfer_aman(kunci_akun: dict[int, threading.Lock], dari: int, ke: int) -> None:
    pertama, kedua = sorted((dari, ke))
    with kunci_akun[pertama]:
        with kunci_akun[kedua]:
            pass  # Aman dari deadlock walau ada transfer arah sebaliknya di waktu sama
```

---

## 4. Jembatan ke Dunia Software Architect

- **Database MVCC (`db-transactions-acid-postgresql`):** PostgreSQL memakai MVCC agar pembaca data tidak memblokir penulis data, sementara update baris yang sama tunduk pada aturan deadlock yang identik (`40P01`).
- **Rumus Little ($L = \lambda \times W$):** Jika query database mendadak melambat `10x` ($W$ naik `10x`), jumlah request yang menumpuk di memori ($L$) ikut meledak `10x`! Selalu pasang batas *timeout* dan *pool size*.

---

## 5. Sumber & Lisensi

- *Rujukan OS:* `coding-interview-university` (`CC-BY-SA-4.0`) & `ossu/computer-science` (`MIT`).
- *Analogi & kode:* Engineering Academy (`MIT`).
