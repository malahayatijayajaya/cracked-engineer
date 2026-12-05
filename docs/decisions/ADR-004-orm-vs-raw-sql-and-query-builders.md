# ADR-004: ORM vs. Raw SQL and Query Builders

- **ID:** `ADR-004`
- **Status:** `Accepted`
- **Date:** `2026-12-03`
- **Domains Affected:** `03-database-engineering`, `05-backend-engineering`, `06-software-architecture`

---

## 1. Conflict / Problem Context

Some backend tutorials push heavy ActiveRecord/object-relational mappers for everything; performance and DB engineering guides advocate raw parameterized SQL to retain full control over query plans and locking.

---

## 2. Options Considered

| Option | Strengths | Weaknesses / Failure Modes |
| :--- | :--- | :--- |
| **Full ORM Everywhere** | Fast initial CRUD scaffolding and schema typing | Hides N+1 queries, lazy loading surprises, suboptimal joins, and transaction/lock semantics |
| **Raw Parameterized SQL / Lightweight Query Builder** | Full control of `SELECT` columns, CTEs, window functions, `FOR UPDATE` locks, and `EXPLAIN ANALYZE` | More verbose boilerplate for simple CRUD and manual DTO mapping |

---

## 3. Decision & Rationale

1. **Always learn raw SQL and `EXPLAIN ANALYZE` first** (Domain 03) before touching any ORM or query builder.
2. **In production services, isolate database access behind Repository interfaces:**
   - Use a lightweight typed query builder or constrained ORM for standard CRUD with **explicit joins/projections** (disable implicit lazy loading).
   - Drop to **parameterized raw SQL** (`$1`, `$2` — never string concatenation) for analytical reporting, batch upserts, locking (`SELECT ... FOR UPDATE`), or performance-critical hot paths.

---

## 4. Consequences & Verification Criteria

- **Positive:** Preserves domain decoupling (Hexagonal Repository port) while guaranteeing predictable SQL plans and zero SQL injection.
- **Trade-offs:** Engineers must maintain explicit schema migrations and test queries against real PostgreSQL instances.
- **Evidence / Sources:** `Sairyss/domain-driven-hexagon` (Repository pattern); `goldbergyoni/nodebestpractices`; `briiirussell/cybersecurity-skills` (injection prevention).
