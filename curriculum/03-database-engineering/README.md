# Domain 03 — Database Engineering (`PostgreSQL` & Relational Core)

- **Primary / Supplementary Sources:** `learn-postgresql` (`MIT`), `skills-for-antigravity` (`database-architect`, `postgres-wizard` — `Apache-2.0`), `ossu-computer-science` (`MIT`), PostgreSQL Official Documentation
- **Purpose:** Turn SQL from basic CRUD into architectural mastery: relational modeling, B-Tree/GIN indexing, query-plan profiling (`EXPLAIN ANALYZE`), ACID isolation levels, MVCC concurrency, and backup/recovery.

## Modules in Study Order

| Order | Module | Tier | Key CS Links |
| :--- | :--- | :--- | :--- |
| 1 | [Relational Model, SQL, Normalization & Database Design](db-relational-sql-design.md) | Core | Set theory, functional dependencies (`cs-math-discrete-probability`) |
| 2 | [B-Tree/Hash Indexing, Query Plans & Performance Tuning](db-indexing-and-query-optimization.md) | Intermediate | Big-O (`cs-algorithm-analysis-big-o`), B-Trees & Hash tables |
| 3 | [Transactions, ACID, Isolation Levels, PostgreSQL & Backups](db-transactions-acid-postgresql.md) | Intermediate | OS locks & deadlocks (`cs-os-processes-concurrency`), Distributed replication |
| 4 | [NoSQL Trade-Offs, Redis, Full-Text Search & Zero-Downtime Migrations](db-nosql-search-migrations.md) | Intermediate | [ADR-002](../../docs/decisions/ADR-002-sql-vs-nosql-data-modeling.md), PostgreSQL `JSONB`/`GIN`, Expand-and-Contract DDL |
