# Dasar Pengujian Kode: Unit Testing & Pola AAA

- **ID Topik:** `testing-fundamentals-unit` | **Domain:** `08-testing` | **Tier:** Core (Tier 1)
- **Prasyarat:** `prog-oop-fp-modules`, `devops-linux-cli-git`

---

## 1. Tujuan Belajar

1. **Paham Konsep:** Mengerti kenapa menguji kode hanya dengan "klik-klik manual di browser" berbahaya saat aplikasi makin besar.
2. **Praktik:** Menulis unit test deterministik menggunakan `node --test` (bawaan Node.js tanpa install library tambahan!) atau `unittest`/`pytest` di Python dengan pola **AAA**.
3. **Kebiasaan Baik:** Menguji kasus normal (*happy path*), batas pinggir (*edge cases*: `0`, kosong, negatif), dan pesan error.

---

## 2. Analogi Quality Control Pabrik

Bayangkan merakit mobil dengan 500 komponen. Kalau tidak dites per komponen sebelum dipasang, ketika mobil tidak mau jalan kamu harus membongkar semuanya!
**Unit Test** adalah mesin pengecek otomatis berkecepatan milidetik yang membuktikan fungsi kecilmu bekerja benar setiap kali kamu mengubah kode.

### Pola 3 Langkah AAA (*Arrange — Act — Assert*)
1. **Arrange (Siapkan):** Siapkan bahan input tes.
2. **Act (Jalankan):** Panggil fungsi yang ingin diuji.
3. **Assert (Periksa):** Pastikan hasilnya persis sama dengan yang diharapkan!

---

## 3. Contoh Langsung Jalan (`node --test`, Zero Dependency)

```js
import test from "node:test";
import assert from "node:assert/strict";

function hitungDiskon(hargaRupiah, persen) {
  if (hargaRupiah < 0 || persen < 0 || persen > 100) {
    throw new RangeError("Input tidak valid");
  }
  return hargaRupiah - Math.floor((hargaRupiah * persen) / 100);
}

test("hitungDiskon memberi potongan benar dan menolak persentase di atas 100", () => {
  // Arrange + Act + Assert
  assert.equal(hitungDiskon(10000, 0), 10000);
  assert.equal(hitungDiskon(10000, 20), 8000);
  assert.throws(() => hitungDiskon(10000, 120), RangeError);
});
```

---

## 4. Sumber & Lisensi

- *Standar anatomi test:* `goldbergyoni/javascript-testing-best-practices` (`MIT`) & `coding-interview-university` (`CC-BY-SA-4.0`).
- *Analogi & contoh `node:test`:* Engineering Academy (`MIT`).
