# Implementation & Evolution Roadmap (Phase 10)

| Milestone | Scope | Completion Criteria | Status |
| :--- | :--- | :--- | :--- |
| **M1 — Audit & Governance** | Phase 0 workspace audit, Phase 1 source & license audit (`39` sources), source registry | Zero unverified URLs/licenses; registry validates cleanly | **Complete** |
| **M2 — Controlled Acquisition** | Phase 2 shallow/full clones (`21` active snapshots) with pinned SHAs & preserved `LICENSE`/`NOTICE` | All snapshot directories & 40-char SHAs verified on disk | **Complete** |
| **M3 — Architecture & Pedagogy** | Phase 3–7 templates, 10-domain DAG (`33` nodes, `6` bridges), 6-stage learning model, 6 ADRs | Zero circular dependencies; all ADRs backed by primary docs | **Complete** |
| **M4 — Unified Curriculum & Labs** | Phase 8 complete `curriculum/` (`33` YAML + `33` MD + `10` indices), `exercises/`, `projects/`, `assessments/` | Every graph node mapped 1:1; provenance & licenses separated | **Complete** |
| **M5 — Automated QA & Root Docs** | Phase 9–10 extended validator (`scripts/validate.mjs`), QA report, `README.md`, `AGENTS.md`, `CONTRIBUTING.md`, `LICENSE` | `node scripts/validate.mjs` passes with `0 errors` | **Complete** |
| **M6 — Shareable Tutor & Multi-Track Expansion** | Warm interactive onboarding (`templates/my-learning/`), `70` verified sources in `source-registry.yaml`, `40` SWE/CS/AI modules, `learning-tracks.md`, zero-to-design depth & synced labs | `validate.mjs` `0 errors`, 1:1 parity across `graph.json`, `docs/`, `exercises/`, `assessments/` | **Complete** |
| **M7 — Public Portability & Tier 2 Starter** | Relative links everywhere, clean-clone `validate.mjs`, `package.json` (Node `>= 22`), and runnable Tier 2 starter lab | Clean-room `node scripts/validate.mjs` passes with `0 errors` without local gitignored folders | **Complete** |

---

## Ongoing Learner & Maintainer Cadence

1. **Daily Study Loop:** Follow [learning-experience-design.md](../learning-methodology/learning-experience-design.md) (`Prerequisite Gate -> Stage A-E Implementation -> Stage F Recall`).
2. **Spaced Review:** Update `assessments/spaced-repetition-tracker-template.json` locally as concepts clear `+1d -> +3d -> +7d -> +21d`.
3. **Upstream Refresh:** When re-syncing any snapshot in `research/repository-snapshots/`, inspect diffs and `LICENSE` changes before updating [source-registry.yaml](../../research/source-registry.yaml).
