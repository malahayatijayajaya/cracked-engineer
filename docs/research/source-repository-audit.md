# Source Research & Repository Audit (Phase 1)

- **Audit Date:** 2026-12-03
- **Verification Method:** GitHub REST API metadata & file inspection (`LICENSE`, `NOTICE`, `README.md`, repository root trees, commit history) plus targeted web searches via Tavily.
- **Rule Applied:** No repository identities were guessed. Entries without a provided URL that matched multiple distinct repositories or lacked an unambiguous canonical target are marked **`Unresolved`** with verified candidates documented for owner confirmation.

---

## 1. Master Audit Summary Table

| # | Requested Entry | Resolved / Candidate Identity | Owner | Verified License | Latest Activity (Observed) | Stars / Forks | Classification |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `coding-interview-university` | `https://github.com/jwasham/coding-interview-university` | `jwasham` | `CC-BY-SA-4.0` (`LICENSE.txt`) | `2026-11-07` | 365,345 / 85,307 | **Primary Source** |
| 2 | `skills-for-antigravity` | `https://github.com/omer-metin/skills-for-antigravity` | `omer-metin` (upstream: `vibeforge1111/vibeship-spawner-skills`) | `Apache-2.0` (`LICENSE`; upstream README claims Apache 2.0 but upstream lacks `LICENSE` file) | `2026-01-22` | 247 / 35 | **Secondary Source** |
| 3 | `cybersecurity-skills` | `https://github.com/briiirussell/cybersecurity-skills` | `briiirussell` | `MIT` (`LICENSE`) | `2026-11-30` | 542 / 66 | **Primary Source** |
| 4 | `edu-agent-skills` | `https://github.com/yugash007/edu-agent-skills` *(search-resolved exact name)* | `yugash007` | `MIT` (`LICENSE`) | `2026-05-19` | 10 / 2 | **Supplementary Source** |
| 5 | `CodeTrain` | `https://github.com/InferHaven/agent-skills` (`codetrain/`) *(search-resolved product)* | `InferHaven` | `Apache-2.0` (`LICENSE` + `NOTICE`) | `2026-11-29` | 7 / 1 | **Supplementary Source** |
| 6 | `Agent Tutor` | `https://github.com/Bhala-Srinivash/agent-tutor-skill` *(leading candidate; unconfirmed)* | `Bhala-Srinivash` | `MIT` (`LICENSE`) | `2026-03-01` | 21 / 2 | **Supplementary Source** *(confirm identity)* |
| 7 | `Chiron` | Ambiguous: `xDido/chiron` (`MIT`, 3★) vs. `gyasis/chiron` (`MIT`, 2★) | Multiple | `MIT` (both candidates) | `2026-04-27` / `2026-11-29` | 3 / 2 | **Unresolved** |
| 8 | `Code Teacher` | Ambiguous: `TazShetu/code-teacher-skill` (`MIT`, 1★) vs. similarly named tutor plugins | Multiple | `MIT` (leading candidate) | `2026-06-07` | 1 / 0 | **Unresolved** |
| 9 | Google SRE resources | `https://sre.google/` (SRE Books & Practices) | Google | Proprietary (free online access) | Active | N/A | **Reference Only** |
| 10 | Netflix engineering & chaos resources | `https://netflixtechblog.com/` & `https://github.com/Netflix/chaosmonkey` | Netflix | Blog: Proprietary / Repo: `Apache-2.0` | Repo: `2025-01-06` | Repo: 17,291 / 1,318 | **Reference Only** (Blog) / **Supplementary Source** (Chaos Monkey) |
| 11 | Stripe engineering resources | `https://stripe.dev/blog/topic/engineering`, `https://stripe.com/blog/idempotency`, `https://docs.stripe.com/api/idempotent_requests` | Stripe | Proprietary | Active | N/A | **Reference Only** |
| 12 | Cloudflare engineering, infra & security | `https://developers.cloudflare.com/`, `https://developers.cloudflare.com/reference-architecture/architectures/security/index.md`, `https://blog.cloudflare.com/tag/engineering` | Cloudflare | Proprietary / Docs Terms | Active | N/A | **Reference Only** |

---

## 2. Detailed Individual Audits

### 2.1 Pillar A — `jwasham/coding-interview-university`
- **Identity:** `https://github.com/jwasham/coding-interview-university`, owner `jwasham` (John Washam), Markdown study curriculum (`2,511` commits observed on GitHub, latest commit `2399df2f688ba9fafe11c399cc067d7270921bb1` on `2026-11-07`).
- **Technical Quality:** Well-organized topical progression from Big-O and core data structures (arrays, linked lists, stacks, queues, hash tables) through binary search, bitwise math, trees/BSTs/heaps, sorting, graphs, recursion, dynamic programming, design patterns, combinatorics/probability, NP-completeness, CPU caches, processes/threads, testing, tries, floating-point/Unicode/endianness, and networking.
- **Educational Quality:** Strong self-study cadence ("The Daily Plan"), explicit emphasis on implementing structures from scratch, spaced review/flashcards, and practicing coding problems alongside theory. Lacks built-in automated test harnesses or graded projects inside the main repo itself (companion `practice-c`, `practice-cpp`, `practice-python` repos are linked externally).
- **Known Gaps (Require Supplementary Sources):** Explicitly states it does **not** cover JavaScript, HTML/CSS/frontend, or SQL. Depth is interview-oriented (~75% of a CS degree): operating systems internals, relational database internals/ACID, formal discrete math proofs, and production distributed systems consensus/replication need authoritative supplementation.
- **License & Redistribution:** `LICENSE.txt` is **CC-BY-SA-4.0** (Attribution-ShareAlike 4.0 International). External videos, Coursera courses, and books linked inside `README.md` retain their own third-party copyrights and are **not** relicensed under `CC-BY-SA-4.0`. Any adapted text from this repo must retain attribution and carry `CC-BY-SA-4.0` compatibility.
- **Classification:** **Primary Source** — Core anchor for Domain 01 (Computer Science Fundamentals).

---

### 2.2 Pillar B — `omer-metin/skills-for-antigravity`
- **Identity:** `https://github.com/omer-metin/skills-for-antigravity`, owner `omer-metin`, Python conversion tooling + `460` skill folders in `skills/`, latest push `2026-01-22`.
- **Technical Quality:** Covers broad practical domains (`react`, `nextjs`, `python`, `typescript`, `docker`, `kubernetes`, `api-design`, `authentication-oauth`, `backend`, `ai-observability`, `accessibility`), each structured into `SKILL.md` and `references/{patterns,sharp_edges,validations}.md`. However, `conversion_tools/CONVERSION_PROCESS.md` states the author used AI to repair malformed YAML files during conversion from `vibeforge1111/vibeship-spawner-skills`, and the repository spans many non-software domains (biotech, finance, SEO, game art) with no observed CI test suite verifying technical accuracy of individual skills.
- **Educational Quality:** Oriented toward agent runtime instruction rather than learner pedagogy (no learner exercises, assessments, or prerequisite graph). Useful as raw pattern/pitfall/validation input once vetted per skill.
- **License & Redistribution:** Repo root contains `LICENSE` (**Apache-2.0**) and credits `Copyright (c) Vibeship (vibeforge1111)`. **Audit Finding:** Inspection of upstream `https://github.com/vibeforge1111/vibeship-spawner-skills` (`882` stars, pushed `2026-01-02`) shows `Apache 2.0` stated in `README.md`, **but no `LICENSE` file in the upstream root (`HTTP 404`)**. Individual skills must be checked for third-party content and verified against current official docs before integration.
- **Classification:** **Secondary Source** — Broad pattern inventory for Domains 02–06 and 08–09; requires per-skill technical and currency validation.

---

### 2.3 Pillar B — `briiirussell/cybersecurity-skills`
- **Identity:** `https://github.com/briiirussell/cybersecurity-skills`, owner `briiirussell` (Bri Russell), JavaScript/Markdown tooling, `42` security skills in `skills/`, latest push `2026-11-30`.
- **Technical Quality:** High engineering rigor: includes CI workflow (`.github/workflows/ci.yml`), `evals/`, `.skillspector-baseline.yaml`, `SECURITY.md`, `CONTRIBUTING.md`, `VERSIONS.md`, `shared/`, `templates/`, and `scripts/`. Skills align to OWASP, NIST CSF, and MITRE ATT&CK across AppSec (`owasp-audit`, `api-audit`, `iam-audit`, `crypto-audit`, `secrets-audit`, `dependency-audit`, `business-logic-testing`), DevSecOps (`cicd-security`, `cloud-audit`, `container-audit`), threat modeling (`threat-modeling`), and incident response (`incident-triage`, `soc-operations`, `threat-hunting`).
- **Educational Quality:** Written as actionable practitioner playbooks with plain-English finding explanations and reporting templates. Note: includes offensive/authorized-testing skills (`recon`, `osint-recon`, `web-pentest`, `red-team-engagement`) that carry authorization guardrails and must be scoped strictly to defensive design and authorized local lab contexts in Engineering Academy.
- **License & Redistribution:** `LICENSE` verified as **MIT License** (`Copyright (c) 2026 Bri Russell`). Clean for attribution-preserved integration.
- **Classification:** **Primary Source** — Anchor for Domain 07 (Security Engineering) and security cross-links in Domains 03, 05, and 09.

---

### 2.4 Pillar B — `yugash007/edu-agent-skills` (`edu-agent-skills`)
- **Identity:** `https://github.com/yugash007/edu-agent-skills`, owner `yugash007`, JavaScript CLI + Markdown skill specifications, latest push `2026-05-19`. Exact repository name match for `edu-agent-skills` (distinct from `GarethManning/education-agent-skills`, which focuses on K-12/school educator workflows).
- **Technical Quality:** Includes `AGENTS.md`, `CONTRIBUTING.md`, `ROADMAP.md`, `bin/`, `src/`, `templates/`, and `tests/`. Organized into 6 functional categories (`onboarding`, `teaching`, `assessment`, `projects`, `memory`, `productivity`). **Caveat:** `skills/README.md` explicitly warns that *"Core production skills are implemented first; remaining skills include draft contracts for contributor alignment."*
- **Educational Quality:** Strong alignment with Engineering Academy's pedagogical mission: active recall, Socratic prompting, prerequisite sequencing, misconception diagnosis, and project-based coaching. Does not supply CS/SWE domain content itself.
- **License & Redistribution:** `LICENSE` verified as **MIT License** (`Copyright (c) 2026 edu-agent-skills contributors`).
- **Classification:** **Supplementary Source** — Contributes pedagogical workflow patterns for Phase 6 (Learning Experience Design), subject to filtering out draft/unimplemented contracts.

---

### 2.5 Pillar B — `InferHaven/agent-skills` (`CodeTrain`)
- **Identity:** `https://github.com/InferHaven/agent-skills`, owner `InferHaven`, JavaScript + Markdown skill (`codetrain/`), latest push `2026-11-29`. Explicitly hosts the **CodeTrain** Open Skill.
- **Technical Quality:** Includes `tests/`, `SECURITY.md`, `CONTRIBUTING.md`, `docs/`, and a local browser-based coding runner supporting Python (via Pyodide) and JavaScript test cases, plus diff/commit/PR-to-lesson workflows.
- **Educational Quality:** High value for Stage B–C learning design: learner writes every line, receives step-by-step hints and agent code review without solution spoilers, and validates code against automated checks.
- **License & Redistribution:** `LICENSE` verified as **Apache-2.0**, accompanied by a `NOTICE` file (`Copyright 2026 InferHaven LLC`) explicitly disclosing third-party components (Prism under MIT, Pyodide in-browser runner). Any reuse must preserve `LICENSE` and `NOTICE`.
- **Classification:** **Supplementary Source** — Contributes interactive exercise/lab delivery and code-review pedagogy patterns.

---

### 2.6 Pillar B — `Bhala-Srinivash/agent-tutor-skill` (`Agent Tutor` Candidate)
- **Identity:** `https://github.com/Bhala-Srinivash/agent-tutor-skill`, owner `Bhala-Srinivash`, Markdown skill + `references/`, latest push `2026-03-01`.
- **Identity Confidence:** Leading verified match for `"Agent Tutor"` (`Agent Tutor Skill`), though not confirmed by user URL.
- **Technical & Educational Quality:** Implements a cognitive-science tutoring loop (*Explain -> Example -> Check -> Evaluate -> Practice*), FSRS adaptive spaced repetition, zero-hint 4-question quizzes, learning profile diagnostics, and persistent concept mastery/error tracking (`~/.learn/`). Directly informs Phase 6 retention architecture (Stage F — Retain).
- **License & Redistribution:** `LICENSE` verified as **MIT License** (`Copyright (c) 2026 Bhala-Srinivash`).
- **Classification:** **Supplementary Source** *(pending owner confirmation that `Bhala-Srinivash/agent-tutor-skill` is the intended "Agent Tutor" source)*.

---

### 2.7 Pillar B — `Chiron` (Unresolved — Expanded Candidate Comparison)
- **Why Unresolved:** No URL was provided, and expanded GitHub + web searches identified multiple distinct `chiron` projects (excluding unrelated bioinformatics/framework repos like `aristoteleo/chiron` and `PRAISE-group/Chiron-Framework`):
  1. `https://github.com/xDido/chiron` (`MIT`, `Copyright (c) 2026 Ahmed Haitham`, 3 stars, pushed `2026-04-27`) — **Best fit for Engineering Academy**: "Teach-first mentor mode for AI coding tools" with Socratic hint ladders (`L0–L4`), `/10` code drills from user source files, concept packs (API design, security, concurrency, database management, reliability, observability), `tests/`, and `.gemini/skills/` support.
  2. `https://github.com/gyasis/chiron` (`LICENSE` file is `MIT`, `Copyright (c) 2026 Gyasi Sutton`, though GitHub API reports `NOASSERTION`; 2 stars, pushed `2026-11-29`) — "Universal LLM-powered lesson generator for solo learners across code, medicine, and language" (WIP HTML generator).
  3. `https://github.com/eragonlonelyboy-lab/chiron` — Self-improving rule-capture loop for AI agents (rule memory rather than coding pedagogy).
- **Classification:** **Unresolved** — Recommend `xDido/chiron` if you want Socratic SWE mentor & drill packs; awaiting owner confirmation before cloning.

---

### 2.8 Pillar B — `Code Teacher` (Unresolved — Expanded Candidate Comparison)
- **Why Unresolved:** No URL was provided, and `"Code Teacher"` spans multiple independent community repositories:
  1. `https://github.com/TazShetu/code-teacher-skill` (`MIT`, `Copyright (c) 2026 Shetu`, 1 star, pushed `2026-06-07`) — Closest literal name match; interactive `SKILL.md` guiding learners through debugging, execution tracing, edge cases, and trade-offs.
  2. `https://github.com/consistentJake/Claude-Code-As-Teacher` (83 stars, pushed `2026-01-30`) — Higher community adoption, license unverified (`HTTP 403` during rate-limited API check).
  3. `https://github.com/alejoevilches/socratic-dev-mentor-skill` & `https://github.com/YJLi-new/undergraduate-coding-tutor` — Purpose-built Socratic software-development tutor skills.
- **Classification:** **Unresolved** — Awaiting owner confirmation on whether to adopt `TazShetu/code-teacher-skill` or an alternative before cloning.

---

### 2.9 Industry Engineering References (Google SRE, Netflix, Stripe, Cloudflare)
- **Google SRE (`https://sre.google/`):** Authoritative primary reference for Domain 10 (SLIs/SLOs, error budgets, incident management, capacity planning, distributed monitoring, testing for reliability). Proprietary copyright with free online reading; **cannot** be copied verbatim. **Classification: Reference Only.**
- **Netflix Engineering & Chaos Engineering (`https://netflixtechblog.com/`, `https://github.com/Netflix/chaosmonkey`):** TechBlog is proprietary (**Reference Only**) covering resilience, API re-architecture, AppSec scaling, and fault injection. `Netflix/chaosmonkey` (`Apache-2.0`, 17,291 stars, acquired SHA `eaa28fb761c0ebe8644d1333e5d164e9cc3071e9`) is a **Supplementary Source** for Domain 10 study.
- **Stripe Engineering (`https://stripe.dev/blog/topic/engineering`, `https://stripe.com/blog/idempotency`, `https://docs.stripe.com/api/idempotent_requests`):** Authoritative primary reference for Domains 03, 05, 06, and 10 (idempotency keys, backward-compatible API versioning, zero-downtime database migrations, 99.9995% reliability engineering). Proprietary copyright. **Classification: Reference Only.**
- **Cloudflare Engineering, Infrastructure & Security (`https://developers.cloudflare.com/`, `https://developers.cloudflare.com/reference-architecture/architectures/security/index.md`, `https://blog.cloudflare.com/tag/engineering`):** Authoritative reference for Domains 05, 07, 09, and 10 (edge networking, Zero Trust, WAF/TLS, IaC, rate limiting, high-throughput Kafka/Postgres optimization). Proprietary docs terms. **Classification: Reference Only.**

---

## 3. Preliminary Coverage & Gap Assessment Against the 10-Domain Architecture

| Domain | Covered by Audited Sources? | Key Gaps Requiring Authoritative Primary Docs |
| :--- | :--- | :--- |
| **01 — Computer Science** | Strong core via `coding-interview-university` | Deeper OS/virtual memory, formal discrete math, distributed consensus (Raft/Paxos) |
| **02 — Programming Fundamentals** | Partial via `skills-for-antigravity` & `CodeTrain` (JS/Python runner) | Structured beginner-to-intermediate JS & Python language foundations (MDN, Python official docs) |
| **03 — Database Engineering** | Thin (explicitly excluded from CIU; high-level only in skills) | Relational theory, SQL mastery, PostgreSQL indexing/EXPLAIN/MVCC/ACID/isolation levels (PostgreSQL docs) |
| **04 — Frontend Engineering** | Moderate via `skills-for-antigravity` (`react`, `nextjs`, `accessibility`) | DOM/browser internals, modern React/Next.js official patterns, WCAG 2.2, frontend security |
| **05 — Backend Engineering** | Moderate via `skills-for-antigravity` + Stripe API/idempotency | HTTP semantics, layered repository/service patterns, rate limiting, background jobs |
| **06 — Software Architecture** | Partial (`design-patterns` in CIU, distributed/event notes in skills & blogs) | Modular monolith vs. microservices trade-offs, DDD boundaries, CAP/consistency models |
| **07 — Security Engineering** | Strong via `cybersecurity-skills` + Cloudflare security ref arch | Cryptographic primitives grounding, database-specific security, WCAG/frontend XSS/CSP depth |
| **08 — Software Quality & Testing** | Partial (testing overview in CIU + skills) | Structured unit/integration/E2E/contract/load testing methodology |
| **09 — DevOps & Infrastructure** | Partial (`docker`, `kubernetes` in skills + Cloudflare IaC) | Linux/CLI fundamentals, Git workflows, Nginx reverse proxy, CI/CD pipelines, OpenTelemetry |
| **10 — Production Engineering** | Strong via Google SRE + Netflix + Stripe + Cloudflare | Hands-on observability labs (metrics/logs/traces) and incident runbook exercises |

---

## 4. Phase 2 Acquisition Record & Recommended Gap-Filling Candidates

### 4.1 Acquired Snapshots (2026-12-03)

| Registry ID | Clone Mode | Verified Commit SHA | Local License / Notice Files |
| :--- | :--- | :--- | :--- |
| `coding-interview-university` | Shallow (`--depth 1`) | `2399df2f688ba9fafe11c399cc067d7270921bb1` | `LICENSE.txt` (`CC-BY-SA-4.0`) |
| `skills-for-antigravity` | Full history | `e8dcf4e8737921a10088bd5c9eb65e81f74c051f` | `LICENSE` (`Apache-2.0`) |
| `cybersecurity-skills` | Full history | `b19875422c1388db8c14d91ba7c1f8343e98c48b` | `LICENSE` (`MIT`) |
| `edu-agent-skills` | Full history | `e75f44303570bb2eae37a8f7536c0358be2502ee` | `LICENSE` (`MIT`) |
| `codetrain` | Full history | `a484b80717d01cdca063b0750cdf7bc716c0bba3` | `LICENSE` (`Apache-2.0`) + `NOTICE` |
| `netflix-chaosmonkey` | Full history | `eaa28fb761c0ebe8644d1333e5d164e9cc3071e9` | `LICENSE` (`Apache-2.0`) + `NOTICE` |

### 4.2 Verified Open-Source Gap-Filling Repositories (Recommended for Approval)

To make this workspace a complete learning environment across all 10 domains, the following repositories were audited via `raw.githubusercontent.com` / GitHub API and cataloged in [source-registry.yaml](file:///c:/Engineering%20Academy/research/source-registry.yaml):

| Candidate Repository | Verified License | Adoption / Currency | Gap Filled | Recommendation |
| :--- | :--- | :--- | :--- | :--- |
| `https://github.com/ossu/computer-science` | `MIT` | 212,074★ (`2026-11-09`) | Domain 01 (Discrete Math, OS, DBMS, Distributed Systems syllabus) | **Approve (Supplementary)** |
| `https://github.com/donnemartin/system-design-primer` | `CC-BY-4.0` (`LICENSE.txt`) | 380,160★ (`2026-09-15`) | Domain 06 (System design trade-offs, caching, sharding, Anki flashcards) | **Approve (Primary/Supp.)** |
| `https://github.com/goldbergyoni/nodebestpractices` | `CC-BY-SA-4.0` (`LICENSE`) | Widely adopted Node/backend guide | Domains 05 & 08 (Backend error handling, testing, production practices) | **Approve (Supplementary)** |
| `https://github.com/fahimahammed/learn-postgresql` | `MIT` | 26★ (`2025-10-11`) | Domain 03 (Progressive PostgreSQL & SQL exercises with solutions) | **Approve (Supplementary)** |
| `https://github.com/karanpratapsingh/system-design` | `CC-BY-NC-ND-4.0` | 47,228★ (`2026-10-18`) | Domain 06 (Readable reference only — **NoDerivatives**) | **Reference Only (No Clone)** |
| `https://github.com/bregman-arie/devops-exercises` | `CCPL` | 87,054★ (`2025-12-27`) | Domains 09 & 10 (Linux/SRE/Docker/K8s Q&A reference) | **Reference Only (No Clone)** |

*Note:* Official primary documentation (**MDN Web Docs**, **Python Docs**, **PostgreSQL Documentation**, **React/Next.js Docs**, **OWASP**) remains the authoritative truth for fast-moving APIs and syntax alongside these repositories.

---

## 5. Software Architect Readiness Verdict & Expanded Multi-Repository Audit

### 5.1 Honest Sufficiency Verdict ("Are Current Materials & Fundamentals Enough?")

**Verdict: Not yet sufficient (`Belum cukup`) for a Software Architect learning workspace.**

Direct inspection of the 6 cloned repositories on disk revealed four structural gaps:

1. **`coding-interview-university` (Pillar A) omits core Architect foundations:** Explicitly skips SQL, JavaScript, and Frontend, and leaves Operating Systems internals, relational database internals (ACID/MVCC/B-Trees), and Distributed Systems (replication, partitioning, consensus) shallow or optional.
2. **`skills-for-antigravity` is an AI prompt library, not a human curriculum:** Deep inspection shows solid `references/` files (`system-designer` `1,289` lines, `backend` `1,045` lines, `code-architecture-review` `1,037` lines, `observability-sre` `985` lines, `postgres-wizard` `919` lines, `event-architect` `917` lines, `database-architect` `848` lines), **but** 78% of its `460` skills fall outside software engineering (game design, biotech, SEO, crypto) and it provides zero learning progression, mental models, exercises, or assessments.
3. **Architecture, Design Patterns, Testing & Database Practice are thin:** `edu-agent-skills` (`20` implemented `SKILL.md` files) and `codetrain` (`Apache-2.0`) supply Socratic teaching workflows and a local JS/Python runner, while `cybersecurity-skills` (`42` skills, `3` evals) anchors AppSec/DevSecOps—none teach OOP/DDD/Modular Monolith trade-offs, ADR decision-making, systematic integration/E2E testing, or progressive SQL/PostgreSQL tuning.
4. **System Design trade-off depth requires dedicated primary sources:** A Software Architect must master capacity estimation, caching, sharding, consistency vs. availability, event-driven decoupling, and structured trade-off analysis (`ADRs`)—all currently unacquired.

---

### 5.2 Expanded Multi-Repository Audit (Software Architect Curated Pool)

To make Engineering Academy **complete yet lean (avoiding redundant bloat or license conflicts)**, 14 additional repositories were audited via `raw.githubusercontent.com` and GitHub page extraction:

| Repository | Verified License | Adoption / Currency | Evaluated Scope | Classification & Decision |
| :--- | :--- | :--- | :--- | :--- |
| `https://github.com/ossu/computer-science` | `MIT` | `212,074`★ (`2026-11-09`) | Complete CS degree syllabus (Discrete Math, OS, DBMS, Networking, Distributed Systems) | **Approve & Clone (Supplementary)** — Fills Pillar A CS depth gaps |
| `https://github.com/donnemartin/system-design-primer` | `CC-BY-4.0` (`LICENSE.txt`) | `377.8k`★ (`2026-09-15`) | Large-scale system design trade-offs, caching, sharding, RPC/REST, Anki flashcards | **Approve & Clone (Primary — System Design)** |
| `https://github.com/kamranahmedse/design-patterns-for-humans` | `CC-BY-4.0` | Widely adopted | Concise Creational, Structural, and Behavioral patterns with simple mental models | **Approve & Clone (Supplementary)** — Zero-bloat design patterns |
| `https://github.com/Sairyss/domain-driven-hexagon` | `MIT` | Well-known TS/JS ref | DDD, Hexagonal/Clean Architecture, Repository pattern, vertical slices, TS examples | **Approve & Clone (Primary — Architecture)** |
| `https://github.com/goldbergyoni/nodebestpractices` | `CC-BY-SA-4.0` | Updated to `2026` | 3-tier/modular backend layers, error taxonomy, security, production readiness | **Approve & Clone (Supplementary)** |
| `https://github.com/goldbergyoni/javascript-testing-best-practices` | `MIT` | Industry-standard guide | Unit, integration, API, DB, and E2E testing practices | **Approve & Clone (Primary — Testing)** |
| `https://github.com/ryanmcdermott/clean-code-javascript` | `MIT` | `94.7k`★ | Clean Code & SOLID principles in JavaScript | **Approve & Clone (Supplementary)** |
| `https://github.com/fahimahammed/learn-postgresql` | `MIT` | `26`★ (`2025-10-11`) | Beginner/Intermediate/Advanced PostgreSQL exercises with solutions | **Approve & Clone (Supplementary)** |
| `https://github.com/trekhleb/javascript-algorithms` | `MIT` | `196.9k`★ | Runnable JS DSA implementations + unit tests bridging Pillar A to JS | **Approve & Clone (Supplementary)** |
| `https://github.com/Bhala-Srinivash/agent-tutor-skill` | `MIT` | `21`★ (`2026-03-01`) | FSRS spaced repetition, zero-hint recall, misconception notes | **Approve & Clone (Optional Pedagogy)** — Confirms `"Agent Tutor"` |
| `https://github.com/xDido/chiron` | `MIT` | `3`★ (`2026-04-27`) | L0–L4 hint ladder + `/10` drills in API design, DB, security, concurrency | **Approve & Clone (Optional Pedagogy)** — Resolves `"Chiron"` |
| `https://github.com/mehdihadeli/awesome-software-architecture` | `CC0-1.0` | `11.7k`★ | Curated directory of architecture styles & patterns | **Reference Only (No Clone)** — Directory only; avoids duplicate bloat |
| `https://github.com/mtdvio/every-programmer-should-know` | `CC-BY-4.0` | `100.6k`★ | Curated engineering knowledge index | **Reference Only (No Clone)** — Checklist cross-check only |
| `https://github.com/charlax/professional-programming` | `MIT` | Curated reading list | Engineering judgment & systems reading links | **Reference Only (No Clone)** |
| `https://github.com/kgrzybek/modular-monolith-with-ddd` | `MIT` | `.NET` reference | Full `.NET` Modular Monolith with DDD | **Reference Only (No Clone)** — Avoids `.NET` stack bloat alongside JS/Python focus |
| `https://github.com/joelparkerhenderson/architecture-decision-record` | `CC-BY-NC-SA-4.0` / `OGL-UK-3.0` | Well-known ADR repo | ADR templates & practices | **Reference Only (No Clone)** — Author clean native ADR template instead |
| `https://github.com/karanpratapsingh/system-design` | `CC-BY-NC-ND-4.0` | `46.9k`★ (`2026-10-18`) | System design guide | **Reference Only (No Clone)** — `NoDerivatives` forbids adaptation |
| `https://github.com/ByteByteGoHq/system-design-101` | `CC-BY-NC-ND-4.0` | High adoption | Visual system design cheat sheets | **Rejected (No Adaptation)** — `NoDerivatives` + `NonCommercial` |
| `https://github.com/bregman-arie/devops-exercises` | `CCPL` | `84.8k`★ (`2025-12-27`) | DevOps/Linux/SRE Q&A bank | **Reference Only (No Clone)** — Ambiguous CCPL variant |
| `https://github.com/MicrosoftDocs/architecture-center` | Mixed Docs / Code | Microsoft Learn | Cloud architecture patterns (CQRS, Saga, Circuit Breaker) | **Reference Only (No Clone)** — Too large/Azure-specific; cite patterns selectively |
| `https://github.com/faif/python-patterns` | No root `LICENSE` (`HTTP 404`) | Python idioms | Python design patterns | **Rejected** — Missing root `LICENSE` file |
| `https://github.com/TazShetu/code-teacher-skill` (and `gyasis/chiron`) | `MIT` | `1`–`2`★ | Interactive teaching skills | **Rejected (Redundant)** — Superseded by `edu-agent-skills` + `codetrain` + `xDido/chiron` to avoid tool bloat |

---

### 5.3 Python & HTML/CSS Audit Additions (Full-Stack + Architect Readiness)

Per owner requirement to include **Python** as well as **HTML & CSS foundations prior to React**, `7` additional repositories were audited via `raw.githubusercontent.com` and GitHub extraction:

| Repository | Verified License | Adoption | Evaluated Scope | Classification & Decision |
| :--- | :--- | :--- | :--- | :--- |
| `https://github.com/trekhleb/learn-python` | `MIT` | `18.3k`★ | Runnable Python scripts & explanations across types, control flow, functions, OOP, modules, exceptions | **Approve & Clone (Primary — Python Basics)** |
| `https://github.com/zedr/clean-code-python` | `MIT` | `4.9k`★ | Clean Code & SOLID principles in Python (pair with `clean-code-javascript`) | **Approve & Clone (Supplementary)** |
| `https://github.com/mdn/learning-area` | `CC0-1.0` | `7.7k`★ | Official MDN HTML, CSS (Box Model, Flexbox, Grid, Responsive), Forms, A11y & DOM exercises | **Approve & Clone (Primary — HTML/CSS/DOM)** |
| `https://github.com/mdn/curriculum` | `CC-BY-SA-2.5` (prose) / `CC0-1.0` (code) | Official MDN | Structured MDN Front-End Developer Curriculum modules (HTML, CSS, JS, React prep) | **Approve & Clone (Supplementary)** |
| `https://github.com/microsoft/Web-Dev-For-Beginners` | `MIT` | `96.7k`★ | 24-lesson beginner web curriculum (heavy multimedia/translations) | **Reference Only (No Clone)** — Use selectively without translation bloat |
| `https://github.com/TheAlgorithms/Python` | `MIT` | Large community repo | Extensive Python algorithm implementations | **Reference Only (No Clone)** — Avoid bulk algorithm duplication alongside CIU + `javascript-algorithms` |
| `https://github.com/TheOdinProject/curriculum` | No root `LICENSE` (`HTTP 404`) | Web dev curriculum | Full-stack curriculum | **Rejected (No Adaptation)** — Missing root `LICENSE` file |

---

### 5.4 How All Audited Repos Unify Without Complexity Bloat

Instead of mirroring raw repositories for learners to browse, **all approved snapshots stay isolated in `research/repository-snapshots/`**, while our unified learner workspace (`curriculum/`, `exercises/`, `projects/`, `assessments/`, `docs/decisions/`) compiles into **one cohesive Software Architect progression** across 4 clean learning tiers (`JavaScript/TypeScript + Python + HTML/CSS + SQL`):

1. **Tier 1 — Foundations (`02-programming`, `04-frontend` basics, `09-devops` basics, `08-testing` basics):** Python & JS core (`trekhleb/learn-python`, `codetrain`, `clean-code-javascript`, `clean-code-python`), semantic HTML & CSS layout before DOM/React (`mdn/learning-area`, `mdn/curriculum`), Linux/Git, and Unit Testing (`javascript-testing-best-practices`).
2. **Tier 2 — Computer Science & Data Core (`01-computer-science`, `03-database-engineering`):** DSA, Big-O, Memory/OS/Concurrency, Networking, SQL/PostgreSQL indexing & ACID (`coding-interview-university`, `ossu/computer-science`, `trekhleb/javascript-algorithms`, `learn-postgresql`).
3. **Tier 3 — Backend, Frontend, Security & Modular Architecture (`04`, `05`, `06`, `07`):** React/Next.js on top of solid HTML/CSS/DOM, HTTP/REST, Auth, OWASP/Threat Modeling, Design Patterns, Modular Monolith + DDD + Hexagonal (`cybersecurity-skills`, `design-patterns-for-humans`, `domain-driven-hexagon`, `nodebestpractices`, vetted `skills-for-antigravity` refs).
4. **Tier 4 — Software Architect & Production Mastery (`06`, `10`):** Distributed Systems (CAP, replication, partitioning, queues, event-driven), System Design trade-offs, ADRs, SLOs/Observability/Chaos (`system-design-primer`, `netflix-chaosmonkey`, Google SRE, Stripe, Cloudflare).
