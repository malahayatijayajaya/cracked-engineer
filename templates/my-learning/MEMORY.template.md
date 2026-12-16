# Memori & Peta Kurikulum Lengkap (`MEMORY.md`)

> File utama (*master memory*) tutor lintas sesi chat. Menyimpan profil belajar personalmu, seluruh peta kurikulum (**Tier 0–5: `46` modul kompetensi + mini-project + ujian**) dalam bentuk checklist, hal yang belum dipahami, log miskonsepsi, dan antrean *spaced review*. Diperbarui otomatis (*write-through*) di setiap milestone.

---

## 1. Profil Pelajar & Status Terakhir (Cold-Start Snapshot)

- **Nama Pelajar:** `{{NAMA_PELAJAR}}`
- **Level Awal (Hasil Kalibrasi):** `{{LEVEL_AWAL}}` *(contoh: Tier 0 Pemula Nol / Dasar HTML-JS / Early Intermediate)*
- **Masalah Utama yang Ingin Diatasi:** `{{MASALAH_UTAMA}}`
- **Mode Jalur Belajar (*Track*):** `{{MODE_JALUR}}` *(Track A: Eren Mode Full-Stack -> AI Engineer | Track B: Fokus Peran/Bahasa)*
- **Kenyamanan Matematika & Jembatan Nol:** `{{KENYAMANAN_MATEMATIKA}}` *(Aktifkan Jembatan Matematika dari Nol jika belum akrab dengan fungsi/logaritma/kalkulus)*
- **Bahasa Pemrograman Utama Awal:** `{{BAHASA_AWAL}}` *(Eren Mode: HTML, CSS, JS, React, Python; atau opsi Go/Rust/C++/C#/Swift/Kotlin/PHP)*
- **Tanggal Sinkronisasi Terakhir:** `{{TANGGAL_MULAI}}`
- **Progress Keseluruhan:** `0 / 46` modul selesai
- **Node Kurikulum Aktif:** `{{TOPIK_AKTIF}}`
- **Tahap Kompetensi Saat Ini (`Stage A–F`):** `Stage A (Baru Mulai)`
- **Proyek Praktik Aktif:** `my-learning/projects/01-.../`

---

## 2. Peta Kurikulum Lengkap (Centang `[x]` Setelah Lulus Stage A–E)

> **Aturan Centang:** Sebuah modul dicentang `[x]` hanya jika sudah melewati **Stage A (Paham), B–C (Implementasi & Test Hijau), D (Analisis Edge Case/Trade-off)**, dan **Nilai Rapor** di [COMPETENCY-SCORECARD.md](../../assessments/README.md) *(saat menyalin ke `my-learning/MEMORY.md`, ubah prefix link `../../` menjadi `../` dan arahkan link rapor ini ke `./COMPETENCY-SCORECARD.md`)* minimal **`85 / 100`** (tanpa metrik `M1–M5` di bawah `3.5` atau komponen di bawah `70`). Skor di bawah `85` wajib menuntaskan **Remedial Cerdas** terlebih dahulu. Untuk *Jalur Fokus Topik Tertentu*, tandai modul yang sengaja dilewati dengan catatan *(Opsional / Di luar fokus saat ini)* sambil tetap menyelesaikan prasyarat fondasi wajibnya.

### Tier 0 — Pemanasan (Zero-IT Onboarding)
- [ ] **0.1 Orientasi Komputer, Web & Kamus Istilah:** [start-here-zero-to-one.md](../../docs/onboarding/start-here-zero-to-one.md)
- [ ] **0.2 Cek Alat & Eksperimen Awal:** Jalankan tes pemanasan [01-js-basics.test.js](../../exercises/starter/tier-1/01-js-basics.test.js) & buka [02-html-css-card.html](../../exercises/starter/tier-1/02-html-css-card.html)

---

### Tier 1 — Fondasi Engineering & Berpikir Sistematis (`10` Modul + `3` Mini-Project + `1` Ujian Tier)
*Target: Berpikir sistematis, berkolaborasi dengan AI tanpa kehilangan nalar, menulis kode JS & Python teruji, membuat web HTML/CSS/DOM tanpa framework, serta memakai Git & CLI dasar.*

- [ ] **1. `prog-systematic-thinking`** — [Cara Berpikir Sistematis, Dekomposisi & Debugging](../../curriculum/02-programming/prog-systematic-thinking.md) | *Prasyarat: `-`*
- [ ] **2. `prog-fundamentals-core`** — [Variabel, Tipe Data, Percabangan, Loop, Fungsi & Scope](../../curriculum/02-programming/prog-fundamentals-core.md) | *Prasyarat: `-`*
- [ ] **3. `prog-ai-assisted-engineering`** — [Prompting Efektif & Engineering dengan AI Bernalar Kritis](../../curriculum/02-programming/prog-ai-assisted-engineering.md) | *Prasyarat: `prog-systematic-thinking`*
- [ ] **Mini-Project 1:** Aplikasi CLI Dasar (Kalkulator / Konverter) + Rencana IPO & Unit Test *(gabungan Modul 1–3)*
- [ ] **4. `devops-linux-cli-git`** — [Linux, Terminal/CLI, Git & Alur Kerja GitHub](../../curriculum/09-devops/devops-linux-cli-git.md) | *Prasyarat: `-`*
- [ ] **5. `prog-oop-fp-modules`** — [Error Handling, Modul, OOP & Pemrograman Fungsional](../../curriculum/02-programming/prog-oop-fp-modules.md) | *Prasyarat: `prog-fundamentals-core`*
- [ ] **6. `prog-language-data-structures`** — [Struktur Data Bawaan (Array, Map, Set, Dict) & Debugging](../../curriculum/02-programming/prog-language-data-structures.md) | *Prasyarat: `prog-fundamentals-core`*
- [ ] **Mini-Project 2:** CLI Pengelola Data Modular + Git Branch & Commit Rapi *(gabungan Modul 4–6)*
- [ ] **7. `prog-async-concurrency-patterns`** — [Pemrograman Asinkron, Promise, Async/Await & Event Loop](../../curriculum/02-programming/prog-async-concurrency-patterns.md) | *Prasyarat: `prog-oop-fp-modules`*
- [ ] **8. `fe-html-css-layout`** — [HTML5 Semantik, CSS Box Model, Flexbox, Grid & Responsif](../../curriculum/04-frontend-engineering/fe-html-css-layout.md) | *Prasyarat: `-`*
- [ ] **9. `fe-dom-browser-js`** — [Browser Runtime, DOM Tree, Event, Form & Web Fetch API](../../curriculum/04-frontend-engineering/fe-dom-browser-js.md) | *Prasyarat: `fe-html-css-layout`, `prog-oop-fp-modules`*
- [ ] **10. `testing-fundamentals-unit`** — [Dasar Pengujian & Unit Testing Otomatis](../../curriculum/08-testing/testing-fundamentals-unit.md) | *Prasyarat: `prog-oop-fp-modules`, `devops-linux-cli-git`*
- [ ] **Mini-Project 3:** Web Interaktif Tanpa Framework + Fetch Async & Unit Test *(gabungan Modul 7–10)*
- [ ] **Ujian & Capstone Tier 1:** [Evaluasi Tier 1](../../assessments/tier-1-assessment.md) + [Proyek CLI Task Tracker & Web Viewer](../../projects/tier-1-foundations-cli-and-layout.md)

---

### Tier 2 — Inti Computer Science, CLI Automation & Database (`14` Modul + `4` Mini-Project + `1` Ujian Tier)
*Target: Menguasai Big-O, struktur data & algoritma inti, otomasi shell/data, cara kerja memori/OS/jaringan, serta desain SQL, Index B-Tree, NoSQL/Redis, dan transaksi ACID PostgreSQL.*

- [ ] **11. `devops-shell-data-automation`** — [Shell Scripting, Format Data (`JSON`/`YAML`/`CSV`) & Regex](../../curriculum/09-devops/devops-shell-data-automation.md) | *Prasyarat: `devops-linux-cli-git`, `prog-fundamentals-core`*
- [ ] **12. `cs-math-discrete-probability`** — [Matematika CS (Logika Diskrit, Kombinatorika, Probabilitas)](../../curriculum/01-computer-science/cs-math-discrete-probability.md) | *Prasyarat: `prog-fundamentals-core`*
- [ ] **13. `cs-architecture-memory-basics`** — [Arsitektur Komputer, Memori, Cache, Bitwise & Encoding](../../curriculum/01-computer-science/cs-architecture-memory-basics.md) | *Prasyarat: `prog-fundamentals-core`*
- [ ] **14. `cs-algorithm-analysis-big-o`** — [Analisis Algoritma & Kompleksitas Asimtotik (Big-O)](../../curriculum/01-computer-science/cs-algorithm-analysis-big-o.md) | *Prasyarat: `prog-fundamentals-core`, `cs-math-discrete-probability`*
- [ ] **Mini-Project 4:** Parser Log CLI & Benchmark Big-O *(gabungan Modul 11–14)*
- [ ] **15. `cs-data-structures-linear`** — [Struktur Data Linear (Array, Linked List, Stack, Queue)](../../curriculum/01-computer-science/cs-data-structures-linear.md) | *Prasyarat: `prog-language-data-structures`, `cs-architecture-memory-basics`, `cs-algorithm-analysis-big-o`*
- [ ] **16. `cs-data-structures-hash-tables`** — [Hash Tables & Resolusi Tabrakan (*Collision Resolution*)](../../curriculum/01-computer-science/cs-data-structures-hash-tables.md) | *Prasyarat: `cs-data-structures-linear`*
- [ ] **17. `cs-recursion-and-trees`** — [Rekursi, Binary Search, Tree, BST, Heap & Trie](../../curriculum/01-computer-science/cs-recursion-and-trees.md) | *Prasyarat: `cs-data-structures-linear`*
- [ ] **Mini-Project 5:** Mesin Autocomplete (Trie) & Custom Hash Map *(gabungan Modul 15–17)*
- [ ] **18. `cs-algorithms-sorting-graphs-dp`** — [Sorting, Graph (BFS/DFS), Dynamic Programming & NP-Completeness](../../curriculum/01-computer-science/cs-algorithms-sorting-graphs-dp.md) | *Prasyarat: `cs-recursion-and-trees`, `cs-data-structures-hash-tables`*
- [ ] **19. `cs-os-processes-concurrency`** — [Sistem Operasi, Proses, Thread, Lock & Concurrency](../../curriculum/01-computer-science/cs-os-processes-concurrency.md) | *Prasyarat: `cs-architecture-memory-basics`, `cs-data-structures-linear`*
- [ ] **20. `cs-networking-fundamentals`** — [Jaringan Komputer (TCP/IP, DNS, HTTP, Dasar TLS)](../../curriculum/01-computer-science/cs-networking-fundamentals.md) | *Prasyarat: `cs-os-processes-concurrency`*
- [ ] **Mini-Project 6:** Simulasi Worker Queue Konkuren & Mini HTTP Client *(gabungan Modul 18–20)*
- [ ] **21. `db-relational-sql-design`** — [Model Relasional, SQL, Normalisasi & Desain Database](../../curriculum/03-database-engineering/db-relational-sql-design.md) | *Prasyarat: `prog-language-data-structures`*
- [ ] **22. `db-indexing-and-query-optimization`** — [B-Tree/Hash Index, Query Plan (`EXPLAIN`) & Tuning Performa](../../curriculum/03-database-engineering/db-indexing-and-query-optimization.md) | *Prasyarat: `db-relational-sql-design`, `cs-recursion-and-trees`, `cs-data-structures-hash-tables`*
- [ ] **23. `db-transactions-acid-postgresql`** — [Transaksi, ACID, Isolation Level, PostgreSQL & Backup](../../curriculum/03-database-engineering/db-transactions-acid-postgresql.md) | *Prasyarat: `db-indexing-and-query-optimization`, `cs-os-processes-concurrency`*
- [ ] **24. `db-nosql-search-migrations`** — [NoSQL, Redis, Full-Text Search & Migrasi Zero-Downtime](../../curriculum/03-database-engineering/db-nosql-search-migrations.md) | *Prasyarat: `db-relational-sql-design`*
- [ ] **Mini-Project 7:** Skema Buku Besar ACID + Rencana Migrasi Expand-and-Contract *(gabungan Modul 21–24)*
- [ ] **Ujian & Capstone Tier 2:** [Evaluasi Tier 2](../../assessments/tier-2-assessment.md) + [Proyek Custom LRU Engine & Buku Besar PostgreSQL](../../projects/tier-2-cs-storage-and-query-engine.md)

---

### Tier 3 — Sistem Full-Stack, Protokol Modern, Kualitas & Keamanan (`10` Modul + `3` Mini-Project + `1` Ujian Tier)
*Target: Membangun sistem Full-Stack aman & idempotent (React/Next.js + REST/SSE/Webhooks), tes DB nyata, pertahanan OWASP, dan arsitektur Modular Monolith DDD.*

- [ ] **25. `fe-react-nextjs-state`** — [React, Next.js, State Management & Data Fetching](../../curriculum/04-frontend-engineering/fe-react-nextjs-state.md) | *Prasyarat: `fe-dom-browser-js`*
- [ ] **26. `fe-a11y-perf-testing-security`** — [Aksesibilitas (WCAG), Performa Frontend, Testing & XSS/CSP](../../curriculum/04-frontend-engineering/fe-a11y-perf-testing-security.md) | *Prasyarat: `fe-react-nextjs-state`, `testing-fundamentals-unit`*
- [ ] **27. `be-http-rest-api-architecture`** — [HTTP, Desain REST API, Routing/Service/Repository Berlapis](../../curriculum/05-backend-engineering/be-http-rest-api-architecture.md) | *Prasyarat: `prog-oop-fp-modules`, `cs-networking-fundamentals`, `db-relational-sql-design`*
- [ ] **Mini-Project 8:** UI React Aksesibel + REST API Berlapis *(gabungan Modul 25–27)*
- [ ] **28. `be-auth-validation-error-handling`** — [Autentikasi, Otorisasi, Sesi, Validasi & Error Handling](../../curriculum/05-backend-engineering/be-auth-validation-error-handling.md) | *Prasyarat: `be-http-rest-api-architecture`*
- [ ] **29. `be-caching-jobs-rate-limiting`** — [Caching, Background Jobs, Rate Limiting & Backend Testing](../../curriculum/05-backend-engineering/be-caching-jobs-rate-limiting.md) | *Prasyarat: `be-auth-validation-error-handling`, `db-indexing-and-query-optimization`, `cs-data-structures-hash-tables`*
- [ ] **30. `be-realtime-webhooks-api-protocols`** — [WebSockets, SSE, Webhooks Aman & REST/GraphQL/gRPC](../../curriculum/05-backend-engineering/be-realtime-webhooks-api-protocols.md) | *Prasyarat: `be-http-rest-api-architecture`, `prog-async-concurrency-patterns`*
- [ ] **Mini-Project 9:** Layanan Auth + Rate Limiter + Webhook HMAC Receiver *(gabungan Modul 28–30)*
- [ ] **31. `sec-fundamentals-threat-modeling`** — [Dasar Keamanan, Kriptografi Praktis & Threat Modeling (STRIDE)](../../curriculum/07-security-engineering/sec-fundamentals-threat-modeling.md) | *Prasyarat: `cs-networking-fundamentals`*
- [ ] **32. `sec-appsec-owasp-db-secrets`** — [OWASP AppSec, Keamanan Auth/DB, Secrets & Audit Dependensi](../../curriculum/07-security-engineering/sec-appsec-owasp-db-secrets.md) | *Prasyarat: `sec-fundamentals-threat-modeling`, `be-auth-validation-error-handling`, `db-transactions-acid-postgresql`*
- [ ] **33. `testing-integration-e2e-perf-review`** — [Integration, API, DB, E2E, Load Testing & Code Review](../../curriculum/08-testing/testing-integration-e2e-perf-review.md) | *Prasyarat: `testing-fundamentals-unit`, `be-http-rest-api-architecture`*
- [ ] **34. `arch-modular-monolith-ddd-patterns`** — [Modular Monolith, Hexagonal, DDD, SOLID & Design Patterns](../../curriculum/06-software-architecture/arch-modular-monolith-ddd-patterns.md) | *Prasyarat: `be-caching-jobs-rate-limiting`, `cs-algorithms-sorting-graphs-dp`*
- [ ] **Mini-Project 10:** Audit OWASP + Refactor Modul ke Hexagonal/DDD *(gabungan Modul 31–34)*
- [ ] **Ujian & Capstone Tier 3:** [Evaluasi Tier 3](../../assessments/tier-3-assessment.md) + [Proyek SaaS Modular Monolith Multi-Tenant](../../projects/tier-3-modular-monolith-saas-api.md)

---

### Tier 4 — Software Architect, Sistem AI & Produksi (`6` Modul + `2` Mini-Project + `1` Ujian Akhir)
*Target: Merancang sistem terdistribusi tahan banting, kontrak OpenAPI, 12-Factor, arsitektur AI/RAG terukur, menulis ADR, container/CI-CD aman, serta menjaga SLO/Chaos produksi.*

- [ ] **35. `cs-distributed-systems-fundamentals`** — [Sistem Terdistribusi (Konsensus, Replikasi, CAP/PACELC)](../../curriculum/01-computer-science/cs-distributed-systems-fundamentals.md) | *Prasyarat: `cs-networking-fundamentals`, `db-transactions-acid-postgresql`, `cs-algorithms-sorting-graphs-dp`*
- [ ] **36. `arch-system-design-event-driven`** — [System Design, Arsitektur Event-Driven, Queue & Trade-Offs](../../curriculum/06-software-architecture/arch-system-design-event-driven.md) | *Prasyarat: `arch-modular-monolith-ddd-patterns`, `cs-distributed-systems-fundamentals`*
- [ ] **37. `arch-api-contracts-and-ai-apps`** — [Kontrak OpenAPI, 12-Factor & Arsitektur Sistem AI/RAG Produksi](../../curriculum/06-software-architecture/arch-api-contracts-and-ai-apps.md) | *Prasyarat: `arch-modular-monolith-ddd-patterns`, `prog-ai-assisted-engineering`*
- [ ] **Mini-Project 11:** Spesifikasi OpenAPI + Transactional Outbox / Port AI + Eval *(gabungan Modul 35–37)*
- [ ] **38. `devops-containers-cicd-iac-cloud`** — [Docker, Nginx, CI/CD, Infrastruktur Cloud, IaC & Observability](../../curriculum/09-devops/devops-containers-cicd-iac-cloud.md) | *Prasyarat: `devops-linux-cli-git`, `be-http-rest-api-architecture`, `testing-integration-e2e-perf-review`*
- [ ] **39. `sec-infra-incident-response`** — [Keamanan Infrastruktur & Respons Insiden Keamanan](../../curriculum/07-security-engineering/sec-infra-incident-response.md) | *Prasyarat: `sec-appsec-owasp-db-secrets`, `devops-containers-cicd-iac-cloud`*
- [ ] **40. `prod-sre-slos-resilience-chaos`** — [SRE, SLO/Error Budget, Fault Tolerance, Chaos Engineering & Tracing](../../curriculum/10-production-engineering/prod-sre-slos-resilience-chaos.md) | *Prasyarat: `arch-system-design-event-driven`, `devops-containers-cicd-iac-cloud`*
- [ ] **Mini-Project 12:** Pipeline Docker + Nginx + Simulasi Insiden & Runbook SRE *(gabungan Modul 38–40)*
- [ ] **Ujian & Capstone Akhir Tier 4:** [Evaluasi Tier 4](../../assessments/tier-4-assessment.md) + [Proyek Platform Event-Driven & Paket SRE](../../projects/tier-4-distributed-resilient-architecture.md)

---

### Tier 5 — Spesialisasi AI Engineer (`6` Modul Inti Domain `11-ai-engineering`)
*Target: Menguasai matematika AI, classical ML, Neural Networks & Transformers, RAG hibrida, AI Agents/MCP, serta Evals, LLMOps & keamanan AI (`OWASP LLM`), didampingi [Perpustakaan AI Engineer (`164` Referensi)](../../docs/curriculum/ai-engineer/README.md).*

- [ ] **41. `ai-math-and-data-foundations`** — [Matematika AI (Aljabar Linear, Kalkulus, Probabilitas) & Persiapan Data](../../curriculum/11-ai-engineering/ai-math-and-data-foundations.md) | *Prasyarat: `cs-math-discrete-probability`, `devops-shell-data-automation`*
- [ ] **42. `ai-classical-ml-and-evaluation`** — [Classical Machine Learning, Bias-Variance & Evaluasi Model](../../curriculum/11-ai-engineering/ai-classical-ml-and-evaluation.md) | *Prasyarat: `ai-math-and-data-foundations`, `prog-language-data-structures`*
- [ ] **43. `ai-deep-learning-and-transformers`** — [Neural Networks, Backpropagation, Embeddings & Transformer](../../curriculum/11-ai-engineering/ai-deep-learning-and-transformers.md) | *Prasyarat: `ai-classical-ml-and-evaluation`*
- [ ] **44. `ai-rag-and-vector-retrieval`** — [RAG Pipelines, Vector Search, Hybrid Retrieval & Batas Konteks](../../curriculum/11-ai-engineering/ai-rag-and-vector-retrieval.md) | *Prasyarat: `ai-deep-learning-and-transformers`, `db-nosql-search-migrations`*
- [ ] **45. `ai-agents-tools-and-mcp`** — [AI Agents, Structured Outputs, Tool Calling, ReAct & MCP](../../curriculum/11-ai-engineering/ai-agents-tools-and-mcp.md) | *Prasyarat: `ai-rag-and-vector-retrieval`, `be-http-rest-api-architecture`*
- [ ] **46. `ai-evals-llmops-and-safety`** — [Automated AI Evals, Optimasi Inferensi, LLMOps & Keamanan AI](../../curriculum/11-ai-engineering/ai-evals-llmops-and-safety.md) | *Prasyarat: `ai-agents-tools-and-mcp`, `sec-appsec-owasp-db-secrets`*

---

## 3. Peta Pemahaman Aktif (Sudah Paham vs Belum Paham)

### Sudah Dipahami dengan Baik
- `{{PAHAM_AWAL}}`

### Belum Paham / Masih Perlu Latihan
- `{{BELUM_PAHAM_AWAL}}`

---

## 4. Log Miskonsepsi & Kesalahan Berulang

> Format: `[Tanggal] Modul — Kesalahan yang terjadi -> Akar masalah -> Cara berpikir yang benar -> Status (Aktif / Teratasi)`

- *(Belum ada miskonsepsi tercatat)*

---

## 5. Preferensi Gaya Belajar & Kepribadian Tutor (*Adaptive Persona Profile*)

> Tutor wajib membaca bagian ini di awal setiap sesi dan **menyesuaikan nada, tempo, kedalaman definisi, serta cara pendampingan** sesuai karakter pelajar.

- **Sapaan yang Disukai:** `{{NAMA_PELAJAR}}` *(gunakan nama panggilan saja tanpa julukan yang tidak diminta)*
- **Nada Bicara Wajib (Sepanjang Sesi):** `Ramah, santai, akrab, sabar, dan peduli — konsisten saat menyapa, menjelaskan teori, membedah error, maupun memberi flashcard (tidak kaku seperti diktat, dan tidak lebay)`
- **Urutan Penjelasan Sebelum Praktik (Alur Wajib 3 Fase per Materi):** `Fase 1 — Paparkan SELURUH materi topik terkait sampai tuntas (definisi akademis LENGKAP untuk setiap istilah/kata kunci yang muncul di contoh termasuk let, const, identifier, operator, dll. + analogi sehari-hari + bedah contoh baris-per-baris) -> buka sesi tanya jawab sampai pelajar puas & siap -> Fase 2 — Baru masuk ke Soal konsep/output -> Fase 3 — Baru masuk ke Praktek menulis kode`
- **Aturan Soal Latihan & Volume Praktik:** `1) Setiap soal wajib punya konteks cerita nyata, aturan input/output, contoh output, dan instruksi jelas yang disampaikan di CHAT, sedangkan file praktek tetap bersih hanya berisi arahan singkat + perintah terminal; 2) DILARANG keras memakai cara/operator/sintaks yang belum diajarkan di Fase 1; 3) Porsi latihan 2x lipat lebih banyak, dan diberikan SATU PER SATU (1 latihan per giliran chat -> balas "sudah" -> review -> baru lanjut latihan berikutnya)`
- **Alur Proyek 2-Tahap (Guided -> Transfer Mandiri):** `Tahap 1: Mini-Project Terbimbing gaya freeCodeCamp (1 langkah kecil per chat -> pelajar balas "sudah" -> review -> lanjut langkah berikutnya). Tahap 2: Project Mandiri penuh di konteks BARU (berbeda dari Tahap 1, memakai logika/rumus/sintaks yang sama persis) dikerjakan sendiri oleh pelajar`
- **Frekuensi Evaluasi (Flashcard, UTS & UAS):** `Harian: Flashcard Kilat tiap 2–3 sub-materi | UTS Mini: Kuis Pilihan Ganda (5–8 soal + Error Detective) | UAS Tier: Pilihan Ganda (30%) + Essay (30%) + Project (40%), KKM 85 + Remedial Cerdas`
- **Analogi Favorit & Konteks Target:** `{{KONTEKS_TARGET}}` *(misal: aplikasi web sehari-hari, langkah memasak, sistem rumah tangga)*
- **Hal yang Perlu Dihindari Tutor:** `Jangan memotong materi atau melempar soal/praktek sebelum seluruh materi selesai dipaparkan dan pelajar puas bertanya; jangan melewatkan definisi keyword di contoh; jangan beri soal tanpa konteks/arahan jelas; jangan selipkan sintaks/operator yang belum diajarkan; jangan menumpuk banyak latihan atau menyuruh buat 1 mini-project utuh sekaligus dalam 1 chat; jangan pakai nada kaku seperti diktat`

---

## 6. Log Refleksi & Perbaikan Diri Tutor (*Tutor Self-Improvement Log*)

> Format: `[Tanggal] Masukan / Sinyal Pelajar -> Akar Masalah Tutor -> Penyesuaian Permanen -> Status`

- *(Belum ada catatan penyesuaian)*

---

## 7. Antrean Ulasan Berkala (*Spaced Retention*)

Mengikuti interval `1 -> 3 -> 7 -> 14 -> 21 -> 60` hari dari [learning-experience-design.md](../../docs/learning-methodology/learning-experience-design.md). Jika gagal *zero-hint recall*, interval di-reset ke `1` hari.

| Topik (`topic_id`) | Tahap (`A–F`) | Terakhir Diuji | Jadwal Ulasan Berikutnya | Interval (Hari) | Catatan |
| :--- | :---: | :---: | :---: | :---: | :--- |
| `{{TOPIK_AKTIF}}` | `Belum Mulai` | `-` | `-` | `1` | Menunggu sesi awal |
