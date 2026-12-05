# Testing Integrasi, API, Database, E2E, Load Test & Code Review

- **ID Topik:** `testing-integration-e2e-perf-review` | **Domain:** `08-testing` | **Tier:** Intermediate (Tier 3)
- **Prasyarat:** `testing-fundamentals-unit`, `be-http-rest-api-architecture`

---

## 1. Tujuan Belajar

1. **Paham Strategi:** Menerapkan **Testing Trophy** ([ADR-005](file:///c:/Engineering%20Academy/docs/decisions/ADR-005-testing-strategy-pyramid-vs-trophy.md)) agar tidak tertipu tes yang semuanya di-*mock*.
2. **Praktik:** Menulis tes integrasi HTTP yang langsung menyentuh PostgreSQL uji coba (menguji *constraint*, transaksi, dan tolak akses `401/403`).
3. **Kualitas Menyeluruh:** Menjalankan cek statis otomatis (linter, tipe, dependency), tes beban (*load test*), dan review kode lintas ketergantungan (`1-hop blast radius`).

---

## 2. Gerbang Kualitas CI (*Quality Gate*)

1. **Static Analysis (Detik Pertama):** Format kode, linter, type check, dan scan rahasia.
2. **Unit Test Murni (`< 5 dtk`):** Cek aturan domain & edge case algoritma tanpa I/O.
3. **Integration Test API + DB Nyata:** Jalankan migrasi di database uji bersih, kirim request HTTP asli, cek status code, constraint database, idempotency, dan isolasi antar-tenant (`403/404`).
4. **E2E Smoke & Load Test:** Uji jalur paling kritis (daftar/login/transaksi) di browser serta ukur di titik beban berapa latensi `p99` mulai menanjak tajam.

---

## 3. Sumber & Lisensi

- *Strategi testing & CI:* `goldbergyoni/javascript-testing-best-practices` (`MIT`), `skills-for-antigravity` (`Apache-2.0`), Google SRE Testing (`Reference Only`).
- *Penjelasan:* Engineering Academy (`MIT`).
