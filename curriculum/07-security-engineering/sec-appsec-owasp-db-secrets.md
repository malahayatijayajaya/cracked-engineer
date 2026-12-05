# Keamanan Aplikasi (OWASP), Database, Secrets & Audit Dependensi

- **ID Topik:** `sec-appsec-owasp-db-secrets` | **Domain:** `07-security-engineering` | **Tier:** Intermediate (Tier 3)
- **Prasyarat:** `sec-fundamentals-threat-modeling`, `be-auth-validation-error-handling`, `db-transactions-acid-postgresql`

---

## 1. Tujuan Belajar

1. **Paham Risiko Utama:** Mengenal lubang keamanan teratas **OWASP Top 10** (`BOLA/IDOR`, Injection, SSRF, XSS, kebocoran secrets).
2. **Praktik Pertahanan:** Mengisolasi hak akses user database, memakai query SQL berparameter (`$1, $2`), melindungi server dari **SSRF**, dan membersihkan secrets dari Git.
3. **Verifikasi:** Menulis tes negatif di CI yang memastikan user A ditolak (`403/404`) saat mencoba mengambil data milik user B.

---

## 2. Empat Pertahanan Paling Krusial di Aplikasi Nyata

1. **Anti-Injection (SQL & Perintah Shell):** Jangan pernah menggabungkan string input user ke SQL (`"SELECT ... WHERE id = " + id`)! Selalu gunakan *parameterized query* (`$1, $2`), dan hindari memanggil shell sistem dengan input mentah user.
2. **Database Least Privilege:** Akun aplikasi web **tidak boleh** memakai role `postgres` *superuser*! Pisahkan role migrasi (di CI) dengan role runtime aplikasi yang hanya boleh `SELECT, INSERT, UPDATE, DELETE`.
3. **Anti-SSRF (Server-Side Request Forgery):** Jika fitur kamu mengizinkan user memasukkan URL webhook/avatar untuk diambil oleh server, tolak alamat jaringan internal (`127.0.0.1`, `10.0.0.0/8`, `169.254.169.254` metadata cloud) agar penyerang tidak memakai servermu untuk mengintip jaringan dalam!
4. **Kebersihan Secrets & Dependensi:** Simpan password/API key di `.env` (wajib ada di `.gitignore`), jangan pernah menuliskan ke kode atau log, dan kunci versi library lewat *lockfile*.

---

## 3. Sumber & Lisensi

- *Audit keamanan defensif:* `briiirussell/cybersecurity-skills` (`MIT`) & `nodebestpractices` (`CC-BY-SA-4.0`).
- *Panduan ringkas:* Engineering Academy (`MIT`).
