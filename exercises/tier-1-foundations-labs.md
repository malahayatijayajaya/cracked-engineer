# Tier 1 Labs — Pemrograman, HTML5/CSS, DOM, Unit Test & CLI

- **Target Modul:** `prog-systematic-thinking`, `prog-fundamentals-core`, `prog-ai-assisted-engineering`, `prog-oop-fp-modules`, `prog-language-data-structures`, `prog-async-concurrency-patterns`, `fe-html-css-layout`, `fe-dom-browser-js`, `testing-fundamentals-unit`, `devops-linux-cli-git`
- **File Starter Siap Jalan:** [exercises/starter/tier-1/](file:///c:/Engineering%20Academy/exercises/starter/tier-1/01-js-basics.js)

---

## Level 0 — Pemanasan Pemula (Wajib Coba Jika Belum Punya Basic IT)

1. **Jalankan Tes Pertamamu (JavaScript):**
   Buka file [01-js-basics.js](file:///c:/Engineering%20Academy/exercises/starter/tier-1/01-js-basics.js) dan tesnya [01-js-basics.test.js](file:///c:/Engineering%20Academy/exercises/starter/tier-1/01-js-basics.test.js), lalu jalankan di terminal:
   ```bash
   node --test exercises/starter/tier-1/01-js-basics.test.js
   ```
   Perhatikan bahwa `Langkah 1` sudah hijau (`PASS`), sedangkan `Langkah 2 & 3` menunggu kode buatanmu sendiri. Isi fungsi `hitungHargaDiskon` dan `totalBelanjaPerUser` sampai semua tes hijau!
2. **Eksperimen HTML & CSS di Browser:**
   Buka [02-html-css-card.html](file:///c:/Engineering%20Academy/exercises/starter/tier-1/02-html-css-card.html) di browser, tambahkan 1 kartu `<article class="card">` baru, ubah warna tombol di [02-html-css-card.css](file:///c:/Engineering%20Academy/exercises/starter/tier-1/02-html-css-card.css), dan kecilkan lebar jendela browser untuk melihat **CSS Grid** otomatis menyesuaikan kolom.
3. **Coba Python Dasar:**
   Buka [03-python-basics.py](file:///c:/Engineering%20Academy/exercises/starter/tier-1/03-python-basics.py) dan lengkapi `hitung_rata_rata` (jalankan di Python lokal jika sudah terpasang, atau di runner browser `codetrain`).

---

## Level 1 — Tantangan Mandiri (`Stage B -> C`)

### Lab 1.0 — Dekomposisi Masalah, IPO & Trace Table (`prog-systematic-thinking`)
- **Tugas:** Sebelum menyentuh kode untuk masalah *"hitung total belanja dengan ongkir gratis jika belanja >= Rp100.000, kecuali barang elektronik berat > 5 kg"*, tuliskan:
  1. Daftar **Input**, **Process**, **Output**, dan minimal `4` **Edge Case** (misal total `0`, tepat `100000`, berat negatif).
  2. *Pseudocode* langkah demi langkah + tabel pelacakan (*trace table*) untuk loop menghitung 3 barang.

### Lab 1.0b — Mengkritisi & Menguji Kode Bantuan AI (`prog-ai-assisted-engineering`)
- **Tugas:** Tulis prompt terstruktur (`Context -> Goal -> Constraints -> Output -> Verification`) untuk meminta AI mereview fungsi kalkulatormu tanpa membocorkan jawaban utuh, lalu temukan minimal `1` kasus batas yang berpotensi terlewat dan buktikan dengan unit test.

### Lab 1.1 — Guard Clause & Koleksi Aman (Python + JS)
- **Cek Prasyarat:** Jelaskan dengan bahasamu sendiri mengapa `def tambah(x, arr=[])` di Python bisa membocorkan isi antar-pemanggilan, dan kapan sebaiknya memakai `Map` dibanding `{}` di JavaScript.
- **Tugas:** Buat fungsi `kelompokkanEventPerUser(events)` di Python dan JS tanpa mengubah array/list input asli.
- **Tes:** Uji input kosong, user yang muncul berkali-kali, serta (bonus keamanan) nama user khusus seperti `"constructor"`.

### Lab 1.2 — Dashboard Semantik Tanpa Framework (HTML5 + CSS)
- **Cek Prasyarat:** Apa guna `box-sizing: border-box` dan kapan memilih **Flexbox** vs **CSS Grid**?
- **Tugas:** Bangun halaman berstruktur `<header>`, `<nav>`, `<main>`, `<article>`, dan `<footer>` dengan CSS Grid + Flexbox yang tetap rapi tanpa *horizontal scrollbar* dari lebar `320 px` (HP) hingga `1440 px` (monitor).

### Lab 1.3 — DOM Interaktif & `fetch()` Aman (`Stage C -> D`)
- **Tugas:** Kembangkan daftar tugas interaktif memakai **1 event listener delegasi** di `<ul>`, tampilkan teks user dengan `textContent` (bukan `innerHTML`), dan buat fungsi `ambilDataAman(url)` dengan `AbortController` yang melempar error jika `!res.ok`.
- **Pertanyaan Refleksi:** Jelaskan dalam 3 kalimat bug sinkronisasi tampilan manual apa yang terasa merepotkan di DOM biasa dan kelak diselesaikan oleh React.

### Lab 1.4 — Memisahkan Logika Inti dari I/O + Unit Test (`Stage C`)
- **Tugas:** Pisahkan perhitungan diskon/pajak dari kode pembaca file/terminal, lalu tulis minimal `5` tes AAA deterministik (`node --test` atau `unittest`).

### Lab 1.5 — Paralel `Promise.all` vs Waterfall + Timeout (`prog-async-concurrency-patterns`)
- **Tugas:** Buat fungsi `ambilRingkasanUser(id)` yang memanggil 2 fungsi asinkron paralel (`Promise.all`) lengkap dengan `AbortSignal.timeout(3000)` serta perbandingan waktu eksekusi vs `await` berurutan.
