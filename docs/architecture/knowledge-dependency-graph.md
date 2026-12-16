# Knowledge Dependency Graph (Phase 5 + Phase 11 Expansion)

- **Machine-Readable Source of Truth:** [graph.json](../../knowledge-graph/graph.json)
- **Domains Covered:** 11 domains (`46` competency nodes, `8` explicit Pillar A <-> Pillar B bridges)
- **Invariants:** Strictly acyclic (DAG), zero circular prerequisites, explicit distinction between **mandatory** (`-->`) and **recommended** (`-.->`) prerequisites.

---

## 1. End-to-End Competency Progression (Mermaid DAG)

```mermaid
flowchart TD
    %% Foundational Roots
    ST["Systematic Thinking & Debugging"]
    P0["Programming Core (Python & JS)"]
    AI0["Prompting & AI-Assisted Engineering"]
    D0["Linux, CLI & Git Workflows"]
    D1["Shell, JSON/YAML/CSV & Regex"]
    FE_HTML["HTML5 Semantics & CSS Layout (Flexbox/Grid)"]

    %% Programming & Testing Core
    P1["OOP, FP, Modules & Errors"]
    P2["Built-in Data Structures & Debugging"]
    P3["Async, Promises, Async/Await & Event Loop"]
    T0["Testing Fundamentals & Unit Tests"]

    %% Pillar A: CS Fundamentals
    CS0["CS Math (Discrete & Probability)"]
    CS1["Architecture, Memory, Caches & Bits"]
    CS2["Algorithm Analysis (Big-O)"]
    CS3["Linear DS (Arrays, Lists, Stack, Queue)"]
    CS4["Hash Tables & Collisions"]
    CS5["Recursion, Binary Search, Trees & Heaps"]
    CS6["Sorting, Graphs, DP & NP"]
    CS7["OS, Processes, Threads & Concurrency"]
    CS8["Networking (TCP/IP, DNS, HTTP, TLS)"]
    CS9["Distributed Systems (CAP, Consensus)"]

    %% Pillar B: Engineering Core & Specializations
    DB0["Relational SQL & Normalization"]
    DB1["B-Tree/Hash Indexing & Query Plans"]
    DB2["Transactions, ACID & PostgreSQL"]
    DB3["NoSQL, Redis, Search & Migrations"]

    FE0["Browser Runtime, DOM & Events"]
    FE1["React, Next.js & State"]
    FE2["WCAG, Frontend Perf, Testing & XSS"]

    BE0["HTTP, REST & Layered Server"]
    BE1["Auth, Authz, Validation & Errors"]
    BE2["Caching, Jobs & Rate Limiting"]
    BE3["WebSockets, SSE, Webhooks & API Protocols"]

    SEC0["Security Basics, Crypto & Threat Model"]
    SEC1["OWASP AppSec, DB Security & Secrets"]
    SEC2["Infra Security & Incident Response"]

    T1["Integration, API, E2E & Load Testing"]
    AR0["Modular Monolith, DDD & SOLID"]
    AR1["System Design & Event-Driven"]
    AR2["OpenAPI Contracts, 12-Factor & AI Apps"]
    OPS0["Docker, Nginx, CI/CD, IaC & Telemetry"]
    PROD0["SRE, SLOs, Chaos & Prod Debugging"]

    %% AI Engineering Track (Domain 11)
    AI1["AI Math & Data Foundations"]
    AI2["Classical ML & Evaluation"]
    AI3["Deep Learning & Transformers"]
    AI4["RAG & Vector Retrieval"]
    AI5["AI Agents, Tools & MCP"]
    AI6["AI Evals, LLMOps & Safety"]

    %% Core Edges
    ST -.-> P0
    ST --> AI0
    P0 -.-> AI0
    P0 --> P1
    P0 --> P2
    P1 --> P3
    P1 --> T0
    D0 --> T0
    D0 --> D1
    P0 --> D1

    P0 --> CS0
    P0 --> CS1
    P0 --> CS2
    CS0 --> CS2
    P2 --> CS3
    CS1 --> CS3
    CS2 --> CS3
    CS3 --> CS4
    CS3 --> CS5
    CS5 --> CS6
    CS4 --> CS6
    CS1 --> CS7
    CS3 --> CS7
    CS7 --> CS8

    P2 --> DB0
    DB0 --> DB1
    CS5 --> DB1
    CS4 --> DB1
    DB1 --> DB2
    CS7 --> DB2

    FE_HTML --> FE0
    P1 --> FE0
    FE0 --> FE1
    FE1 --> FE2
    T0 --> FE2

    P1 --> BE0
    CS8 --> BE0
    DB0 --> BE0
    DB0 --> DB3
    BE0 --> BE1
    BE1 --> BE2
    BE0 --> BE3
    P3 --> BE3
    DB1 --> BE2
    CS4 --> BE2

    CS8 --> SEC0
    SEC0 --> SEC1
    BE1 --> SEC1
    DB2 --> SEC1

    T0 --> T1
    BE0 --> T1

    BE2 --> AR0
    CS6 --> AR0
    CS8 --> CS9
    DB2 --> CS9
    CS6 --> CS9
    AR0 --> AR1
    CS9 --> AR1
    AR0 --> AR2
    AI0 --> AR2

    D0 --> OPS0
    BE0 --> OPS0
    T1 --> OPS0

    SEC1 --> SEC2
    OPS0 --> SEC2
    AR1 --> PROD0
    OPS0 --> PROD0
```

---

## 2. Learning Paths

### 2.1 Foundational Entry Points (Zero Prerequisites)
1. `prog-systematic-thinking` — Decomposition, Input-Process-Output framing, pseudocode, and evidence-based debugging before typing code or prompting AI.
2. `prog-fundamentals-core` — Core programming syntax, variables, loops, functions, control flow, and scope in Python and JavaScript.
3. `fe-html-css-layout` — Semantic HTML5, CSS Box Model, Flexbox, Grid, and responsive design before DOM/React.
4. `devops-linux-cli-git` — Shell navigation, process inspection, Git branching, and GitHub workflows.

*(Unlocked immediately after `prog-systematic-thinking`: `prog-ai-assisted-engineering` for critical, test-verified AI collaboration.)*

### 2.2 Parallel Tracks (Unlocked After Programming & Linear DS)
Once learners complete `prog-oop-fp-modules`, `cs-architecture-memory-basics`, and `cs-data-structures-linear`, three tracks can run in parallel without blocking each other:
- **Systems & Backend Track:** `prog-async-concurrency-patterns` + `cs-os-processes-concurrency` -> `cs-networking-fundamentals` -> `db-transactions-acid-postgresql` / `db-nosql-search-migrations` -> `be-http-rest-api-architecture` -> `be-realtime-webhooks-api-protocols`.
- **Frontend Track:** `fe-html-css-layout` -> `fe-dom-browser-js` -> `fe-react-nextjs-state` -> `fe-a11y-perf-testing-security`.
- **Algorithms & Shell Track:** `devops-shell-data-automation`, and `cs-data-structures-hash-tables` + `cs-recursion-and-trees` -> `cs-algorithms-sorting-graphs-dp`.

### 2.3 Specialization Convergences
- **Security Engineering Track:** Converges networking, authentication, PostgreSQL security, and CI/CD into `sec-infra-incident-response`.
- **Architecture & Production Track:** Converges `arch-modular-monolith-ddd-patterns`, `prog-ai-assisted-engineering`, distributed systems, event-driven architecture, OpenAPI/12-Factor/AI systems (`arch-api-contracts-and-ai-apps`), and Docker/CI/CD into `prod-sre-slos-resilience-chaos`.

---

## 3. Pillar A <-> Pillar B Conceptual Bridges

| Pillar A (CS Theory) | Pillar B (Practical Engineering) | Why Theory Drives the Engineering Decision |
| :--- | :--- | :--- |
| `cs-algorithm-analysis-big-o` | `db-indexing-and-query-optimization` | Explains why $O(n)$ sequential scans fail under table growth while $O(\log n)$ B-Tree scans stay bounded. |
| `cs-data-structures-hash-tables` | `be-caching-jobs-rate-limiting` | Hash collisions, load factors, and $O(1)$ lookup govern Redis caches, JS `Map`/`Set`, and rate-limit buckets. |
| `cs-recursion-and-trees` | `db-indexing-and-query-optimization` | Balanced search trees and B-Trees explain page splits, composite index ordering, and range scans. |
| `cs-recursion-and-trees` | `fe-dom-browser-js` | Browser DOM layout and React virtual-DOM reconciliation are recursive tree algorithms. |
| `cs-os-processes-concurrency` | `db-transactions-acid-postgresql` | OS locks, context switching, and MVCC govern transaction isolation levels and deadlock avoidance. |
| `cs-distributed-systems-fundamentals` | `prod-sre-slos-resilience-chaos` | Partial failures, replication lag, and CAP trade-offs directly shape SLO error budgets and chaos tests. |
