# Tier 0 — Mulai dari Nol (Tanpa Basic IT Sama Sekali)

Selamat datang di **Engineering Academy**! Kamu tidak perlu lulusan IT atau jago matematika untuk mulai dari sini. Yang kamu butuhkan hanya satu laptop/PC, rasa penasaran, dan kebiasaan mencoba langsung.

---

## 1. Bagaimana Komputer & Website Bekerja (Analogi Restoran)

Bayangkan sebuah **restoran**:
- **HTML (Kerangka Bangunan & Menu):** Menentukan *apa saja yang ada* di halaman web—judul, paragraf, tombol, gambar.
- **CSS (Cat, Lampu & Tata Letak Ruangan):** Mengatur *tampilan*—warna, ukuran font, jarak antar kotak, posisi kiri-kanan.
- **JavaScript di Browser (Pelayan Interaktif):** Membuat halaman *hidup* saat tombol diklik atau form diisi.
- **Backend / Server (`Python` & `Node.js`):** **Dapur restoran** di belakang layar—mengolah data, mengecek login, menghitung transaksi.
- **Database (`PostgreSQL / SQL`):** **Gudang & buku catatan permanen**—menyimpan data pengguna, pesanan, dan riwayat agar tidak hilang saat komputer dimatikan.
- **Software Architect (Kepala Arsitek Restoran):** Orang yang merancang *denah keseluruhan*—memastikan dapur tidak macet saat 10.000 tamu datang bersamaan, gudang aman dari pencurian, dan semua tim bisa bekerja rapi tanpa saling tabrakan.

---

## 2. Alat Kerja Pertamamu (Setup 5 Menit)

Kamu cukup menyiapkan 3 alat dasar:
1. **Text Editor (VS Code / Antigravity IDE):** Tempat mengetik kode (seperti Microsoft Word, tapi khusus untuk kode agar berwarna rapi).
2. **Browser (Chrome / Edge / Firefox):** Untuk melihat hasil HTML & CSS secara langsung.
3. **Terminal (PowerShell / Command Prompt / Terminal):** Layar teks tempat kita memberi perintah langsung ke komputer tanpa klik mouse.

### Cek Alat di Komputer Kamu Sekarang
Buka Terminal di folder `c:\Engineering Academy`, lalu ketik:

```bash
node --version
git --version
```

- Jika muncul angka versi (contoh `v24.20.0` dan `2.56.0`), artinya **JavaScript (Node.js) dan Git sudah siap dipakai!**
- Untuk **Python**, kamu bisa mencoba latihan awal langsung di browser lewat runner `codetrain`, atau menginstal Python 3 dari `python.org` kapan saja saat siap.

---

## 3. Eksperimen Pertama Kamu (5 Menit Langsung Jadi)

1. **Coba HTML & CSS di Browser:**
   Buka file [02-html-css-card.html](file:///c:/Engineering%20Academy/exercises/starter/tier-1/02-html-css-card.html) di browser (klik dua kali dari File Explorer atau seret ke Chrome). Ubah satu kata di file itu, simpan (`Ctrl+S`), lalu tekan `Refresh` (`F5`)—kamu baru saja membangun tampilan web!
2. **Coba Menjalankan Tes Kode Pertama (`node --test`):**
   Di terminal, jalankan:
   ```bash
   node --test exercises/starter/tier-1/01-js-basics.test.js
   ```
   Kamu akan melihat latihan interaktif pertama yang siap kamu isi langkah demi langkah!

---

## 4. Kamus Istilah IT Sehari-Hari (Tanpa Jargon Rumit)

| Istilah | Arti Sederhana |
| :--- | :--- |
| **Terminal / CLI** | Layar perintah teks untuk menyuruh komputer membuka folder, menjalankan kode, atau mengecek file. |
| **Variable** | Kotak berlabel untuk menyimpan nilai (misalnya `umur = 20` atau `nama = "Budi"`). |
| **Function** | Resep mini yang menerima bahan (*input*), memprosesnya, dan mengembalikan hasil (*output*). |
| **Bug** | Kesalahan logika di kode yang membuat hasil tidak sesuai harapan. |
| **Test Otomatis** | Kode kecil yang tugasnya mengecek kode utama kita supaya kita yakin perbaikannya benar. |
| **Git & Commit** | Mesin waktu (*save point*) untuk menyimpan riwayat perubahan kode agar bisa kembali jika ada salah. |
| **API** | Pelayan pengantar pesan yang menghubungkan tampilan depan (*Frontend*) dengan dapur server (*Backend*). |
| **Database & SQL** | Tempat penyimpanan data terstruktur (seperti Excel raksasa yang super cepat & aman) beserta bahasa perintahnya. |
| **Latency** | Waktu tunggu dari saat tombol ditekan sampai balasan datang (makin kecil makin cepat). |
| **Trade-off** | Seni memilih kompromi terbaik karena di dunia nyata tidak ada solusi yang sempurna di semua sisi. |

---

## 5. Aturan Emas Belajar di Sini

1. **Tulis Kode Sendiri:** Jangan sekadar membaca. Membaca kode tanpa menulis sendiri sama seperti membaca buku berenang tanpa menyentuh air.
2. **Error Itu Sahabat, Bukan Tanda Gagal:** Pesan error merah justru memberi tahu *di baris mana* masalahnya terjadi.
3. **Pahami Kenapa, Baru Hafal Cara:** Lanjut ke modul berikutnya di [curriculum-overview.md](file:///c:/Engineering%20Academy/docs/curriculum/curriculum-overview.md) jika kamu sudah bisa menjelaskan konsepnya dengan bahasamu sendiri.
