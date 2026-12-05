# SRE, SLO, Error Budget, Fault Tolerance, Chaos & Production Debugging

- **ID Topik:** `prod-sre-slos-resilience-chaos` | **Domain:** `10-production-engineering` | **Tier:** Specialization (Tier 4)
- **Prasyarat:** `arch-system-design-event-driven`, `devops-containers-cicd-iac-cloud`

---

## 1. Tujuan Belajar

1. **Paham Konsep:** Mengukur keandalan nyata dengan **SLI**, menetapkan target sehat lewat **SLO**, dan mengelola **Error Budget**.
2. **Monitoring Cerdas:** Memantau **Four Golden Signals** (Latensi, Traffic, Error, Saturasi) dan melacak request antar-layanan via **Distributed Tracing**.
3. **Sistem Tahan Banting:** Menggabungkan *timeout*, *circuit breaker*, *bulkhead*, *load shedding*, dan eksperimen **Chaos Engineering** (`Netflix Chaos Monkey`).

---

## 2. Konsep Emas SRE (Kenapa Target 100% Itu Jebakan?)

- **Error Budget Menyeimbangkan Fitur vs Stabilitas:** Target keandalan `99.9%` per 30 hari memberi jatah **43,2 menit** waktu gagal (*Error Budget*). Selama jatah masih ada, tim bebas merilis fitur cepat! Jika jatah habis karena sering tumbang, rilis fitur baru dibekukan dan tim fokus memperbaiki stabilitas. Target `100%` melumpuhkan inovasi dan membuang biaya infrastruktur.
- **Pola Penahan Kegagalan Berantai:**
  - **Timeouts:** Batasi waktu tunggu setiap panggilan keluar.
  - **Bulkheads (Sekat Kapal):** Pisahkan *connection pool* laporan berat dari jalur pembayaran agar satu fitur lambat tidak menenggelamkan seluruh aplikasi.
  - **Circuit Breaker & Load Shedding:** Saat layanan tujuan terus error, hentikan panggilan sementara dan balas `503` cepat daripada antre hingga RAM penuh.
- **Chaos Engineering (`Netflix Chaos Monkey`):** Uji ketahanan secara terukur di jam kerja—matikan 1 instance atau suntikkan latensi `500 ms` secara terkendali (dengan tombol batal darurat) untuk membuktikan alert berbunyi dan sistem tetap melayani pengguna!

---

## 3. Sumber & Lisensi

- *Implementasi chaos open-source:* `Netflix/chaosmonkey` (`Apache-2.0`) & `skills-for-antigravity` (`Apache-2.0`).
- *Prinsip SRE & resiliensi:* Google SRE Book/Workbook (`sre.google`), Netflix TechBlog, Stripe Engineering (`Reference Only`).
- *Penjelasan & sintesis:* Engineering Academy (`MIT`).
