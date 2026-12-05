# Architectural Decisions & Conflict Resolutions (Phase 7)

This directory resolves conflicting engineering practices across sources using primary documentation, measurable trade-offs, and explicit context boundaries. Use [adr-template.md](file:///c:/Engineering%20Academy/templates/adr-template.md) for new decisions.

| ADR | Decision Area | Default Engineering Position |
| :--- | :--- | :--- |
| [ADR-001](file:///c:/Engineering%20Academy/docs/decisions/ADR-001-authentication-sessions-vs-jwt.md) | Authentication Strategy | Opaque server-side sessions (`HttpOnly`, `Secure`, `SameSite`) for web apps; short-lived JWTs only for stateless service/federated boundaries |
| [ADR-002](file:///c:/Engineering%20Academy/docs/decisions/ADR-002-sql-vs-nosql-data-modeling.md) | SQL vs. NoSQL | PostgreSQL relational core by default; NoSQL (Redis/KV/document) only for measured access patterns |
| [ADR-003](file:///c:/Engineering%20Academy/docs/decisions/ADR-003-modular-monolith-vs-microservices.md) | Modular Monolith vs. Microservices | Start with a strict Modular Monolith; extract services only on verified scaling, release, or team-boundary triggers |
| [ADR-004](file:///c:/Engineering%20Academy/docs/decisions/ADR-004-orm-vs-raw-sql-and-query-builders.md) | ORM vs. Raw SQL / Query Builders | Typed query builder or explicit repository SQL for complex queries; constrain ORMs against implicit N+1 & lazy loading |
| [ADR-005](file:///c:/Engineering%20Academy/docs/decisions/ADR-005-testing-strategy-pyramid-vs-trophy.md) | Testing Strategy | Integration-weighted *Testing Trophy*: pure unit tests for domain invariants + real-DB HTTP integration tests + focused E2E |
| [ADR-006](file:///c:/Engineering%20Academy/docs/decisions/ADR-006-deployment-single-node-containers-vs-kubernetes.md) | Deployment Architecture | Reproducible containers (`Docker`) + single/managed runtime first; adopt Kubernetes only when multi-service fleet scale demands it |
