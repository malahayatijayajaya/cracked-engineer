# Arsitektur Komputer, Memori, Cache, Bitwise & Encoding

- **ID Topik:** `cs-architecture-memory-basics` | **Domain:** `01-computer-science` | **Tier:** Core (Tier 2)
- **Prasyarat:** `prog-fundamentals-core`

---

## 1. Tujuan Belajar

1. **Paham Konsep:** Mengerti bagaimana CPU membaca memori lewat L1/L2/L3 Cache, beda *Stack* vs *Heap*, kenapa angka desimal `0.1 + 0.2` meleset, dan cara kerja UTF-8.
2. **Praktik:** Mengerti operator bitwise (`&`, `|`, `<<`) dan cara menyimpan uang secara presisi.
3. **Analisis:** Memahami kenapa struktur data yang berdekatan di memori (*array*) jauh lebih ngebut daripada *pointer* yang terpencar.

---

## 2. Analogi Meja Kerja & Gudang

- **Hirarki Kecepatan Memori:**
  - **L1 Cache CPU** = barang di atas meja kerja (`~1 ns`, super cepat tapi sempit).
  - **RAM** = lemari di sudut ruangan (`~100 ns`, `100x` lebih lambat dari cache).
  - **SSD / Disk** = gudang di seberang kota (`~100.000 ns`).
  - **Internet** = pengiriman antar negara (`50+ ms`).
  Saat CPU mengambil 1 item dari RAM, ia sekaligus membawa `64 byte` tetangganya ke meja kerja (*spatial locality*). Data bersebelahan di `Array` otomatis ikut terbawa!
- **Jebakan Uang (*IEEE 754 Floating Point*):** Di JavaScript maupun Python, `0.1 + 0.2` menghasilkan `0.30000000000000004` karena pecahan desimal tidak bisa ditulis persis di biner base-2. **Aturan Industri:** Selalu simpan harga/saldo uang dalam satuan terkecil bulat (Rupiah penuh atau sen integer), bukan `float`!
- **UTF-8 & Emoji:** Satu karakter huruf ASCII memakai `1 byte`, tetapi emoji `"🚀"` memakai `4 byte` di UTF-8. Di JavaScript `"🚀".length` bernilai `2` (UTF-16), sementara di Python `len("🚀")` bernilai `1`!

---

## 3. Contoh Praktis (Bitmask & Satuan Uang Aman)

```js
// Menyimpan hak akses ringkas dalam bit
const BACA  = 1 << 0; // 001
const TULIS = 1 << 1; // 010
const ADMIN = 1 << 2; // 100

const izinUser = BACA | TULIS;
const bolehTulis = (izinUser & TULIS) !== 0; // true

// Selalu simpan harga dalam integer satuan terkecil
const hargaRp = 25000;
```

---

## 4. Jembatan ke Dunia Software Architect

- **Page Database (`db-indexing-and-query-optimization`):** PostgreSQL membaca data dalam blok **8 KB** agar sekali baca disk langsung memuat banyak baris sekaligus.
- **API Pembayaran (`be-http-rest-api-architecture`):** Stripe dan bank menyimpan nilai uang sebagai integer minor unit agar tidak pernah selisih 1 sen saat rekonsiliasi.

---

## 5. Sumber & Lisensi

- *Rujukan topik hardware/encoding:* `coding-interview-university` (`CC-BY-SA-4.0`) & `ossu/computer-science` (`MIT`).
- *Analogi & contoh:* Engineering Academy (`MIT`).
