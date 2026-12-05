# Exercise & Assessment Template (Phase 6)

> Copy this template when authoring `exercises/`, `projects/`, or `assessments/` items. Every item must map explicitly to a `topic.id` and measurable learning objectives (`lo-*`).

---

## Metadata

- **Artifact ID:** `<ex|proj|assess>-<domain>-<slug>`
- **Topic ID:** `<topic.id>`
- **Prerequisites Verified:** `[<prereq-id-1>, <prereq-id-2>]`
- **Target Competency Stages:** `Understand | Apply | Implement | Analyze | Engineer | Retain`
- **Estimated Time:** `<minutes / hours>`
- **Primary Language / Stack:** `<JavaScript | Python | SQL | Shell | Architecture>`

---

## 1. Prerequisite Quick Check (Gate Before Starting)

Two 60-second recall questions the learner must answer **without notes** before attempting the exercise:
1. `<Recall question checking prerequisite 1>`
2. `<Recall question checking prerequisite 2>`

---

## 2. Guided Exercise (Stage B — Apply)

- **Objective:** `<lo-id>`
- **Mental Model Prompt:** Before writing code, state the invariant or data flow in 2 sentences.
- **Starter Skeleton / Constraints:**
  ```text
  // Provide boundary constraints and test assertions; omit the core solution.
  ```
- **Progressive Hint Ladder (Use only if blocked):**
  - *Hint 1 (Concept):* `<nudge toward the right property>`
  - *Hint 2 (Structure):* `<nudge toward state/edge case>`
  - *Hint 3 (Verification):* `<how to trace with a concrete 3-element input>`

---

## 3. Independent Implementation Challenge (Stage C — Implement)

- **Problem Statement:** `<Clear specification with input/output contract and edge cases>`
- **Acceptance Criteria (Must Pass Without External Libraries):**
  - [ ] Handles empty / boundary inputs cleanly.
  - [ ] Meets target time and space complexity (`O(...)`).
  - [ ] Passes unit tests written by the learner.

---

## 4. Engineering Trade-Off & Production Analysis (Stages D & E — Analyze & Engineer)

- **Scenario:** `<Realistic production constraint—e.g., 100k RPS, tail latency, concurrent writes, or security boundary>`
- **Questions:**
  1. Which failure mode breaks the naive implementation first?
  2. What changes when moving from single-process memory to a shared database or distributed cache?
  3. Record your decision and trade-off rationale in 4–6 sentences.

---

## 5. Knowledge Retention & Spaced Recall (Stage F — Retain)

- **Zero-Hint Recall Prompts (Review at +1d, +3d, +7d, +21d):**
  1. `<Prompt testing core mechanism from memory>`
  2. `<Prompt testing worst-case complexity or failure mode>`
  3. `<Prompt testing practical engineering transfer>`
- **Practical Reconstruction Drill (At +14d):** Re-implement the core invariant from a blank file in under 15 minutes and pass the original test cases.
