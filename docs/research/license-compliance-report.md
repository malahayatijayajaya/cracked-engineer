# License Compliance & Provenance Report (Phase 10)

- **Last Updated:** 2026-12-06
- **Total Cataloged Sources:** `70` in [source-registry.yaml](../../research/source-registry.yaml) (`21` acquired locally in gitignored snapshots, `46` `reference-only-no-clone`, `3` `blocked-unresolved`; representative license classes summarized below).

---

## 1. License Distribution & Boundary Policy

| License Class | Repositories | Redistribution & Isolation Rule |
| :--- | :--- | :--- |
| **`CC0-1.0` (Public Domain)** | `mdn/learning-area` | Unrestricted reuse; retain source credit in module provenance. |
| **`MIT`** | `cybersecurity-skills`, `edu-agent-skills`, `ossu/computer-science`, `Sairyss/domain-driven-hexagon`, `javascript-testing-best-practices`, `clean-code-javascript`, `learn-postgresql`, `javascript-algorithms`, `learn-python`, `clean-code-python`, `agent-tutor-skill`, `xDido/chiron` | Retain copyright notices in attribution metadata and `research/repository-snapshots/`. |
| **`Apache-2.0`** | `skills-for-antigravity`, `InferHaven/agent-skills` (`codetrain`), `Netflix/chaosmonkey` | Preserve `LICENSE` and third-party `NOTICE` files (e.g., Prism/Pyodide in `codetrain`). Note upstream `vibeforge1111/vibeship-spawner-skills` README states Apache-2.0 without a root `LICENSE` file; vetted per skill. |
| **`CC-BY-4.0`** | `system-design-primer`, `design-patterns-for-humans` | Attribution required (`attribution` field in every citing `.yaml` and `.md`). |
| **`CC-BY-SA-4.0` / `2.5`** | `coding-interview-university`, `nodebestpractices`, `mdn/curriculum` (prose) | **ShareAlike Boundary:** Original/adapted ShareAlike material is explicitly tagged under `original_source` / `summarized_knowledge` separately from newly authored `MIT` explanations. |
| **Proprietary (`Reference Only`)** | Google SRE, Netflix TechBlog, Stripe Engineering, Cloudflare Docs | Never copied verbatim; concepts synthesized with attribution links only. |
| **`CC-BY-NC-ND-4.0` / Missing License (`Rejected` or `Reference Only`)** | `ByteByteGoHq/system-design-101`, `karanpratapsingh/system-design`, `faif/python-patterns`, `TheOdinProject/curriculum` | Blocked from adaptation (`NoDerivatives` or missing root `LICENSE` file). |

---

## 2. Repository Licensing Structure

- Original Engineering Academy curriculum structure, newly authored explanations, validation tooling, exercises, projects, and ADRs are licensed under **MIT** ([LICENSE](../../LICENSE)).
- Every curriculum topic YAML records `content_provenance` separating `original_source`, `summarized_knowledge`, `newly_authored`, `engineering_interpretation`, and `supplementary_recommendation`.
