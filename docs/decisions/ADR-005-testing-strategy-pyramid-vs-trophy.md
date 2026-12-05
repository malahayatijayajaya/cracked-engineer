# ADR-005: Testing Strategy — Pyramid vs. Integration-Weighted Trophy

- **ID:** `ADR-005`
- **Status:** `Accepted`
- **Date:** `2026-12-03`
- **Domains Affected:** `08-testing`, `05-backend-engineering`, `04-frontend-engineering`

---

## 1. Conflict / Problem Context

Classic testing advice promotes mostly isolated mocked unit tests (Test Pyramid), whereas modern web/API engineering guides show over-mocked unit tests pass while real SQL queries, auth middleware, and serialization break in production.

---

## 2. Options Considered

| Option | Strengths | Weaknesses / Failure Modes |
| :--- | :--- | :--- |
| **Mock-Heavy Unit Pyramid** | Sub-second execution | High false confidence when mocks drift from real DB constraints, HTTP contracts, and framework behavior |
| **Integration-Weighted Testing Trophy** | Tests real HTTP routes, validation, auth, and ephemeral real PostgreSQL; keeps pure unit tests for complex domain logic | Slightly slower setup (requires ephemeral DB container/test schema) |

---

## 3. Decision & Rationale

1. **Pure Domain Unit Tests (No Mocks):** Test complex algorithms, state machines, pricing/domain rules, and edge cases directly.
2. **Component / API + Real-DB Integration Tests (Primary Confidence Layer):** Test HTTP controllers -> services -> real database transactions/constraints end-to-end without mocking the DB.
3. **Focused E2E Smoke Tests:** Cover only critical user journeys (signup/login, checkout/core mutation) to avoid flaky, slow suites.

---

## 4. Consequences & Verification Criteria

- **Positive:** Catches SQL constraint bugs, auth bypasses, schema drift, and serialization errors before deployment.
- **Trade-offs:** Requires clean test-data isolation (per-test transactions or clean schema resets) and containerized DB in CI.
- **Evidence / Sources:** `goldbergyoni/javascript-testing-best-practices`; Google SRE *Testing for Reliability*; `skills-for-antigravity` (`test-architect`).
