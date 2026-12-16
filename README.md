<div align="center">

# Engineering Academy

**Dari Nol Sampai Software Architect & AI Engineer — Bukan Sekadar Bisa Coding, Tapi Paham Cara Sistem Bekerja.**

[![Domains](https://img.shields.io/badge/Domains-11-0f172a?style=for-the-badge)](docs/curriculum/curriculum-overview.md)
[![Modules](https://img.shields.io/badge/Competency_Nodes-46-2563eb?style=for-the-badge)](knowledge-graph/graph.json)
[![AI Library](https://img.shields.io/badge/AI_References-164_Verified-7c3aed?style=for-the-badge)](docs/curriculum/ai-engineer/README.md)
[![KKM](https://img.shields.io/badge/Mastery_Standard-KKM_85-059669?style=for-the-badge)](docs/learning-methodology/learning-experience-design.md)
[![License](https://img.shields.io/badge/License-MIT-f59e0b?style=for-the-badge)](LICENSE)

*Di era AI bisa mengetikkan ratusan baris kode dalam 3 detik, yang paling mahal bukan lagi siapa yang hafal sintaks—melainkan engineer yang paham **arsitektur, memori, database, keamanan, dan ilmu AI** di balik layar.*

</div>

---

## Kenapa Repo Ini Dibuat?

Banyak orang mulai belajar coding hari ini dengan cara *vibe coding*: minta AI membuatkan aplikasi, copy-paste, jalan sebentar, lalu panik saat muncul bug aneh di produksi, database melambat, atau biaya API AI membengkak tanpa tahu baris mana yang salah.

**Engineering Academy** membalik cara belajar itu. Kamu tidak diajari menjadi penumpang yang berharap AI selalu menebak benar—kamu dilatih menjadi **pilot yang memegang kendali sistem secara utuh**: dari nol (`Tier 0`), naik ke Full-Stack & Computer Science (`Tier 1–3`), merancang arsitektur produksi (`Tier 4`), hingga membangun sistem **AI Engineer** (`Tier 5`) dengan fondasi matematika, ML, Transformer, RAG, Agents/MCP, dan Evals yang dalam.

---

## Cheat Code Mindset (Pegang Ini Sepanjang Perjalanan)

> Jika kamu hanya ingat 5 prinsip dari seluruh repo ini, pegang 5 *cheat code* berikut:

1. **`Sintaks itu murah, nalar arsitektur itu mahal.`** AI bisa membantumu menulis fungsi dalam hitungan detik, tapi keputusan memilih struktur data, indeks database, batas keamanan, dan strategi RAG tetap di tanganmu.
2. **`2 menit merancang IPO > 2 jam menebak bug.`** Selalu petakan **Input -> Process -> Output** dan *edge case* sebelum menyentuh editor kode.
3. **`80% kekuatan AI Engineer adalah Software Engineering.`** API yang rapi, PostgreSQL & search, async/error handling, testing, dan security adalah tulang punggung aplikasi AI di dunia nyata.
4. **`Tes otomatis adalah hakim terakhir.`** Kode yang "kelihatannya jalan di layar" masih berstatus tebakan sampai unit test dan *edge case* membuktikannya hijau.
5. **`Pahami cara kerja dari nol, bukan sekadar memanggil SDK.`** Saat RAG salah ambil konteks atau LLM melambat, pemahaman vektor, *attention*, dan *evals* yang menyelamatkanmu.

---

## Peta Perjalanan: `Tier 0 -> Software Architect -> AI Engineer`

```mermaid
flowchart LR
    T0["Tier 0: Zero-IT Onboarding"] --> T1["Tier 1: Thinking, Python/JS, Web & Git"]
    T1 --> T2["Tier 2: CS Core, Big-O, OS, Net & SQL/ACID"]
    T2 --> T3["Tier 3: Full-Stack, APIs, Security & DDD"]
    T3 --> T4["Tier 4: Distributed Systems, AI Apps & SRE"]
    T4 --> T5["Tier 5: AI Engineer (Math, ML, Transformers, RAG, Agents, Evals)"]
```

Kurikulum ini menyatukan **Pillar A (Fundamental Ilmu Komputer)** dan **Pillar B (Engineering Praktis & Produksi)** ke dalam **11 domain** dan **46 node kompetensi** bebas siklus ([graph.json](knowledge-graph/graph.json)), diramu dari sumber terbuka terkurasi (`MIT`, `Apache-2.0`, `CC-BY-4.0`, `CC-BY-SA-4.0`, `CC0-1.0`) serta praktik industri (`Google SRE`, `Netflix`, `Stripe`, `Cloudflare`).

### 11 Domain Kurikulum

| Domain | Fokus Kompetensi Utama | Mulai di Tier |
| :--- | :--- | :---: |
| [02 - Pemrograman (`Python` & `JS`)](curriculum/02-programming/README.md) | Cara berpikir sistematis, variabel, kontrol alur, fungsi, OOP/FP, struktur data bawaan, async | Tier 1 |
| [04 - Frontend (`HTML/CSS` -> `React`)](curriculum/04-frontend-engineering/README.md) | HTML5 semantik, Flexbox, Grid, DOM aman, React, Next.js, WCAG, pertahanan XSS | Tier 1 & 3 |
| [08 - Kualitas & Testing](curriculum/08-testing/README.md) | Unit test (`node:test` & `unittest`), tes integrasi API/DB asli, E2E, load testing | Tier 1 & 3 |
| [09 - DevOps & Infrastruktur](curriculum/09-devops/README.md) | Linux, Git aman, otomasi shell/JSON/YAML/Regex, Docker, Nginx, CI/CD, IaC | Tier 1 & 4 |
| [01 - Computer Science](curriculum/01-computer-science/README.md) | Matematika CS, memori, cache, Big-O, DSA, OS/concurrency, jaringan, sistem terdistribusi | Tier 2 & 4 |
| [03 - Database Engineering](curriculum/03-database-engineering/README.md) | Desain relasional, SQL, normalisasi, B-Tree/GIN index, `EXPLAIN`, ACID PostgreSQL, NoSQL | Tier 2 |
| [05 - Backend Engineering](curriculum/05-backend-engineering/README.md) | REST API berlapis, *Idempotency-Key*, auth/otorisasi, cache, queue, rate limiting, SSE/Webhooks | Tier 3 |
| [06 - Software Architecture](curriculum/06-software-architecture/README.md) | Modular Monolith, DDD, Hexagonal, design patterns, system design, OpenAPI, 12-Factor, ADR | Tier 3 & 4 |
| [07 - Security Engineering](curriculum/07-security-engineering/README.md) | Threat modeling STRIDE, kriptografi praktis, OWASP Top 10, secrets, keamanan infra & insiden | Tier 3 & 4 |
| [10 - Production Engineering & SRE](curriculum/10-production-engineering/README.md) | SLI/SLO, Error Budget, Four Golden Signals, Circuit Breaker, Chaos Engineering | Tier 4 |
| [11 - AI Engineering & Applied ML](curriculum/11-ai-engineering/README.md) | Matematika AI, Classical ML, Neural Nets & Transformers, RAG/Vector Search, Agents/MCP, Evals & Keamanan AI | Tier 2–5 |

---

## Sorotan Khusus: Jalur AI Engineer & Perpustakaan `164` Referensi

Repo ini dilengkapi jalur khusus menuju **AI Engineer** di [curriculum/11-ai-engineering/](curriculum/11-ai-engineering/README.md) dan arsip bacaan terverifikasi di [docs/curriculum/ai-engineer/](docs/curriculum/ai-engineer/README.md):

- **6 Modul Inti Terstruktur:** Mulai dari *AI Math & Data Foundations* -> *Classical ML & Evaluation* -> *Neural Networks & Transformers* -> *RAG & Vector Retrieval* -> *AI Agents, Tools & MCP* -> *Automated Evals, LLMOps & OWASP LLM Security*.
- **164 Sumber Terverifikasi Satu Per Satu:**
  - `51` kursus resmi Microsoft (`AI`, `ML`, `Data-Science`, `GenAI`, `AI Agents`, `MCP`, `EdgeAI`, jalur `AI-103`) & akademi lab AI besar ([01-official-courses-and-labs.md](docs/curriculum/ai-engineer/01-official-courses-and-labs.md)).
  - `47` kursus universitas top (Stanford `CS229`, `CS224N`, `CS324`, `CS336`, `CS231n`, MIT `6.S191`, UC Berkeley RDI, CMU), buku teks terbuka, & repo open-source ([02-universities-books-and-repos.md](docs/curriculum/ai-engineer/02-universities-books-and-repos.md)).
  - `32` paper & jurnal klasik/frontier ML & LLM ([03-papers-core-ml-and-llm.md](docs/curriculum/ai-engineer/03-papers-core-ml-and-llm.md)).
  - `34` paper RAG, Agents, Inference Systems, Evals & AI Safety ([04-papers-rag-agents-and-systems.md](docs/curriculum/ai-engineer/04-papers-rag-agents-and-systems.md)).

---

## Cara Mulai dalam 30 Detik

1. **Belajar Bersama AI Mentor (Direkomendasikan):**
   Buka chat AI di folder proyek ini lalu ketik `"Halo, saya baru clone repo ini dan mau belajar"`. Mengikuti aturan di [AGENTS.md](AGENTS.md), mentor akan memetakan pengalamanmu, kenyamanan matematika (*Math-from-Zero Bridge*), dan pilihan track di [learning-tracks.md](docs/curriculum/learning-tracks.md) (**Track A `Eren Mode`** untuk jalur utuh Full-Stack -> Architect -> AI Engineer, atau **Track B/C** untuk fokus peran/bahasa lain), lalu menyiapkan ruang belajarmu di `my-learning/` dari [templates/my-learning/](templates/my-learning/MEMORY.template.md).
2. **Belajar Mandiri Tanpa AI:**
   Pastikan `Node.js >= 22` terpasang (`node --version`), baca [panduan Tier 0](docs/onboarding/start-here-zero-to-one.md), jalankan `node --test exercises/starter/tier-1/01-js-basics.test.js`, dan jelajahi [gambaran kurikulum](docs/curriculum/curriculum-overview.md) serta [graf ketergantungan materi](docs/architecture/knowledge-dependency-graph.md).

---

## Sistem Belajar 3 Fase & Standar Kelulusan (`KKM 85`)

Di [learning-experience-design.md](docs/learning-methodology/learning-experience-design.md), kamu tidak dilempar ke soal sebelum benar-benar paham:

1. **Fase 1 — Paparan Utuh + Tanya Jawab:** Definisi akademis lengkap tiap istilah/keyword, analogi sehari-hari, bedah kode baris per baris, lalu ruang tanya jawab bebas sampai kamu benar-benar paham.
2. **Fase 2 — Soal Pemanasan & *Error Detective*:** Uji logika, tebak output, dan berburu bug tersembunyi menggunakan materi yang sudah diajarkan saja.
3. **Fase 3 — Praktek Kode & Proyek 2 Tahap:** Latihan bertahap satu per satu di terminal, diikuti proyek terbimbing (*guided step-by-step*) lalu proyek transfer mandiri di konteks baru.
4. **Evaluasi 3 Lapis (`KKM 85 / 100`):** *Flashcard* kilat harian, **UTS Pilihan Ganda**, dan **UAS** (`30%` PG + `30%` Essay + `40%` Project). Nilai di bawah `85` masuk **Remedial Cerdas** dengan latihan mikro terarah dan soal variasi baru sampai benar-benar lulus.

---

## Batasan Repo Ini (Biar Ekspektasi Tetap Realistis)

- **Yang hanya bisa datang dari dirimu sendiri:** konsistensi hadir saat bosan atau buntu menghadapi error, kejujuran menulis kode sendiri tanpa meminta AI membocorkan solusi, dan kemauan mengulang bagian yang masih lemah.
- **Yang di luar jangkauan repo gratis ini:** *code review* karier dari senior engineer manusia, biaya API model LLM/cloud berbayar saat skala produksi nyata, insiden trafik tim *on-call* sungguhan, serta sertifikat resmi & penyaluran kerja.

---

## Validasi, Arsitektur & Lisensi

Untuk mengecek seluruh tautan, skema YAML, daftar sumber, dan keutuhan graf kurikulum tanpa library eksternal (`Node.js >= 22`):

```bash
node scripts/validate.mjs
```

- **Peta Arsitektur Repo:** [repository-architecture.md](docs/architecture/repository-architecture.md) & [CONTRIBUTING.md](CONTRIBUTING.md)
- **Daftar & Audit Sumber:** `80` entri di [source-registry.yaml](research/source-registry.yaml), [source-repository-audit.md](docs/research/source-repository-audit.md), dan [license-compliance-report.md](docs/research/license-compliance-report.md)
- **Lisensi:** Karya orisinal repositori ini berlisensi [MIT](LICENSE) dengan tetap menghormati lisensi `CC-BY-SA-4.0`, `CC-BY-4.0`, `Apache-2.0`, dan `CC0-1.0` pada masing-masing sumber rujukan.

> *Setiap engineer senior yang hari ini terlihat tenang membaca log rumit pernah bingung melihat program pertamanya error. Kamu tidak tertinggal—ambil satu langkah kecil yang solid hari ini.*
