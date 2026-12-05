# Dasar Pemrograman: Variabel, Looping, Fungsi & Syntax Bersih (`prog-fundamentals-core`)

- **ID Topik:** `prog-fundamentals-core` | **Domain:** `02-programming` | **Tier:** Foundational (Tier 1)
- **Prasyarat:** Disarankan paham [Cara Berpikir Sistematis](file:///c:/Engineering%20Academy/curriculum/02-programming/prog-systematic-thinking.md) (dan baca [Tier 0 Mulai dari Nol](file:///c:/Engineering%20Academy/docs/onboarding/start-here-zero-to-one.md) jika baru pertama kali menyentuh kode)
- **Latihan Terkait:** [01-js-basics.js](file:///c:/Engineering%20Academy/exercises/starter/tier-1/01-js-basics.js) & [03-python-basics.py](file:///c:/Engineering%20Academy/exercises/starter/tier-1/03-python-basics.py)

---

## 1. Tujuan Belajar

1. **Mengerti dari Nol:** Paham apa itu **variabel**, **tipe data**, **percabangan**, cara **looping** bekerja langkah demi langkah, dan cara **fungsi** mengembalikan hasil.
2. **Menulis Syntax yang Bagus:** Mengerti perbedaan kode yang "sekadar jalan" vs kode yang bersih, mudah dibaca orang lain, dan aman dari bug sepele.
3. **Hindari Jebakan Pemula:** Mengerti perbedaan nilai (*value*) vs referensi (*reference*) serta jebakan klasik (`==` di JS, argumen default list `[]` di Python).

---

## 2. Apa Itu Variabel & Tipe Data? (Analogi Kotak Berlabel)

Program komputer pada dasarnya cuma melakukan tiga hal: **menerima data -> menyimpan/mengolahnya -> mengeluarkan hasil**.

- **Variabel** adalah **kotak berlabel di memori komputer** untuk menyimpan satu nilai supaya bisa dipakai lagi nanti.
  - Di JavaScript modern: pakai **`const`** secara default (isi kotak tidak boleh diganti ulang—paling aman!), dan pakai **`let`** hanya jika nilainya memang wajib berubah (misal penghitung skor). Hindari `var`.
  - Di Python: cukup tulis `nama = "Sari"`.
- **4 Tipe Data Dasar yang Wajib Kamu Kenal:**
  1. **`String` (Teks):** Selalu dibungkus tanda kutip (`"Halo"`, `'Budi'`). `"10"` adalah teks, **bukan** angka!
  2. **`Number` / `int` / `float` (Angka):** Bisa dihitung (`25`, `3.14`, `-10`).
  3. **`Boolean` (Saklar Ya/Tidak):** Hanya punya dua nilai: `true`/`false` (JS) atau `True`/`False` (Python).
  4. **`null` / `undefined` (`None` di Python):** Penanda bahwa kotak tersebut sengaja kosong atau belum diisi.

```js
const namaProduk = "Buku Catatan"; // String: tidak berubah
let stok = 10;                      // Number: bisa berkurang saat dibeli
const masihTersedia = stok > 0;     // Boolean: bernilai true
stok = stok - 2;                    // Sekarang stok bernilai 8
```

---

## 3. Percabangan (`if / else`) — Membuat Program Mengambil Keputusan

Komputer membaca kode dari atas ke bawah. Dengan `if / else`, program bisa memilih jalur berbeda berdasarkan kondisi (`true` atau `false`):

```js
const umur = 16;

if (umur >= 17) {
  console.log("Boleh membuat SIM");
} else {
  console.log("Belum cukup umur");
}
```

> **Aturan Syntax Penting di JS:** Selalu pakai **`===`** (*strict equality*), bukan `==`. Karena `"5" == 5` dianggap benar di JS dan sering memicu bug tersembunyi, sedangkan `"5" === 5` tegas bernilai `false`!

---

## 4. Bagaimana `Looping` Sebenarnya Bekerja? (Meja Pelacakan Step-by-Step)

Bayangkan kamu harus menyapa `1.000` pengguna atau menjumlahkan `50` item di keranjang belanja. Menulis baris yang sama `50` kali jelas tidak masuk akal. **Looping (perulangan)** menyuruh komputer mengulang blok kode yang sama selama syarat tertentu masih terpenuhi.

### Bedah Cara Kerja `for` Loop
Perhatikan kode penjumlahan angka `1 + 2 + 3` ini:

```js
let total = 0;

for (let i = 1; i <= 3; i += 1) {
  total = total + i;
}
console.log(total); // Hasil: 6
```

Mari lihat apa yang sebenarnya terjadi di memori komputer putaran demi putaran (*Trace Table*):

| Putaran | Nilai `i` | Syarat `i <= 3`? | Aksi `total = total + i` | Nilai `total` Baru | Update `i += 1` |
| :---: | :---: | :---: | :--- | :---: | :---: |
| Awal | `1` | `true` (`1 <= 3`) | `0 + 1` | `1` | jadi `2` |
| Ke-2 | `2` | `true` (`2 <= 3`) | `1 + 2` | `3` | jadi `3` |
| Ke-3 | `3` | `true` (`3 <= 3`) | `3 + 3` | `6` | jadi `4` |
| Berhenti | `4` | **`false`** (`4 <= 3` salah!) | *Keluar dari loop* | `6` | - |

- **Pakai `for`** ketika kamu tahu jumlah putaran atau sedang menyusuri isi daftar (*array/list*).
- **Pakai `while`** ketika kamu mengulang sampai suatu kondisi berhenti terjadi (misal: *"ulangi minta password sampai benar atau percobaan habis"*).
- **Waspada 2 Bug Klasik Loop:** *Infinite loop* (syarat tidak pernah jadi `false`, program macet selamanya) dan *Off-by-one* (salah menulis `<` vs `<=`).

---

## 5. Function: Resep Mini dengan `Input -> Process -> Output`

**Function** membungkus logika agar bisa dipakai berulang kali dan diuji otomatis.
- **`return` vs `console.log`:** `console.log()` hanya mencetak tulisan ke layar untuk dilihat manusia (nilainya hilang setelah dicetak). **`return`** mengembalikan hasil nyata supaya bisa disimpan ke variabel lain, dihitung ulang, atau diuji oleh *unit test*!

```js
// BAIK: Menggunakan guard clause (tolak input salah di baris awal) + return nilai nyata
export function hitungDiskon(harga, persen) {
  if (harga < 0 || persen < 0 || persen > 100) {
    throw new Error("Input harga atau diskon tidak valid");
  }
  const potongan = Math.floor((harga * persen) / 100);
  return harga - potongan;
}
```

---

## 6. Cara Menulis Syntax yang Bagus (Clean Syntax Checklist)

Kode dibaca manusia jauh lebih sering daripada ditulis! Terapkan 4 aturan ini sejak hari pertama:
1. **Nama Bermakna:** Tulis `hargaSetelahDiskon`, bukan `x` atau `tmp2`. Nama fungsi diawali kata kerja (`hitungTotal`, `validasiEmail`).
2. **Early Return (*Guard Clause*):** Cek error atau kondisi kosong di paling atas fungsi dan langsung `return`/`throw`, jangan menumpuk `if` bersarang 4 tingkat (*arrow code*).
3. **Hindari *Magic Numbers*:** Tulis `const BATAS_MAKSIMAL_LOGIN = 5;`, jangan langsung `if (coba > 5)` tanpa penjelasan arti angka `5`.
4. **Satu Fungsi, Satu Tugas:** Kalau fungsi sudah lewat ~25–30 baris dan mengerjakan 3 hal berbeda, pecah menjadi fungsi-fungsi pembantu kecil.

### Jebakan Python & Scope Penting
```python
# BAIK: Jangan pernah pakai list kosong `items=[]` sebagai default parameter di Python!
# Karena list tersebut akan dipakai bersama-sama di semua pemanggilan berikutnya.
def tambah_tag(tag: str, items: list[str] | None = None) -> list[str]:
    if not tag.strip():
        return list(items) if items is not None else []
    hasil = list(items) if items is not None else []
    hasil.append(tag.strip())
    return hasil
```

---

## 7. Sumber & Lisensi

- *Latihan dasar Python & JS:* `trekhleb/learn-python` (`MIT`) & `InferHaven/agent-skills` (`codetrain`, `Apache-2.0`).
- *Standar syntax bersih:* `ryanmcdermott/clean-code-javascript` (`MIT`) & `zedr/clean-code-python` (`MIT`).
- *Penjelasan & trace table pemula:* Engineering Academy (`MIT`).
