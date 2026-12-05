# Aksesibilitas (WCAG), Performa Frontend, Testing & Keamanan XSS/CSP

- **ID Topik:** `fe-a11y-perf-testing-security` | **Domain:** `04-frontend-engineering` | **Tier:** Intermediate (Tier 3)
- **Prasyarat:** `fe-react-nextjs-state`, `testing-fundamentals-unit`

---

## 1. Tujuan Belajar

1. **Paham Konsep:** Mengerti prinsip aksesibilitas **WCAG 2.2**, metrik kecepatan nyata **Core Web Vitals (`LCP`, `INP`, `CLS`)**, dan pertahanan browser **Content-Security-Policy (`CSP`)**.
2. **Praktik:** Membangun UI yang bisa dioperasikan keyboard, menguji komponen berdasarkan *role* yang dilihat user, dan menutup celah XSS.
3. **Analisis:** Mencegah halaman "loncat-loncat" saat gambar loading (`CLS`) dan script berat yang bikin klik macet (`INP`).

---

## 2. Checklist Kualitas Frontend Produksi

- **Aksesibilitas (*Accessibility*):** Pakai `<button>`, `<a href>`, `<label>` asli dulu sebelum menambah ARIA; pastikan kontras teks minimal `4.5:1` dan fokus keyboard terlihat jelas (`:focus-visible`).
- **Core Web Vitals:**
  - **LCP (Kecepatan Muncul Utama `< 2.5s`):** Prioritaskan gambar/hero utama.
  - **INP (Kelancaran Respons Klik `< 200ms`):** Pecah bundle JS besar agar *main thread* tidak macet.
  - **CLS (Kestabilan Tata Letak `< 0.1`):** Selalu beri ukuran `width`/`height` atau `aspect-ratio` pada gambar dan skeleton!
- **Keamanan Frontend:** Hindari `dangerouslySetInnerHTML` untuk input user; gunakan cookie `HttpOnly` ([ADR-001](file:///c:/Engineering%20Academy/docs/decisions/ADR-001-authentication-sessions-vs-jwt.md)) dan header `CSP` ketat.

---

## 3. Sumber & Lisensi

- *Materi aksesibilitas & keamanan:* `mdn/learning-area` (`CC0-1.0`), `briiirussell/cybersecurity-skills` (`MIT`), `skills-for-antigravity` (`Apache-2.0`).
- *Panduan produksi:* Engineering Academy (`MIT`).
