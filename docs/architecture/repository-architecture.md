# Repository & Curriculum Architecture (Phase 8)

- **Purpose:** Organize Engineering Academy as a **modular, feature-oriented knowledge base** that remains easy to navigate for learners while keeping raw cloned sources isolated from unified learning paths.

---

## 1. Directory Topology

```text
engineering-academy/
├── package.json                           # ESM ("type": "module"), Node >= 22 engine & validate scripts
├── README.md                              # Root learner entry point, vision, pillars, navigation
├── AGENTS.md                              # Workspace AI tutor & contributor rules
├── CONTRIBUTING.md                        # Contribution, provenance & quality gate guide
├── LICENSE                                # Original Engineering Academy MIT terms + third-party attribution rules
├── .gitignore                             # Excludes research/repository-snapshots/ and personal my-learning/
│
├── docs/
│   ├── architecture/
│   │   ├── knowledge-dependency-graph.md  # Visual Mermaid DAG, learning tracks & Pillar A<->B bridges
│   │   └── repository-architecture.md     # This document
│   ├── curriculum/
│   │   ├── ai-engineer/                   # Verified 164-source AI Engineer reading library & papers
│   │   ├── curriculum-overview.md         # 5-Tier Software Architect -> AI Engineer path across 11 domains
│   │   ├── implementation-roadmap.md      # Delivery milestones & ongoing maintenance plan
│   │   └── learning-tracks.md             # Eren Mode, Role-Focused, Language & Math-from-Zero tracks
│   ├── decisions/                         # Phase 7 conflict-resolution ADRs (ADR-001..ADR-006)
│   ├── learning-methodology/              # 6-stage mastery model (A-F) + retention rules
│   ├── onboarding/                        # Zero-IT beginner orientation (Tier 0)
│   └── research/                          # Audits, license compliance & QA reports
│
├── research/
│   ├── source-registry.yaml               # Master machine-readable source inventory & SHAs
│   └── repository-snapshots/              # Local gitignored clones (21 approved sources)
│
├── curriculum/                            # Normalized 11-domain learning modules (<node-id>.yaml + .md)
│   ├── 01-computer-science/
│   ├── 02-programming/
│   ├── 03-database-engineering/
│   ├── 04-frontend-engineering/
│   ├── 05-backend-engineering/
│   ├── 06-software-architecture/
│   ├── 07-security-engineering/
│   ├── 08-testing/
│   ├── 09-devops/
│   ├── 10-production-engineering/
│   └── 11-ai-engineering/                 # 6-module AI Engineer track (Math/ML -> Transformers -> RAG/Agents/Evals)
│
├── exercises/                             # Stage B-C active coding & analysis labs
├── projects/                              # 4-Tier capstone architecture & engineering projects
├── assessments/                           # Stage D-F recall checks & spaced-repetition tracker
├── knowledge-graph/                       # graph.json machine-readable DAG & bridges
├── templates/                             # Topic, exercise/assessment, ADR & my-learning/ onboarding templates
├── my-learning/                           # Local gitignored learner memory, 5-metric scorecard, daily log & projects/
└── scripts/                               # Zero-dependency Node.js schema, link & DAG validator
```

---

## 2. Design Principles

1. **Strict Separation of Snapshots vs. Curriculum:** Raw external repos live strictly in `research/repository-snapshots/` (never edited, never exposed as the primary study path). Every `curriculum/<domain>/` module synthesizes knowledge with explicit provenance labels (`original_source`, `summarized_knowledge`, `newly_authored`, `engineering_interpretation`, `supplementary_recommendation`).
2. **Paired YAML + Markdown per Node:** Each of the `46` competency nodes in [graph.json](../../knowledge-graph/graph.json) maps 1:1 to `<node-id>.yaml` (machine-readable prerequisites, objectives, sources, and license) and `<node-id>.md` (human-friendly conceptual guide, mental models, code/SQL examples, and trade-offs).
3. **Zero Unverified Dependencies:** Validation runs natively on `Node.js >= 22` (`scripts/validate.mjs`) with zero external npm dependencies.
