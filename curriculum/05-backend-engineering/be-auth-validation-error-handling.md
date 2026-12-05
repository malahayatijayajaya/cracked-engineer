# Autentikasi, Otorisasi, Sesi, Validasi & Error Handling (`be-auth-validation-error-handling`)

- **ID Topik:** `be-auth-validation-error-handling` | **Domain:** `05-backend-engineering` | **Tier:** Intermediate (Tier 3)
- **Prasyarat:** `be-http-rest-api-architecture`

---

## 1. Tujuan Belajar

1. **Mengerti dari Nol:** Paham beda **Authentication** (*siapa kamu?*) vs **Authorization** (*apa yang boleh kamu sentuh?*), serta cara kerja **Cookie Sesi** dan **Token JWT** ([ADR-001](file:///c:/Engineering%20Academy/docs/decisions/ADR-001-authentication-sessions-vs-jwt.md)).
2. **Praktik Aman:** Mengamankan password dengan **Argon2id**, memvalidasi seluruh input di pintu masuk server, dan menyaring pesan error terpusat.
3. **Cegah Bug Kritis (BOLA/IDOR):** Mencegah user A mengintip data user B hanya dengan mengganti angka `:id` di URL!

---

## 2. Analogi Masuk Gedung Kantor (AuthN vs AuthZ & Sesi)

- **Authentication (*Satpam Cek KTP*):** Membuktikan identitasmu saat login dengan email + password.
- **Session Cookie (`HttpOnly`) vs JWT (*Gelang Tamu vs Surat Tugas*):**
  - **Session Cookie:** Server memberimu "nomor gelang acak", lalu catatan siapa pemilik gelang disimpan di Redis/PostgreSQL server. Kalau akunmu dibajak, admin tinggal menghapus catatan gelangnya di server dan aksesmu langsung putus detik itu juga!
  - **JWT di `localStorage`:** Surat tugas bertanda tangan yang dibawa klien. Praktis antar server, tetapi jika ada celah XSS di browser, skrip jahat bisa mencuri `localStorage`—sedangkan cookie **`HttpOnly`** tidak bisa disentuh oleh JavaScript!
- **Authorization (*Kunci Kamar Hotel*):** Satpam sudah tahu kamu tamu hotel (*AuthN lolos*), tapi kartu kamarmu tetap **hanya** boleh membuka kamar `#302`, bukan kamar `#305` milik orang lain!

---

## 3. Empat Aturan Pertahanan Backend Wajib

1. **Password Hash Modern:** Selalu hash password dengan **Argon2id** (jangan pernah simpan password polos atau memakai `MD5` / `SHA-1` / `SHA-256` mentah yang terlalu cepat ditebak hacker).
2. **Sesi `HttpOnly` Secara Default:** Simpan token sesi acak ter-hash di Redis/PostgreSQL dan kirim lewat cookie `HttpOnly; Secure; SameSite=Lax`.
3. **Cek Kepemilikan di Setiap Query (*Anti-BOLA*):** Middleware "sudah login" saja tidak cukup! Selalu sertakan `AND owner_id = $userId` atau `AND tenant_id = $tenantId` di query `Service`/`Repository`.
4. **Validasi Pintu Masuk & Error Terpusat:** Tolak properti asing pada payload input (`Zod`/`Pydantic`) agar user tidak bisa menyisipkan `"role": "admin"`; dan jangan pernah membocorkan *stack trace* internal ke respon klien (`500`).

---

## 4. Sumber & Lisensi

- *Standar keamanan & error:* `nodebestpractices` (`CC-BY-SA-4.0`), `briiirussell/cybersecurity-skills` (`MIT`), `skills-for-antigravity` (`Apache-2.0`).
- *Analogi & penjelasan dasar:* Engineering Academy (`MIT`).
