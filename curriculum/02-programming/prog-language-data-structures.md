# Wadah Data Bawaan & Cara Debugging Seperti Detektif

- **ID Topik:** `prog-language-data-structures` | **Domain:** `02-programming` | **Tier:** Core (Tier 1)
- **Prasyarat:** `prog-fundamentals-core`

---

## 1. Tujuan Belajar

1. **Paham Konsep:** Tahu kapan memilih daftar berurutan (`Array`/`list`), pasangan kunci-nilai (`Map`/`dict`), atau himpunan anti-duplikat (`Set`/`set`).
2. **Praktik:** Mengelompokkan data, menghapus duplikat, dan memproses daftar tanpa mengubah data asli.
3. **Kebiasaan Debugging:** Mencari akar masalah error dengan metode ilmiah, bukan menebak-nebak asal ubah kode.

---

## 2. Analogi Wadah Data (Pilih Alat yang Tepat)

| Kebutuhan Sehari-Hari | Analogi | Python | JavaScript |
| :--- | :--- | :--- | :--- |
| **Daftar Antrean / Urutan** | Rak buku bernomor urut `0, 1, 2...` | `list` | `Array` |
| **Data Tetap yang Dikunci** | Koordinat `(lintang, bujur)` yang tak boleh berubah | `tuple` | `Object.freeze(...)` / TypeScript `readonly` |
| **Kamus / Loker Berlabel** | Loker bertuliskan nama `"Budi"` -> ambil isinya instan! | `dict` | `Map` *(lebih aman dari `{}` untuk kunci buatan user)* |
| **Daftar Anti-Kembar** | Daftar hadir acara (satu orang hanya tercatat sekali) | `set` | `Set` |

---

## 3. Contoh Praktis: Menghapus Duplikat & Menghitung Cepat

```js
// Daftar peserta dengan nama ganda
const peserta = ["Andi", "Sari", "Andi", "Budi", "Sari"];

// Pakai Set: otomatis membuang duplikat dalam sekali langkah!
const unik = [...new Set(peserta)];
console.log(unik); // ["Andi", "Sari", "Budi"]
```

---

## 4. 5 Langkah Debugging Seperti Detektif (Jangan Panik Lihat Error Merah!)

1. **Ulangi masalahnya dengan input terkecil:** Jika error muncul saat input 1.000 data, coba tes dengan 2 data saja.
2. **Baca pesan error dari baris teratas *Stack Trace*:** Komputer sebenarnya sudah menunjuk nama file dan nomor baris yang bermasalah.
3. **Periksa isi variabel sebenarnya:** Jangan mengira-ngira isi variabel—cetak dengan `console.log({ variabel })` atau `print(repr(variabel))`.
4. **Buat 1 dugaan yang bisa diuji** sebelum mengedit kode (jangan mengacak 5 baris sekaligus).
5. **Tulis 1 tes otomatis** agar bug yang sama tidak pernah kembali di masa depan.

---

## 5. Sumber & Lisensi

- *Rujukan koleksi Python/JS:* `trekhleb/learn-python` (`MIT`) & `trekhleb/javascript-algorithms` (`MIT`).
- *Analogi & alur debugging:* Engineering Academy (`MIT`).
