# ADR-002: Relational SQL (PostgreSQL) vs. NoSQL Data Modeling

- **ID:** `ADR-002`
- **Status:** `Accepted`
- **Date:** `2026-12-03`
- **Domains Affected:** `03-database-engineering`, `06-software-architecture`

---

## 1. Conflict / Problem Context

System design guides often introduce NoSQL stores early for horizontal write scale, whereas practical backend guides recommend starting exclusively with relational databases. Learners need clear criteria instead of ideology.

---

## 2. Options Considered

| Option | Strengths | Weaknesses / Failure Modes |
| :--- | :--- | :--- |
| **PostgreSQL (Relational Default)** | ACID transactions, foreign-key integrity, flexible ad-hoc joins, JSONB hybrid support, mature indexing (`B-Tree`, `GIN`) | Horizontal write sharding across regions requires explicit partitioning or distributed SQL tooling |
| **NoSQL (Document / Wide-Column / KV)** | Natural fit for ephemeral cache/sessions (Redis), ultra-high-throughput append logs, or pre-joined single-entity reads | Weak cross-entity integrity, duplicated data anomalies, hard ad-hoc querying if access patterns change |

---

## 3. Decision & Rationale

1. **Default to PostgreSQL** as the system of record for domain entities, financial/stateful workflows, and evolving query requirements.
2. **Introduce specialized stores only for measured gaps:**
   - **Redis / Valkey** for ephemeral caching, rate-limiting counters, and short-lived queues.
   - **Document / Columnar stores** only when write throughput or unstructured ingestion cannot be served cleanly by PostgreSQL partitioning or `JSONB`.
3. **Rule of thumb:** Model relationships relationally first; denormalize deliberately only after profiling concrete query bottlenecks.

---

## 4. Consequences & Verification Criteria

- **Positive:** Prevents premature data duplication and multi-store synchronization bugs while teaching ACID isolation levels early.
- **Trade-offs:** Requires mastering normalization, `EXPLAIN ANALYZE`, and indexing strategy before scaling out.
- **Evidence / Sources:** PostgreSQL Documentation; Stripe zero-downtime data infrastructure practices; `skills-for-antigravity` (`database-architect`, `postgres-wizard`).
