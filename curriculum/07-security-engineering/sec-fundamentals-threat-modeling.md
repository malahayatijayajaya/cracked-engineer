# Dasar Keamanan, Kriptografi Praktis & Threat Modeling (STRIDE) (`sec-fundamentals-threat-modeling`)

- **ID Topik:** `sec-fundamentals-threat-modeling` | **Domain:** `07-security-engineering` | **Tier:** Intermediate (Tier 3)
- **Prasyarat:** `cs-networking-fundamentals`

---

## 1. Tujuan Belajar

1. **Mengerti dari Nol:** Paham kenapa keamanan tidak cukup mengandalkan firewall saja, arti **Hashing vs Enkripsi**, dan pola pikir **Least Privilege**, **Defense in Depth**, serta **Fail Closed**.
2. **Praktik Threat Modeling:** Menggambar aliran data dan memetakan 6 ancaman **STRIDE** di setiap titik masuk aplikasi.
3. **Memilih Kriptografi yang Benar:** Mengetahui standar industri aman dan menghindari algoritma usang (`MD5`, `SHA-1`, `AES-ECB`).

---

## 2. Hashing vs Enkripsi (Jangan Sampai Tertukar!)

Banyak pemula mengira password itu "dienkripsi" agar bisa dibuka kembali. Salah!
- **Enkripsi (*Kunci Brankas*):** Data dikunci dan **bisa dibuka kembali** dengan kunci (*dua arah*). Cocok untuk nomor KTP/kartu atau komunikasi HTTPS, **bukan** untuk password!
- **Hashing (*Blender Buah*):** Data diubah menjadi sidik jari acak **satu arah** (tidak bisa dikembalikan ke teks asalnya). Saat user login, sistem mem-blender password ketikannya lalu mencocokkan apakah sidik jarinya sama.

### Prinsip Keamanan Sehari-Hari
1. **Least Privilege:** Beri akun/program hak akses **paling minimum** yang dibutuhkan (aplikasi web tidak butuh hak `SUPERUSER` untuk menghapus seluruh database).
2. **Defense in Depth:** Jangan cuma pasang 1 gembok—validasi input di frontend, validasi ulang di backend, dan pasang `CHECK`/`FOREIGN KEY` di database.
3. **Fail Closed:** Jika pengecekan izin error atau timeout, **tolak akses**, jangan malah meloloskan!

---

## 3. Panduan Memilih Kriptografi & STRIDE

| Kebutuhan Keamanan | Pilihan Standar Industri | Yang Wajib Dilarang |
| :--- | :--- | :--- |
| **Simpan Password User** | **Argon2id** (atau `bcrypt`/`scrypt`) | `MD5`, `SHA-256` mentah, enkripsi biasa |
| **Enkripsi Data Sensitif** | **AES-256-GCM** / **ChaCha20-Poly1305** | `AES-ECB`, mode tanpa autentikasi |
| **Token API & Integritas** | **SHA-256 / HMAC-SHA256** + `timingSafeEqual` | Bandingkan rahasia pakai `===` biasa |
| **Jalur Jaringan** | **TLS 1.3** (HTTPS wajib) | HTTP polos di jalur login/data |

**Berpikir seperti Penyerang dengan STRIDE:** Setiap mendesain fitur baru, tanyakan 6 huruf ini di tiap batas kepercayaan (*trust boundary*): **S**poofing (menyamar), **T**ampering (mengubah data), **R**epudiation (tak ada jejak log), **I**nformation Disclosure (bocor data), **D**enial of Service (dibuat macet), **E**levation of Privilege (user biasa naik jadi admin).

---

## 4. Sumber & Lisensi

- *Playbook threat modeling & crypto:* `briiirussell/cybersecurity-skills` (`MIT`) & `coding-interview-university` (`CC-BY-SA-4.0`).
- *Analogi dasar & tabel:* Engineering Academy (`MIT`).
