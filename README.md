# Engineering Academy

> **Baru pertama kali clone repo ini atau belum pernah ngoding sama sekali?** Tenang—cukup buka chat dengan AI di workspace ini dan sapa *"Halo, saya mau mulai belajar"*. Tutor akan menyapamu ramah, menanyakan nama, posisi belajarmu saat ini, dan masalah utamamu, lalu otomatis menyiapkan ruang belajar pribadi (`my-learning/`) dari nol hingga level **Software Architect**.

Engineering Academy dirancang seperti **"kuliah 4 tahun Software Engineering untuk yang belum sempat kuliah"**—menggabungkan referensi terkurasi (`MIT`, `Apache-2.0`, `CC-BY-4.0`, `CC-BY-SA-4.0`, `CC0-1.0`) serta praktik industri (`Google SRE`, `Netflix`, `Stripe`, `Cloudflare`) menjadi **1 jalur terpadu (`10` domain, `40` modul kompetensi)** dari dasar variabel/looping/API/database sampai sistem produksi tahan banting.

---

## 1. Baru Clone Repo Ini? Mulai Dalam 30 Detik

1. **Mulai Interaktif dengan AI Tutor (*Direkomendasikan — Terima Jadi*):**
   - Buka chat AI di folder `Engineering Academy` ini dan ketik **"Halo, saya baru clone repo ini dan mau belajar"**.
   - Sesuai aturan [AGENTS.md](file:///c:/Engineering%20Academy/AGENTS.md), AI akan:
     1. Menyapa dengan ramah, mengenali levelmu sekarang, masalah utamamu, dan apakah kamu mau jalur **Penuh (`Tier 0 -> 4`)** atau **Fokus Topik Tertentu**.
     2. Otomatis membuatkan ruang pribadimu di `my-learning/` (ter-gitignore agar catatanmu aman) dari [templates/my-learning/](file:///c:/Engineering%20Academy/templates/my-learning/MEMORY.template.md): memori kurikulum (`40` modul checklist), rapor 5 metrik, log harian *anti-lupa*, dan folder proyek praktik terpisah.
2. **Atau Jelajahi Materi Mandiri Tanpa AI:**
   - **Zero-IT:** Baca [Tier 0 — Mulai dari Nol & Kamus Istilah IT](file:///c:/Engineering%20Academy/docs/onboarding/start-here-zero-to-one.md), lalu jalankan `node --test exercises/starter/tier-1/01-js-basics.test.js` dan buka [02-html-css-card.html](file:///c:/Engineering%20Academy/exercises/starter/tier-1/02-html-css-card.html).
   - **Peta Lengkap:** Lihat [curriculum-overview.md](file:///c:/Engineering%20Academy/docs/curriculum/curriculum-overview.md) (`Tier 0–4`) dan [knowledge-dependency-graph.md](file:///c:/Engineering%20Academy/docs/architecture/knowledge-dependency-graph.md).

---

## 2. Dua Pilar & Filosofi Kurikulum

- **Pillar A — Fundamental Ilmu Komputer ([01-computer-science](file:///c:/Engineering%20Academy/curriculum/01-computer-science/README.md)):** Berbasis [Coding Interview University](https://github.com/jwasham/coding-interview-university) (`CC-BY-SA-4.0`) + [OSSU CS](https://github.com/ossu/computer-science) (`MIT`) + [JS Algorithms](https://github.com/trekhleb/javascript-algorithms) (`MIT`).
- **Pillar B — Keahlian Engineering & Arsitektur Praktis (Domain `02`–`10`):** Berbasis `learn-python`, `mdn/learning-area`, `learn-postgresql`, `nodebestpractices`, `javascript-testing-best-practices`, `domain-driven-hexagon`, `design-patterns-for-humans`, `system-design-primer`, `cybersecurity-skills`, `netflix-chaosmonkey`, `skills-for-antigravity`, serta pedagogi Sokratik (`edu-agent-skills`, `codetrain`, `agent-tutor-skill`, `chiron`).
- **Prinsip Belajar 6 Tahap ([learning-experience-design.md](file:///c:/Engineering%20Academy/docs/learning-methodology/learning-experience-design.md)):** *Paham -> Terapkan -> Bangun Sendiri -> Analisis Trade-Off -> Rekayasa Produksi -> Ingat Jangka Panjang (Spaced Recall)*.
- **Keputusan Teknis Berbasis Bukti:** Perdebatan klasik (*Sessions vs JWT*, *SQL vs NoSQL*, *Modular Monolith vs Microservices*, *ORM vs Raw SQL*) dirangkum adil dalam [docs/decisions/](file:///c:/Engineering%20Academy/docs/decisions/README.md).

---

## 3. Struktur 10 Domain (Dari Pemula ke Software Architect)

| Domain | Fokus Materi | Mulai di Tier |
| :--- | :--- | :---: |
| [02 — Pemrograman (`Python` & `JS`)](file:///c:/Engineering%20Academy/curriculum/02-programming/README.md) | Variabel, logika, fungsi, modul/OOP/FP, koleksi data, debugging | Tier 1 |
| [04 — Frontend (`HTML/CSS -> DOM -> React`)](file:///c:/Engineering%20Academy/curriculum/04-frontend-engineering/README.md) | HTML5 semantik, Flexbox/Grid, DOM aman, baru React/Next.js, WCAG & XSS | Tier 1 & 3 |
| [08 — Kualitas & Testing](file:///c:/Engineering%20Academy/curriculum/08-testing/README.md) | Unit test (`node:test`/`unittest`), tes integrasi API + DB asli, E2E, load test | Tier 1 & 3 |
| [09 — DevOps & Infrastruktur](file:///c:/Engineering%20Academy/curriculum/09-devops/README.md) | Terminal Linux, Git aman, Docker multi-stage, Nginx, CI/CD, IaC & telemetri | Tier 1 & 4 |
| [01 — Computer Science](file:///c:/Engineering%20Academy/curriculum/01-computer-science/README.md) | Matematika CS, Memori/Cache, Big-O, DSA, OS/Concurrency, Jaringan, Sistem Terdistribusi | Tier 2 & 4 |
| [03 — Database Engineering](file:///c:/Engineering%20Academy/curriculum/03-database-engineering/README.md) | Desain relasional, SQL, Normalisasi, B-Tree/GIN Index, `EXPLAIN`, ACID PostgreSQL | Tier 2 |
| [05 — Backend Engineering](file:///c:/Engineering%20Academy/curriculum/05-backend-engineering/README.md) | REST API berlapis, *Idempotency-Key*, Auth/BOLA, Cache, Queue & Rate Limiting | Tier 3 |
| [06 — Software Architecture](file:///c:/Engineering%20Academy/curriculum/06-software-architecture/README.md) | Modular Monolith, DDD, Hexagonal, Design Patterns, System Design & ADRs | Tier 3 & 4 |
| [07 — Security Engineering](file:///c:/Engineering%20Academy/curriculum/07-security-engineering/README.md) | Threat Modeling (STRIDE), Kriptografi praktis, OWASP Top 10, Secrets, Container Security | Tier 3 & 4 |
| [10 — Production Engineering & SRE](file:///c:/Engineering%20Academy/curriculum/10-production-engineering/README.md) | SLI/SLO, Error Budget, Four Golden Signals, Circuit Breaker, Chaos Engineering | Tier 4 |

---

## 4. Cara Belajar, Skill Pendamping & Peringatan Kejujuran AI

1. **Belajar Mandiri:** Baca modul `curriculum/<domain>/`, kerjakan lab di [exercises/](file:///c:/Engineering%20Academy/exercises/README.md) dan proyek nyata di [projects/](file:///c:/Engineering%20Academy/projects/README.md), lalu uji ingatan di [assessments/](file:///c:/Engineering%20Academy/assessments/README.md).
2. **Kenapa Modul di `curriculum/` Sengaja Ringkas?** Repo ini bukan buku ensiklopedia ribuan halaman, melainkan **ruang belajar terstruktur** (peta materi, model mental, aturan tutor, latihan teruji, memori, & rapor metrik) agar pengalaman belajarmu menyerupai kursus intensif berbayar. Penjelasan bertahap yang hidup dan interaktif diberikan oleh AI tutor sesuai [AGENTS.md](file:///c:/Engineering%20Academy/AGENTS.md)—memberi petunjuk pelan-pelan dan membiarkan **kamu menulis kode sendiri**.
3. **Peringatan Jujur Soal AI (Waspada Halusinasi):** AI agent tetap bisa salah menebak, mengarang nama API, atau keliru menjelaskan detail sintaks. Karena itu, **jangan pernah menelan jawaban AI mentah-mentah**—selalu buktikan dengan menjalankan tes otomatis (`node --test` / `python`), cek dokumentasi resmi, dan terapkan prinsip [AI-Assisted Engineering Bernalar Kritis](file:///c:/Engineering%20Academy/curriculum/02-programming/prog-ai-assisted-engineering.md).
4. **Skill Tambahan yang Sangat Disarankan:** Saat memakai repo ini bersama AI coding agent, pasang atau aktifkan skill pendamping berikut agar tutor jauh lebih nyaman dipakai:
   - **`ponytail`:** Menjaga contoh dan kode proyekmu tetap sederhana, bebas abstraksi berlebihan (*anti-bloat*).
   - **`humanizer`:** Membuat gaya penjelasan AI terasa hangat dan natural seperti mentor manusia, bukan teks kaku.
   - **`i-have-adhd`:** Memecah jawaban menjadi langkah ringkas, langsung ke inti, dan satu langkah berikutnya agar tidak kewalahan membaca dinding teks.
5. **Validasi & Kontribusi:** Lihat [CONTRIBUTING.md](file:///c:/Engineering%20Academy/CONTRIBUTING.md) dan jalankan validator tanpa library tambahan:
   ```bash
   node scripts/validate.mjs
   ```

---

## 5. Kebijakan Atribusi & Lisensi

Seluruh `44` sumber teregistrasi di [source-registry.yaml](file:///c:/Engineering%20Academy/research/source-registry.yaml), diaudit di [source-repository-audit.md](file:///c:/Engineering%20Academy/docs/research/source-repository-audit.md), dan dicek kepatuhan lisensinya di [license-compliance-report.md](file:///c:/Engineering%20Academy/docs/research/license-compliance-report.md). Struktur serta penjelasan orisinal repo ini berlisensi [MIT](file:///c:/Engineering%20Academy/LICENSE) dengan tetap menghormati hak cipta dan ketentuan `CC-BY-SA-4.0`, `CC-BY-4.0`, `Apache-2.0`, dan `CC0-1.0` pada masing-masing modul.
