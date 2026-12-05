# Jaringan Komputer (TCP/IP, DNS, HTTP & TLS)

- **ID Topik:** `cs-networking-fundamentals` | **Domain:** `01-computer-science` | **Tier:** Intermediate (Tier 2)
- **Prasyarat:** `cs-os-processes-concurrency`

---

## 1. Tujuan Belajar

1. **Paham Konsep:** Melacak perjalanan 1 permintaan web dari ketik alamat -> **DNS** -> **TCP** -> enkripsi **TLS 1.3** -> **HTTP**.
2. **Analisis Latensi:** Mengerti kenapa jarak fisik (*RTT*), *handshake*, dan koneksi baru tanpa *pooling* membuat API terasa lambat.
3. **Insting Architect:** Mengerti peran CDN, *Reverse Proxy* (Nginx), TLS termination, dan wajib memasang *timeout* di setiap panggilan jaringan.

---

## 2. Perjalanan 1 Klik Website (Analogi Pengiriman Surat Resmi)

```text
Browser ──[1. Tanya Buku Alamat DNS]──▶ Dapat IP ──[2. Salam 3 Langkah TCP]──▶ [3. Kunci Gembok TLS]──▶ [4. Kirim HTTP]
```

1. **DNS (Buku Telepon Internet):** Mengubah nama manusia `api.toko.com` menjadi alamat angka IP `203.0.113.10`.
2. **TCP vs UDP:** **TCP** seperti kirim paket dengan tanda terima (*ACK*)—kalau paket hilang di jalan, dikirim ulang sampai urut dan lengkap (dipakai HTTP/1.1, HTTP/2, Database). **UDP** seperti siaran radio—cepat tanpa tunggu tanda terima (dipakai video call, game, dan fondasi **HTTP/3 QUIC**).
3. **TLS (HTTPS):** Menyegel isi amplop agar penyadap Wi-Fi publik tidak bisa membaca password atau mengubah data.
4. **Aturan Wajib Timeout:** Jaringan di dunia nyata sering "hening tanpa kabar". Koneksi jaringan tanpa batas `timeout` akan menggantung selamanya hingga server kehabisan memori.

---

## 3. Tes Cepat di Terminal (`curl`)

```bash
curl -s -o /dev/null -w "dns=%{time_namelookup}s tcp=%{time_connect}s tls=%{time_appconnect}s mulai_balas=%{time_starttransfer}s\n" https://example.com
```

---

## 4. Jembatan ke Dunia Software Architect

- **Connection Pooling (`be-http-rest-api-architecture`):** Menyimpan koneksi TCP+TLS yang sudah terbuka (*keep-alive*) menghemat `2–3` kali perjalanan pulang-pergi (*RTT*) di setiap panggilan DB/API!
- **Edge CDN (`cloudflare-engineering-resources`):** Menaruh server perantara (*edge*) dekat kota pengguna menurunkan waktu tempuh `150 ms` lintas benua menjadi `< 20 ms`.

---

## 5. Sumber & Lisensi

- *Rujukan jaringan:* `coding-interview-university` (`CC-BY-SA-4.0`), `ossu/computer-science` (`MIT`), Cloudflare Docs (`Reference Only`).
- *Penjelasan & analogi:* Engineering Academy (`MIT`).
