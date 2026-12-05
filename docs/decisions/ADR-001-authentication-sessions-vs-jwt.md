# ADR-001: Stateful Sessions vs. Stateless JWT Authentication

- **ID:** `ADR-001`
- **Status:** `Accepted`
- **Date:** `2026-12-03`
- **Domains Affected:** `05-backend-engineering`, `07-security-engineering`, `04-frontend-engineering`

---

## 1. Conflict / Problem Context

Tutorials and agent skills frequently conflict on user authentication: frontend-heavy guides often store JWTs in `localStorage` for every app, while security engineering guides warn against unrevocable client-held tokens and XSS exfiltration.

---

## 2. Options Considered

| Option | Strengths | Weaknesses / Failure Modes |
| :--- | :--- | :--- |
| **Opaque Server Sessions (DB / Redis + `HttpOnly` Cookie)** | Instant revocation on logout/breach, zero XSS token theft via `HttpOnly`, tiny cookie payload | Requires session store lookup per authenticated request; needs CSRF protection (`SameSite=Lax/Strict` + anti-CSRF checks) |
| **Stateless JWTs in `localStorage`** | No central session lookup for signature verification | Cannot be revoked before expiry without maintaining a deny-list (re-introducing state); completely exposed to XSS scripts |
| **Short-lived Access JWT + Rotating Refresh Token (`HttpOnly` Cookie)** | Works across distributed/third-party OAuth2/OIDC boundaries; limits access token blast radius | Higher complexity (refresh rotation, reuse detection, clock skew) |

---

## 3. Decision & Rationale

1. **Default for first-party web & SaaS backends:** Use **opaque server-side session tokens** stored hashed in PostgreSQL or Redis, delivered via `HttpOnly; Secure; SameSite=Lax` cookies.
2. **Use short-lived JWTs (`<= 15m`) + rotating refresh tokens** only when integrating OAuth2/OIDC identity providers, multi-domain microservices where central session calls are benchmarked bottlenecks, or mobile/machine-to-machine API clients.
3. **Never store long-lived bearer tokens in `localStorage` or `sessionStorage`.**

---

## 4. Consequences & Verification Criteria

- **Positive:** Immediate session invalidation on password reset, role downgrade, or compromise; immune to `document.cookie` JS theft.
- **Trade-offs:** Session middleware adds a fast indexed/cached lookup (typically `< 1 ms` in Redis).
- **Evidence / Sources:** OWASP Session Management & Authentication Cheat Sheets; `briiirussell/cybersecurity-skills` (`iam-audit`, `owasp-audit`).
