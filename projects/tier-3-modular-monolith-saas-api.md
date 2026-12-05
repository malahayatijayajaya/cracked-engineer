# Proyek Tier 3 — SaaS Modular Monolith Multi-Tenant

- **Domain Terintegrasi:** `04-frontend-engineering` (React/Next.js + A11y), `05-backend-engineering`, `06-software-architecture` (DDD/Hexagonal), `07-security-engineering`, `08-testing`
- **Prasyarat:** Modul Tier 3 + [ADR-001](file:///c:/Engineering%20Academy/docs/decisions/ADR-001-authentication-sessions-vs-jwt.md), [ADR-003](file:///c:/Engineering%20Academy/docs/decisions/ADR-003-modular-monolith-vs-microservices.md), [ADR-005](file:///c:/Engineering%20Academy/docs/decisions/ADR-005-testing-strategy-pyramid-vs-trophy.md)

## Spesifikasi Bangun Sendiri
1. **Modul Terbatas (*Bounded Contexts*):** Pisahkan `identity/`, `billing/`, dan `workspace/` dalam 1 Modular Monolith (`domain/` murni tanpa import SQL/HTTP).
2. **Keamanan & Autentikasi:** Password **Argon2id**, sesi `HttpOnly`, *rate limiting*, `Idempotency-Key` pada endpoint mutasi, serta dokumen threat model STRIDE.
3. **Frontend React & Tes Integrasi Nyata:** Dashboard React/Next.js aksesibel yang diuji bersama integration test API + database asli (termasuk tes tolak akses lintas tenant `403`/`404`).
