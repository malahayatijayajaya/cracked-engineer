# Pemrograman Asinkron, Promise, Async/Await & Event Loop (`prog-async-concurrency-patterns`)

- **ID Topik:** `prog-async-concurrency-patterns` | **Domain:** `02-programming` | **Tier:** Core (Tier 1–2 Jembatan)
- **Prasyarat:** `prog-oop-fp-modules`

---

## 1. Tujuan Belajar

1. **Paham Konsep:** Mengerti kenapa membaca file atau memanggil API tidak boleh membekukan seluruh aplikasi, dan bagaimana **Event Loop** mengaturnya.
2. **Praktik `async/await`:** Menulis kode asinkron yang bersih dengan `try/catch`, `Promise.all`, dan batas waktu (*timeout*).
3. **Hindari Jebakan Performa:** Menghindari *sequential waterfall* (`await` berurutan di dalam loop padahal bisa paralel) serta tidak memblokir *main thread* dengan komputasi berat.

---

## 2. Analogi Pelayan Restoran (Synchronous vs Asynchronous)

- **Synchronous (*Menunggu di Depan Kompor*):** Pelayan menerima pesanan meja 1, lalu berdiri bengong 10 menit di dapur sampai nasi goreng matang sebelum melayani meja 2. Semua tamu antre macet!
- **Asynchronous (*Event Loop*):** Pelayan menaruh tiket pesanan ke dapur (*Promise*), lanjut melayani meja 2 & 3. Saat dapur membunyikan bel (*selesai*), pelayan mengambil makanan dan mengantarkannya ke meja 1.

```text
[Call Stack] ──▶ jalankan kode sinkron baris demi baris
     │ (jika ada fetch/timer/query DB)
     ▼
[Background I/O] ──▶ selesai ──▶ [Microtask Queue (Promise)] ──▶ [Event Loop] kembali ke Call Stack
```

---

## 3. Contoh Penting: Waterfall vs Paralel & Timeout

```js
// LAMBAT (Waterfall): total waktu = T1 + T2
const user = await ambilUser(id);
const pesanan = await ambilPesanan(id);

// CEPAT (Paralel): total waktu = max(T1, T2)
const [userCepat, pesananCepat] = await Promise.all([
  ambilUser(id),
  ambilPesanan(id),
]);

// AMAN: Pasang timeout agar aplikasi tidak menggantung selamanya jika server tujuan macet
const res = await fetch("https://api.contoh.test/data", {
  signal: AbortSignal.timeout(3000),
});
```

### Jebakan Umum yang Wajib Dihindari
1. **`async/await` Tidak Mengubah Tugas CPU Berat Jadi Paralel:** Menghitung 100 juta perulangan di dalam fungsi `async` tetap membekukan *Event Loop* JS dan membuat semua request lain antre!
2. **Lupa `try/catch` atau `Promise.allSettled`:** Di `Promise.all`, jika 1 request gagal, seluruh hasil dibatalkan. Gunakan `Promise.allSettled` jika ingin tetap memproses hasil yang sukses.

---

## 4. Sumber & Lisensi

- *Konsep Event Loop & Promises:* `leonardomso/33-js-concepts` (`MIT`).
- *Analogi & pola produksi:* Engineering Academy (`MIT`).
