# Code Design & Kerapian Kode: Modul, Error Handling, OOP & Functional Programming (`prog-oop-fp-modules`)

- **ID Topik:** `prog-oop-fp-modules` | **Domain:** `02-programming` | **Tier:** Core (Tier 1)
- **Prasyarat:** `prog-fundamentals-core`

---

## 1. Tujuan Belajar

1. **Dasar Code Design:** Mengerti cara menyusun kode agar mudah diubah, tidak duplikat, dan tidak hancur berantakan ketika fitur bertambah.
2. **Cohesion vs Coupling & DRY:** Paham kapan harus memecah fungsi/modul dan kapan tidak perlu membuat abstraksi berlebihan.
3. **OOP vs Functional Programming & Error Handling:** Memilih gaya desain yang pas (*Composition > Inheritance*) dan membedakan error pengguna dari bug program.

---

## 2. Apa Itu "Code Design" dan Kenapa Kode Bisa Membusuk?

Kode yang bagus bukan kode yang terlihat paling pintar atau paling pendek dalam 1 baris—melainkan **kode yang paling mudah dipahami dan diubah dengan aman 6 bulan lagi**.

### 4 Prinsip Emas Code Design untuk Pemula
1. **Single Responsibility (Satu Tugas per Fungsi/File):** Fungsi `hitungGaji()` cukup menghitung angka gaji—jangan sekalian mengirim email dan mencetak PDF di dalamnya.
2. **High Cohesion, Low Coupling:**
   - **Cohesion Tinggi:** Hal-hal yang saling berkaitan ditaruh dalam satu modul (`billing/` mengurus harga & diskon).
   - **Coupling Rendah:** Antar modul hanya berkomunikasi lewat input/output yang jelas, jadi mengubah bagian `email` tidak merusak bagian `pembayaran`.
3. **DRY (*Don't Repeat Yourself*) secukupnya:** Jika logika validasi yang sama persis muncul berulang kali, ekstrak jadi satu helper. Tapi jangan paksa gabungkan dua hal yang kebetulan mirip sekarang padahal aturan bisnisnya beda!
4. **Pisahkan Otak dari Kabel (*Functional Core, Imperative Shell*):** Taruh logika hitungan murni di fungsi terpisah tanpa menyentuh database/terminal, supaya super mudah dites.

---

## 3. Contoh Refactoring: Kode Berantakan vs Code Design Rapi

### Sebelum (*Semua Dicampur di Satu Fungsi*)
```js
// SULIT DITES: Hitungan diskon, format teks, dan simpan file bercampur!
export function prosesOrder(user, items) {
  let total = 0;
  for (const item of items) {
    total += item.harga * item.qty;
  }
  if (user.vip) total = total * 0.9;
  console.log(`Tagihan ${user.nama}: Rp${total}`);
  // bayangkan di sini juga ada kode simpan ke database...
}
```

### Sesudah (*Terpecah Jelas & Mudah Diuji*)
```js
// 1. Otak murni (bisa dites dalam 1 milidetik tanpa terminal/database)
export function hitungSubtotal(items) {
  return items.reduce((acc, item) => acc + item.harga * item.qty, 0);
}

export function terapkanDiskonVip(total, isVip) {
  return isVip ? Math.floor(total * 0.9) : total;
}

// 2. Koordinator alur (tipis dan mudah dibaca seperti daftar isi!)
export function buatRingkasanOrder(user, items) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error("Keranjang belanja kosong");
  }
  const subtotal = hitungSubtotal(items);
  const totalAkhir = terapkanDiskonVip(subtotal, user.vip);
  return { nama: user.nama, totalAkhir };
}
```

---

## 4. OOP, Composition & Dependency Injection (Analogi Colokan Listrik)

- **Modules (Laci Perkakas):** Simpan file berdasarkan perannya (`calculator.js` untuk logika, `cli.js` untuk tampilan terminal).
- **Composition vs Inheritance:**
  - *Inheritance* (`class Mobil extends Kendaraan`) sering bikin kaku saat aturan berubah.
  - *Composition + Interface* bekerja seperti **colokan listrik standar**: selama pengirim pesan punya method `.kirim(user, teks)`, layanan utama bisa memakai Email, WhatsApp, atau Fake Tester saat pengujian tanpa mengubah kode intinya!

```python
from typing import Protocol

# Kontrak/colokan standar: apa pun pengirimnya asal punya method kirim()
class PengirimPesan(Protocol):
    def kirim(self, id_user: str, pesan: str) -> None: ...

class LayananOrder:
    def __init__(self, pengirim: PengirimPesan) -> None:
        self._pengirim = pengirim  # Dependency Injection: tidak terkunci ke 1 library!

    def selesaikan_order(self, order_id: str, id_user: str) -> None:
        if not order_id:
            raise ValueError("order_id wajib diisi")
        self._pengirim.kirim(id_user, f"Order {order_id} berhasil dikonfirmasi")
```

---

## 5. Dua Jenis Error yang Wajib Dibedakan

1. **Operational Error (Wajar Terjadi di Dunia Nyata):** User salah isi form (`400`), password salah (`401`), koneksi putus. **Solusi:** Tangani rapi dan beri pesan jelas ke user.
2. **Programmer Error (Bug Kode Kita):** Salah akses properti pada `null`/`None`, salah tipe data. **Solusi:** Biarkan error tercatat jelas di log developer dan perbaiki lewat unit test—**jangan pernah** menelan error dengan `catch (e) {}` kosong!

---

## 6. Sumber & Lisensi

- *Standar code design & refactoring:* `ryanmcdermott/clean-code-javascript` (`MIT`), `zedr/clean-code-python` (`MIT`), `trekhleb/learn-python` (`MIT`), `nodebestpractices` (`CC-BY-SA-4.0`).
- *Penjelasan & contoh:* Engineering Academy (`MIT`).
