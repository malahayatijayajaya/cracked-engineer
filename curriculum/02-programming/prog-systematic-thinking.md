# Cara Berpikir Sistematis & Pemecahan Masalah (`prog-systematic-thinking`)

- **ID Topik:** `prog-systematic-thinking` | **Domain:** `02-programming` | **Tier:** Foundational (Tier 1 Awal)
- **Prasyarat:** Tidak ada (fondasi wajib sebelum menulis kode atau memberi prompt ke AI)

---

## 1. Tujuan Belajar

1. **Paham Konsep:** Mengerti cara memecah masalah besar yang membingungkan menjadi potongan kecil yang bisa diuji satu per satu.
2. **Rencana Sebelum Ngoding:** Mampu menyusun kerangka **Input -> Process -> Output (IPO)** dan *pseudocode* sederhana sebelum menyentuh editor kode.
3. **Debugging Berbasis Bukti:** Membiasakan diri melacak bug dari pesan error dan hipotesis, bukan menebak-nebak acak.

---

## 2. Analogi Memasak Resep Baru (4 Pilar Computational Thinking)

Bayangkan kamu diminta membuat acara makan malam untuk 20 tamu. Jika langsung panik masuk dapur, pasti kacau! Seorang engineer memakai 4 langkah berpikir:

1. **Dekomposisi (*Memecah Masalah*):** Bagi tugas besar menjadi bagian kecil: belanja bahan -> masak nasi -> masak lauk -> sajikan. Di kode: validasi input -> hitung -> format hasil.
2. **Pengenalan Pola (*Pattern Recognition*):** Lihat kesamaan! Menghitung diskon belanja mirip dengan menghitung pajak atau tip—sama-sama rumus persentase dengan batas nilai valid.
3. **Abstraksi (*Buang Detail yang Tidak Perlu*):** Untuk menghitung ongkir, kamu butuh *berat* dan *jarak*, tidak perlu tahu warna baju kurir. Fokus ke data inti saja.
4. **Algoritma (*Urutan Langkah Pasti*):** Tulis langkah berurutan yang tidak ambigu supaya komputer (atau orang lain) bisa menjalankannya dengan hasil konsisten.

---

## 3. Kerangka Kerja 4 Langkah Sebelum Menulis Kode (Polya + IPO)

Setiap kali mendapat soal latihan atau fitur proyek, isi dulu catatan singkat ini:

```text
1. PAHAMI (Understand):
   - Input  : Apa yang masuk? Tipenya apa? (misal: harga angka, diskon angka)
   - Output : Apa yang harus keluar? (misal: harga akhir dibulatkan ke bawah)
   - Edge   : Apa yang bisa salah? (harga negatif? diskon > 100? input kosong?)

2. RENCANA (Plan / Pseudocode):
   - Jika harga < 0 atau diskon < 0 atau diskon > 100 -> lempar Error
   - Hitung potongan = harga * (diskon / 100)
   - Kembalikan pembulatan ke bawah dari (harga - potongan)

3. EKSEKUSI (Implement):
   - Terjemahkan rencana satu per satu ke JavaScript atau Python, lalu uji tiap bagian.

4. EVALUASI (Review):
   - Jalankan test kasus normal + kasus aneh (0, negatif, teks).
```

---

## 4. Aturan Emas Debugging (Jangan Tebak Acak!)

Ketika kode error atau hasilnya salah, ikuti urutan **R-I-H-V**:
1. **Reproduce (Ulangi):** Catat input persis yang memicu error.
2. **Isolate (Perkecil Ruang):** Cek di baris mana nilai berubah dari yang kamu harapkan (baca *stack trace* dan cetak nilai tengah).
3. **Hypothesize (Buat Dugaan Logis):** *"Nilai `diskon` sepertinya masih berupa string `"10"`, bukan angka `10`."*
4. **Verify (Buktikan):** Uji dugaanmu dengan test atau pengecekan tipe sebelum mengubah logika lain.

---

## 5. Sumber & Lisensi

- *Pola debugging & dekomposisi:* `yugash007/edu-agent-skills` (`MIT`) & `coding-interview-university` (`CC-BY-SA-4.0`).
- *Kerangka IPO & analogi:* Engineering Academy (`MIT`).
