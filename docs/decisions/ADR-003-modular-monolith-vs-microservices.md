# ADR-003: Modular Monolith vs. Microservices

- **ID:** `ADR-003`
- **Status:** `Accepted`
- **Date:** `2026-12-03`
- **Domains Affected:** `06-software-architecture`, `05-backend-engineering`, `10-production-engineering`

---

## 1. Conflict / Problem Context

Distributed systems and cloud resources teach microservice patterns extensively, tempting early-stage engineers to split every domain entity into separate network services—incurring distributed transaction bugs, network latency, and operational overhead.

---

## 2. Options Considered

| Option | Strengths | Weaknesses / Failure Modes |
| :--- | :--- | :--- |
| **Modular Monolith (Strict Bounded Modules)** | Single deployment, ACID transactions across modules when needed, in-process calls, clean DDD module boundaries | Shared failure domain unless resource-isolated; all modules scale together per process |
| **Microservices (Network-Separated Services)** | Independent scaling, deployment, and tech stack per team | Distributed failure modes, eventual consistency/Saga complexity, network latency, observability/CI/CD tax |

---

## 3. Decision & Rationale

1. **Start every new application as a Modular Monolith** with strict internal boundaries (explicit module public interfaces, zero cross-module direct table queries, domain events for decoupling).
2. **Extract a microservice only when at least two concrete triggers hold:**
   - A specific module has `10x+` distinct CPU/memory/throughput scaling requirements.
   - Independent release cadence or strict compliance/security isolation is mandatory.
   - Dedicated team ownership justifies independent on-call, CI/CD, and distributed tracing overhead.

---

## 4. Consequences & Verification Criteria

- **Positive:** Achieves clean Domain-Driven Design boundaries without paying the distributed-systems tax on day one.
- **Trade-offs:** Requires disciplined code-level boundary enforcement (lint rules/module tests) so the monolith does not decay into spaghetti.
- **Evidence / Sources:** `skills-for-antigravity` (`system-designer` Start Monolith pattern); `Sairyss/domain-driven-hexagon`; Google SRE complexity & reliability trade-offs.
