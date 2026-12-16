# Jalur Belajar (*Learning Tracks*), Peran IT, Bahasa & Jembatan Matematika

Dokumen ini memetakan pilihan jalur belajar saat pertama kali memulai Engineering Academy—**tanpa merusak urutan `40` node Software Engineering inti** dan dengan tambahan **Domain `11-ai-engineering` (`6` node)** di [graph.json](../../knowledge-graph/graph.json) (total `46` node). Seluruh jalur tetap memakai fondasi wajib (`prog-systematic-thinking`, `prog-fundamentals-core`) dan standar kelulusan **KKM `85 / 100`** ([learning-experience-design.md](../learning-methodology/learning-experience-design.md)).

---

## 1. Track A — `Eren Mode` *(Full Structured Path: Zero -> Full-Stack -> Software Architect -> AI Engineer)*

**Cocok untuk:** Pemula maupun pembangun produk yang ingin menguasai seluruh rantai rekayasa perangkat lunak modern dari nol sampai merancang sistem produksi dan sistem AI secara utuh.

- **Stack Utama:** `HTML5`, `CSS`, `JavaScript / TypeScript`, `React / Next.js`, `Python`, `SQL (PostgreSQL)`, `Git/Linux/Docker`.
- **Urutan Kurikulum:** Mengikuti seluruh `Tier 0 -> Tier 4` (`40` modul SWE utuh) + **Tier 5 / Domain `11-ai-engineering` (`6` modul AI Engineer)** (`46` modul total + mini-project + UTS Pilihan Ganda + UAS Capstone).
- **Perpustakaan Referensi AI Engineer (`164` Sumber Terverifikasi):** [docs/curriculum/ai-engineer/README.md](ai-engineer/README.md) (`51` kursus resmi Microsoft/lab AI + `47` universitas/buku/repo + `66` paper/jurnal AI).
- **Jembatan Matematika Otomatis:** Jika pelajar belum terbiasa dengan fungsi $f(x)$, logaritma, limit, atau aljabar linear, tutor mengaktifkan **Jembatan Matematika dari Nol** (Bagian 4 di bawah) sebelum masuk Tier 2 dan Tier 4 AI.

---

## 2. Track B — Jalur Fokus Peran Dunia IT (*Role-Focused Tracks*)

Digunakan saat pelajar baru memilih jalur spesifik sesuai target kariernya. Modul di luar fokus ditandai *(Opsional / Di luar fokus saat ini)* di `my-learning/MEMORY.md`, sementara prasyarat fondasinya tetap wajib lulus `>= 77`.

| Track Peran | Modul Inti di Kurikulum (`40` Node) | Sumber Eksternal Terkurasi ([source-registry.yaml](../../research/source-registry.yaml)) |
| :--- | :--- | :--- |
| **Frontend Engineer** | `prog-*` (Tier 1), `fe-html-css-layout`, `fe-dom-browser-js`, `fe-react-nextjs-state`, `fe-a11y-perf-testing-security`, `testing-fundamentals-unit`, `be-http-rest-api-architecture` | `mdn-learning-area`, `mdn-curriculum`, `js-33-concepts`, `playwright-testing` |
| **Backend Engineer** | `prog-*` (Tier 1), `cs-*` (Math, Big-O, Linear, Hash, Tree, OS, Net), `db-*` (semua), `be-*` (semua), `sec-appsec-*`, `arch-modular-monolith-ddd-patterns`, `testing-*` | `nodebestpractices`, `learn-postgresql`, `domain-driven-hexagon`, `system-design-primer` |
| **AI Engineer Bridge** | `prog-*` (khususnya `prog-ai-assisted-engineering`), `cs-math-discrete-probability`, `cs-algorithm-analysis-big-o`, `db-*`, `be-http-rest-api-architecture`, `be-caching-jobs-rate-limiting`, `sec-appsec-*`, `arch-api-contracts-and-ai-apps`, serta seluruh `6` modul di `11-ai-engineering` (`ai-math-and-data-foundations` -> `ai-classical-ml-and-evaluation` -> `ai-deep-learning-and-transformers` -> `ai-rag-and-vector-retrieval` -> `ai-agents-tools-and-mcp` -> `ai-evals-llmops-and-safety`) | [Perpustakaan AI Engineer (`164` Sumber)](ai-engineer/README.md), `dair-ai-prompt-engineering-guide`, `microsoft-generative-ai-for-beginners`, `microsoft-ai-agents-for-beginners`, `microsoft-mcp-for-beginners`, `ml-foundations-math`, `nn-zero-to-hero`, `microsoft-ml-for-beginners`, `owasp-llm-top10-genai` |
| **DevOps / SRE Engineer** | `prog-systematic-thinking`, `prog-fundamentals-core`, `devops-linux-cli-git`, `devops-shell-data-automation`, `cs-os-processes-concurrency`, `cs-networking-fundamentals`, `db-transactions-acid-postgresql`, `devops-containers-cicd-iac-cloud`, `sec-infra-incident-response`, `prod-sre-slos-resilience-chaos` | `devops-roadmap-milanm`, `devsecops-roadmap`, `devops-exercises`, `netflix-chaosmonkey`, `google-sre-resources`, `cloudflare-engineering-resources` |
| **Cybersecurity Specialist** | `prog-systematic-thinking`, `prog-fundamentals-core`, `devops-linux-cli-git`, `cs-os-processes-concurrency`, `cs-networking-fundamentals`, `db-transactions-acid-postgresql`, `be-auth-validation-error-handling`, `sec-fundamentals-threat-modeling`, `sec-appsec-owasp-db-secrets`, `sec-infra-incident-response` | `cybersecurity-skills`, `owasp-top10`, `devsecops-roadmap`, `cloudflare-engineering-resources` |
| **QA & Test Automation** | `prog-systematic-thinking`, `prog-fundamentals-core`, `prog-ai-assisted-engineering`, `devops-linux-cli-git`, `prog-oop-fp-modules`, `testing-fundamentals-unit`, `fe-dom-browser-js`, `fe-a11y-perf-testing-security`, `be-http-rest-api-architecture`, `testing-integration-e2e-perf-review` | `javascript-testing-best-practices`, `playwright-testing`, `superpowers-agent-skills` *(TDD)* |
| **Technical PM / Engineering Lead** | `prog-systematic-thinking`, `prog-ai-assisted-engineering`, `devops-linux-cli-git`, `db-relational-sql-design`, `be-http-rest-api-architecture`, `testing-integration-e2e-perf-review`, `arch-modular-monolith-ddd-patterns`, `arch-system-design-event-driven`, `arch-api-contracts-and-ai-apps`, `prod-sre-slos-resilience-chaos` | `awesome-engineering-team-management`, `elsewhen-project-guidelines`, `awesome-project-management`, `professional-programming`, `addyosmani-agent-skills`, `github-spec-kit` |

---

## 3. Track C — Ekspansi Bahasa Pemrograman Opsional

Kurikulum inti menggunakan **`JavaScript / TypeScript` + `Python` + `SQL` + `Shell`** agar konsep universal mudah dipahami. Setelah fondasi `prog-fundamentals-core` dan `prog-oop-fp-modules` kuat (atau jika pengguna baru memang membutuhkan bahasa spesifik untuk pekerjaannya), bahasa tambahan dapat dipasangkan lewat sumber terverifikasi berikut tanpa mengganggu peta utama:

| Bahasa | Fokus Penggunaan Umum | Referensi Latihan Terverifikasi (`MIT` / `Apache-2.0`) |
| :--- | :--- | :--- |
| **Go (`Golang`)** | Backend concurrency, CLI tooling, microservices, infrastruktur cloud | `learn-go-with-tests` (`MIT`), `exercism-go` (`MIT`) |
| **Rust** | Systems programming, memory safety tanpa GC, CLI/engine performa tinggi | `rustlings` (`MIT`), `jetbrains-100-exercises-rust` (`Apache-2.0`) |
| **C++** | Game/graphics engine, embedded, performa rendah-latensi, sistem | `exercism-cpp` (`MIT`) |
| **C# (`.NET`)** | Enterprise backend, aplikasi Windows/web, game engine (Unity) | `exercism-csharp` (`MIT`) |
| **Kotlin** | Pengembangan Android modern & backend JVM | `exercism-kotlin` (`MIT`) |
| **Swift** | Pengembangan aplikasi iOS / macOS | `exercism-swift` (`MIT`) |
| **PHP** | Pengembangan web backend, ekosistem CMS & Laravel | `exercism-php` (`MIT`) |

---

## 4. Jembatan Matematika dari Nol (*Math-from-Zero -> CS & AI Engineer*)

Banyak pelajar masuk dunia coding tanpa latar belakang matematika kuliah (belum kenal fungsi $f(x)$, logaritma, limit, atau kalkulus). Di Engineering Academy, matematika diajarkan **secara bertahap tepat saat konsepnya dipakai di kode**:

1. **Tahap 0 — Pra-CS (Sebelum / Awal Tier 2):** Mengerti **fungsi matematika** $f(x) = 2x + 1$ lewat analogi `function` di JavaScript, pangkat & akar, serta **logaritma** ($\log_2 n$ sebagai kebalikan pangkat dua / berapa kali membelah data menjadi dua bagian). *Rujukan:* `ossu-precollege-math` (`MIT`).
2. **Tahap 1 — Matematika CS (`cs-math-discrete-probability` & `cs-algorithm-analysis-big-o`):** Logika proposisional, himpunan (relasi tabel SQL), kombinatorika $\binom{n}{k}$, dan probabilitas keandalan sistem & hash collision. *Rujukan:* `coding-interview-university`, `ossu-computer-science`.
3. **Tahap 2 — Matematika Jembatan AI Engineer (Menuju Tier 4 `arch-api-contracts-and-ai-apps`):**
   - **Aljabar Linear:** Memahami vektor (*array* angka), matriks, dan *dot product* / *cosine similarity* untuk mengerti cara kerja **embeddings** dan pencarian kemiripan di RAG.
   - **Limit & Turunan (Kalkulus Dasar):** Memahami intuisi laju perubahan (*slope/gradient*) dan *gradient descent* agar cara model belajar tidak terasa seperti sihir.
   - **Statistika & Probabilitas:** Distribusi peluang dan evaluasi akurasi/eval model AI.
   *Rujukan:* `ml-foundations-math` (`MIT`), `nn-zero-to-hero` (`MIT`), dan `microsoft-ml-for-beginners` (`MIT`).
