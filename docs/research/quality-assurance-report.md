# Quality Assurance & Validation Report

- **Last Verified:** 2026-12-06
- **Validator Script:** [validate.mjs](../../scripts/validate.mjs) (zero third-party dependencies, `Node.js >= 22`)
- **Final Status:** **PASSED (`0` errors, `exit code 0` on both clean-clone default mode and `--with-snapshots` mode)**

---

## 1. Source Validation Checks

| Check | Outcome | Observed Evidence |
| :--- | :--- | :--- |
| Canonical URLs & Identities | **PASS** | `70` sources tracked in [source-registry.yaml](../../research/source-registry.yaml); zero fabricated identities (`21` acquired locally, `46` `reference-only-no-clone`, `3` `blocked-unresolved`). |
| License Verification | **PASS** | Every acquired source's root `LICENSE`/`LICENSE.txt`/`LICENSE.md` (and `NOTICE` where applicable) verified on disk; `NoDerivatives` (`CC-BY-NC-ND-4.0`) and license-less repos isolated/blocked. |
| Snapshot SHA Parity | **PASS** | All `21` acquired snapshots in `research/repository-snapshots/` verified with 40-char commit SHAs (`--with-snapshots` passes `0` errors locally, while fresh clones pass without needing gitignored snapshots). |
| Safety Boundary | **PASS** | Zero external npm dependencies (`package.json` enforces `"type": "module"` and `node >= 22`); snapshots & `my-learning/` excluded via [.gitignore](../../.gitignore). |

---

## 2. Curriculum, Pedagogy & Knowledge Graph Validation Checks

| Check | Outcome | Observed Evidence |
| :--- | :--- | :--- |
| Zero-IT & Tier 1–2 Starters | **PASS** | [start-here-zero-to-one.md](../onboarding/start-here-zero-to-one.md) + runnable starter labs in `exercises/starter/tier-1/` and `exercises/starter/tier-2/` verified present and syntax-checked (`node --check`). |
| Language & Analogy Consistency | **PASS** | All `40` curriculum guides, `4` exercise packs, `4` capstone specs, and `4` assessments authored in clear Indonesian paired with everyday analogies and standard industry English terms. |
| 10-Domain Structure | **PASS** | All `10` domains in [graph.json](../../knowledge-graph/graph.json) have dedicated `curriculum/<domain>/README.md` indexes. |
| 1:1 Topic Parity & DAG Sync | **PASS** | `40` nodes in `graph.json` match `40` `<node-id>.yaml` + `40` `<node-id>.md` files (`0` orphans, `0` duplicate IDs, and matching `tier`, `pillar`, `mandatory_prerequisites`, and `recommended_prerequisites`). |
| Acyclic Dependency Graph | **PASS** | DFS cycle check confirmed `0` circular dependencies across all prerequisites. |
| Pillar A <-> B Bridges | **PASS** | `6` explicit cross-pillar bridges connect CS theory (Big-O, Hash Tables, Trees, Concurrency, Distributed Systems) to DB, Frontend, Backend, and SRE decisions. |
| Exercise/Project/Assessment Coverage | **PASS** | Every topic YAML links cleanly to existing files under `exercises/`, `projects/`, and `assessments/`. |

---

## 3. Documentation & Technical Validation Checks

| Check | Outcome | Observed Evidence |
| :--- | :--- | :--- |
| Portable Relative Links | **PASS** | `88` tracked Markdown files checked (`0` hardcoded `file:///` links; all relative cross-links resolve cleanly inside repo root). |
| Provenance & Attribution | **PASS** | Every topic `.yaml` explicitly separates `original_source`, `summarized_knowledge`, `newly_authored`, `engineering_interpretation`, and `supplementary_recommendation`, and references valid `source_id` entries. |
| JSON, YAML & JS Starter Syntax | **PASS** | [graph.json](../../knowledge-graph/graph.json), [spaced-repetition-tracker-template.json](../../assessments/spaced-repetition-tracker-template.json), [source-registry.yaml](../../research/source-registry.yaml), `40` topic YAMLs, `validate.mjs`, and `4` starter JS files passed cleanly. |
| Architectural Conflict Resolution | **PASS** | `6` ADRs ([ADR-001..ADR-006](../decisions/README.md)) resolve auth, SQL/NoSQL, monolith/microservices, ORM/SQL, testing, and deployment trade-offs. |
| Clean-Clone Portability | **PASS** | Clean-room folder simulation outside the original workspace path verified `node scripts/validate.mjs` exits `0` with zero gitignored dependencies. |
