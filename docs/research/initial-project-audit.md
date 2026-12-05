# Initial Project Audit (Phase 0)

- **Audit Date:** 2026-12-03
- **Workspace:** `c:\Engineering Academy`
- **Mission Phase:** Phase 0 — Existing Repository & Environment Audit
- **Status:** Complete (Greenfield Baseline Established)

---

## 1. Executive Summary

`c:\Engineering Academy` was audited prior to creating or modifying any project files. The directory was completely empty (`0` filesystem entries, no `.git` repository, no documentation, no curriculum modules, and no prior research artifacts). Engineering Academy is therefore a **greenfield repository** with no legacy structure to migrate, no duplicated materials to reconcile, and no conflicting local conventions.

Because no local project history exists on disk, unlinked Pillar B source names (`Agent Tutor`, `Chiron`, `edu-agent-skills`, `Code Teacher`, `CodeTrain`) could not be resolved from prior repository records and required external verification in Phase 1 (documented in [source-repository-audit.md](file:///c:/Engineering%20Academy/docs/research/source-repository-audit.md)).

---

## 2. Inspected Baseline Inventory

| Category | Observed State (Pre-Initialization) | Notes |
| :--- | :--- | :--- |
| **Directory Structure** | Empty (`Entry count: 0`) | No root files, subdirectories, or hidden dotfiles present. |
| **Version Control** | No `.git` directory | Initialized cleanly on `main` during approved Batch A. |
| **Existing Documentation** | None | No `README.md`, `CONTRIBUTING.md`, `LICENSE`, `AGENTS.md`, or `docs/` tree. |
| **Existing Curriculum Files** | None | No `curriculum/`, `exercises/`, `projects/`, `assessments/`, or `knowledge-graph/`. |
| **Existing Agent Instructions** | None | Repository-level `AGENTS.md` to be authored only when conventions stabilize. |
| **Source Inventories & Decisions** | None | No `source-registry.yaml`, ADRs, or prior research logs on disk. |
| **Duplicated / Outdated Materials** | None | N/A on greenfield baseline. |

---

## 3. Host Environment & Tooling Findings

| Tool / Runtime | Observed Version / State | Architectural Implication |
| :--- | :--- | :--- |
| **OS** | Windows | Use forward slashes in Markdown links and cross-platform path handling in scripts. |
| **Git** | `2.56.0.windows.2` | Ready for Phase 2 repository cloning, commit SHA pinning, and branch governance. |
| **Node.js** | `v24.20.0` | Ready for zero-dependency validation scripts (YAML/JSON parsing, DAG cycle checks, link checks). |
| **Python** | Not installed (Microsoft Store stub only) | Do not rely on Python tooling unless explicitly approved and installed later. |

---

## 4. Missing Components (Target Architecture Gap)

To achieve the Engineering Academy mission, the following core components must be built incrementally after source auditing and approval:

1. **Governance & Provenance Layer:** [source-registry.yaml](file:///c:/Engineering%20Academy/research/source-registry.yaml), license compliance boundaries, and source attribution rules.
2. **Curriculum Architecture:** Modular 10-domain structure connecting Pillar A (CS fundamentals) to Pillar B (practical engineering).
3. **Knowledge Dependency Graph:** Acyclic prerequisite graph (`docs/architecture/knowledge-dependency-graph.md` + machine-readable JSON) separating mandatory vs. recommended prerequisites.
4. **Learning Experience & Retention System:** 6-stage competency progression (`Understand -> Apply -> Implement -> Analyze -> Engineer -> Retain`) with active recall and spaced repetition.
5. **Automated Validation:** Zero-dependency Node.js checks for schema conformance, duplicate topic IDs, broken internal links, and circular dependencies.

---

## 5. Technical Inconsistencies & Risks

| Risk / Inconsistency | Severity | Evidence / Context | Mitigation |
| :--- | :--- | :--- | :--- |
| **`CC-BY-SA-4.0` ShareAlike Boundary** | High | Pillar A primary source (`jwasham/coding-interview-university`) uses `CC-BY-SA-4.0`, whereas Pillar B sources use `MIT` or `Apache-2.0` and industry blogs are proprietary. | Strictly separate original/adapted `CC-BY-SA-4.0` excerpts from newly authored explanations and reference links; record license per topic. |
| **Unresolved Pillar B Identities** | High | 5 of 7 Pillar B entries were provided by name without URLs; `Chiron` and `Code Teacher` match multiple distinct GitHub repositories. | Never guess identities; record ambiguous entries as `Unresolved` until confirmed by the project owner. |
| **Pillar A Scope Coverage** | Medium | `coding-interview-university` explicitly excludes JavaScript, HTML/CSS/frontend, and SQL, and relies heavily on external links whose licenses differ from the repo license. | Pair Pillar A with authoritative Pillar B and primary official docs; audit linked resources individually before citing. |
| **AI-Repaired Upstream Conversions** | Medium | `omer-metin/skills-for-antigravity` states its Markdown skills were AI-repaired from YAML in `vibeforge1111/vibeship-spawner-skills` (which lacks a root `LICENSE` file despite a README claim). | Treat as Secondary Source; verify technical accuracy and license provenance per skill before integration. |
| **Python Absence on Host** | Low | `python` is unavailable on the local Windows host. | Author validation scripts in Node.js (`v24.20.0`) standard library (`fs`, `path`). |

---

## 6. Recommended Conventions to Establish

1. **Scale-Proportional Modularity:** Create directories and files only as each phase is approved and populated (no empty placeholder folders).
2. **Machine-Readable Metadata:** Pair human-readable Markdown docs with YAML/JSON registries (`source-registry.yaml`, topic metadata, dependency graph JSON) validated via Node.js.
3. **Strict Provenance Labeling:** Every curriculum topic must explicitly distinguish `original_source`, `summarized_knowledge`, `newly_authored`, `engineering_interpretation`, and `supplementary_recommendation`.
4. **Incremental Phase Gates:** Complete Phase 1 audit -> Phase 2 acquisition -> Phase 3–6 architecture/schema/graph -> Phase 7–8 integration -> Phase 9–10 QA & root docs.
