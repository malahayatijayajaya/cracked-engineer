# Peta Kurikulum Terpadu — Dari Nol Menuju Software Architect (Phase 4)

Engineering Academy menyatukan **Pillar A (Fundamental Ilmu Komputer)** dan **Pillar B (Engineering Praktis & Produksi)** ke dalam jalur belajar bertahap **Tier 0 -> Tier 5** yang mencakup **11 domain** dan **46 node kompetensi** bebas siklus ([graph.json](../../knowledge-graph/graph.json)), dilengkapi [Perpustakaan AI Engineer (`164` Sumber Terverifikasi)](ai-engineer/README.md).

---

## 1. Bahasa & Teknologi yang Dipelajari

- **Tier 0 (Pemula Tanpa Basic IT):** Cara kerja komputer, terminal, browser, kamus istilah ([start-here-zero-to-one.md](../onboarding/start-here-zero-to-one.md)).
- **Bahasa Utama (`Eren Mode`):** `HTML5`, `CSS`, `JavaScript / TypeScript`, `React / Next.js`, `Python`, `SQL (PostgreSQL)`, `Shell (Linux/Git)`.
- **Jalur Peran & Bahasa Tambahan:** Tersedia pilihan peran (*Frontend, Backend, AI Engineer, DevOps/SRE, Cybersecurity, QA, Technical PM*), bahasa tambahan (*Go, Rust, C++, C#, Swift, Kotlin, PHP*), dan **Jembatan Matematika dari Nol** di [learning-tracks.md](learning-tracks.md).
- **Fondasi Berpikir & Web Sebelum Framework:** `Cara Berpikir Sistematis` + `AI-Assisted Engineering Bernalar` + `HTML5 Semantik` + `CSS (Box Model, Flexbox, Grid)` + `DOM/Async` -> baru masuk `React & Next.js`.
- **Arsitektur & Produksi:** `Modular Monolith -> DDD & Hexagonal -> OpenAPI & 12-Factor -> System Design -> Distributed Systems -> AI/RAG Safety -> SRE/Chaos`.

---

## 2. Jalur Progresi 4 Tier (+ Tier 0 Onboarding)

| Tier | Target Kompetensi | Domain & Modul |
| :--- | :--- | :--- |
| **Tier 0: Pemanasan** | Tidak takut terminal/editor; paham file HTML, CSS, & script jalan di komputer | [start-here-zero-to-one.md](../onboarding/start-here-zero-to-one.md), [Starter Labs](../../exercises/starter/tier-1/01-js-basics.js) |
| **Tier 1: Fondasi Engineering & Berpikir Sistematis** | Memecah masalah sistematis, berkolaborasi dengan AI bernalar kritis, menulis kode Python/JS bersih & teruji (`async/await`), web responsif HTML/CSS/DOM, & Git dasar | [02-programming](../../curriculum/02-programming/README.md) (`prog-systematic-thinking`, `prog-fundamentals-core`, `prog-ai-assisted-engineering`, `prog-oop-fp-modules`, `prog-language-data-structures`, `prog-async-concurrency-patterns`), [04-frontend-engineering](../../curriculum/04-frontend-engineering/README.md) (`fe-html-css-layout`, `fe-dom-browser-js`), [08-testing](../../curriculum/08-testing/README.md) (`testing-fundamentals-unit`), [09-devops](../../curriculum/09-devops/README.md) (`devops-linux-cli-git`) |
| **Tier 2: Inti CS, Otomasi CLI & Database** | Shell/JSON/YAML/Regex, Big-O, struktur data, RAM/CPU/OS/Jaringan, serta Database Design, SQL, Index B-Tree, NoSQL/Redis, Zero-Downtime Migrations & ACID PostgreSQL | [09-devops](../../curriculum/09-devops/README.md) (`devops-shell-data-automation`), [01-computer-science](../../curriculum/01-computer-science/README.md) (`cs-math-discrete-probability`, `cs-architecture-memory-basics`, `cs-algorithm-analysis-big-o`, `cs-data-structures-linear`, `cs-data-structures-hash-tables`, `cs-recursion-and-trees`, `cs-algorithms-sorting-graphs-dp`, `cs-os-processes-concurrency`, `cs-networking-fundamentals`), [03-database-engineering](../../curriculum/03-database-engineering/README.md) (`db-relational-sql-design`, `db-indexing-and-query-optimization`, `db-transactions-acid-postgresql`, `db-nosql-search-migrations`) |
| **Tier 3: Sistem Full-Stack, Protokol Modern & Keamanan** | Membangun API REST/WebSockets/Webhooks aman & idempotent, React/Next.js terstruktur, tes DB nyata, OWASP defense, & Modular Monolith DDD | [04-frontend-engineering](../../curriculum/04-frontend-engineering/README.md) (`fe-react-nextjs-state`, `fe-a11y-perf-testing-security`), [05-backend-engineering](../../curriculum/05-backend-engineering/README.md) (`be-http-rest-api-architecture`, `be-auth-validation-error-handling`, `be-caching-jobs-rate-limiting`, `be-realtime-webhooks-api-protocols`), [06-software-architecture](../../curriculum/06-software-architecture/README.md) (`arch-modular-monolith-ddd-patterns`), [07-security-engineering](../../curriculum/07-security-engineering/README.md) (`sec-fundamentals-threat-modeling`, `sec-appsec-owasp-db-secrets`), [08-testing](../../curriculum/08-testing/README.md) (`testing-integration-e2e-perf-review`) |
| **Tier 4: Software Architect, Sistem AI & Produksi** | Merancang sistem terdistribusi, OpenAPI, 12-Factor & sistem AI/RAG aman, menulis ADR, container & CI/CD, serta menjaga SLO/Chaos produksi | [01-computer-science](../../curriculum/01-computer-science/README.md) (`cs-distributed-systems-fundamentals`), [06-software-architecture](../../curriculum/06-software-architecture/README.md) (`arch-system-design-event-driven`, `arch-api-contracts-and-ai-apps`), [07-security-engineering](../../curriculum/07-security-engineering/README.md) (`sec-infra-incident-response`), [09-devops](../../curriculum/09-devops/README.md) (`devops-containers-cicd-iac-cloud`), [10-production-engineering](../../curriculum/10-production-engineering/README.md) (`prod-sre-slos-resilience-chaos`) |
| **Tier 5: Spesialisasi AI Engineer (`11-ai-engineering`)** | Menguasai matematika ML/AI, classical ML, neural networks & Transformer, RAG hibrida, AI Agents/MCP, serta Evals, LLMOps & keamanan AI (`OWASP LLM`) | [11-ai-engineering](../../curriculum/11-ai-engineering/README.md) (`ai-math-and-data-foundations`, `ai-classical-ml-and-evaluation`, `ai-deep-learning-and-transformers`, `ai-rag-and-vector-retrieval`, `ai-agents-tools-and-mcp`, `ai-evals-llmops-and-safety`) & [Perpustakaan AI Engineer](ai-engineer/README.md) |

---

## 3. Integrasi Praktik & Evaluasi

- **Lab Praktik:** [exercises/README.md](../../exercises/README.md)
- **Proyek Capstone 4 Tier:** [projects/README.md](../../projects/README.md)
- **Asesmen & Spaced Recall:** [assessments/README.md](../../assessments/README.md)
- **Resolusi Konflik Arsitektur (ADRs):** [docs/decisions/README.md](../decisions/README.md)
