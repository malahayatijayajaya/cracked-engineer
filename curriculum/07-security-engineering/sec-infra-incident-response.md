# Keamanan Infrastruktur & Respons Insiden Keamanan

- **ID Topik:** `sec-infra-incident-response` | **Domain:** `07-security-engineering` | **Tier:** Specialization (Tier 4)
- **Prasyarat:** `sec-appsec-owasp-db-secrets`, `devops-containers-cicd-iac-cloud`

---

## 1. Tujuan Belajar

1. **Paham Konsep:** Mengerti pertahanan kontainer Docker (non-root), keamanan pipeline CI/CD, dan prinsip jaringan *Zero Trust*.
2. **Audit Praktis:** Menemukan celah di `Dockerfile`, GitHub Actions, dan aturan IAM cloud yang terlalu longgar.
3. **Tanggap Insiden:** Menjalankan langkah penyelamatan saat kebocoran terjadi (*Deteksi -> Isolasi -> Selamatkan Bukti Log -> Putar Ulang Kunci -> Pemulihan -> Evaluasi Tanpa Menyalahkan*).

---

## 2. Kebiasaan Wajib Sebelum Deploy ke Produksi

- **Dockerfile Aman:** Pakai image minimal yang dipin versinya, jalankan aplikasi dengan user biasa (`USER node` / non-root, bukan `root`), dan **jangan pernah `COPY .env` ke dalam image Docker!**
- **CI/CD Aman:** Pin GitHub Actions pihak ketiga dengan **commit SHA penuh** bukan tag bergerak, batasi `permissions: contents: read`, dan jangan pernah menjalankan kode PR dari fork asing dengan rahasia/secrets produksi.
- **Saat Insiden Terjadi:** Jangan buru-buru menghapus server/container yang dibobol—**isolasi dari jaringan dulu**, simpan log bukti untuk investigasi akar masalah, cabut dan ganti semua token/password terkait, baru pulihkan layanan bersih.

---

## 3. Sumber & Lisensi

- *Playbook infrastruktur & IR:* `briiirussell/cybersecurity-skills` (`MIT`), Cloudflare Security Architecture (`Reference Only`).
- *Penjelasan:* Engineering Academy (`MIT`).
