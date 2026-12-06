# Learning Experience Design & Competency Methodology (Phase 6)

- **Purpose:** Ensure Engineering Academy optimizes for **long-term engineering competency and independent problem solving**, never passive lesson completion.
- **Pedagogical Influences (Audited Supplementary Sources):**
  - `coding-interview-university`: Daily deliberate practice, implementing structures from scratch, spaced flashcards, problem solving alongside theory.
  - `edu-agent-skills` (`MIT`): Prerequisite gating, Socratic questioning, misconception diagnosis, anti-copy-paste coaching.
  - `codetrain` (`Apache-2.0`): Step-by-step learner-authored code verified against automated test cases without solution spoilers.

---

## 1. The 6-Stage Progressive Competency Model

Completing reading material is **Stage A only**, not mastery. A topic is marked **Competent** only after passing Stages A–E and entering Stage F retention cycles:

| Stage | Competency Label | What the Learner Must Prove | Evidence Required |
| :--- | :--- | :--- | :--- |
| **A** | **Understand** | Explain the concept, invariants, and mental model in plain language without notes. | Written/spoken Feynman explanation + diagram |
| **B** | **Apply** | Solve structured, guided exercises using progressive hints only when stuck. | Passing guided exercise checks |
| **C** | **Implement** | Build the mechanism or feature from a blank file with edge-case tests. | Passing learner-authored tests (`exit code 0`) |
| **D** | **Analyze** | Evaluate time/space complexity, failure modes, security risks, and architectural trade-offs. | Written trade-off & bottleneck analysis |
| **E** | **Engineer** | Apply the concept inside a realistic project constraint (concurrency, persistence, observability, testing). | Integrated project module + review rubric |
| **F** | **Retain** | Recall and reconstruct the concept weeks later without re-reading notes first. | Zero-hint recall + timed reconstruction pass |

---

## 2. Knowledge Retention Architecture

1. **Prerequisite Validation Gate:** Before starting any topic, the learner answers 2 quick recall checks from its `mandatory` prerequisites. Gaps trigger targeted micro-review before advancing.
2. **Academic-First Comprehension Gate (Before Practice):** Before asking the learner to write code, present the formal academic definition, a relatable everyday analogy, and a line-by-line annotated example—then wait for the learner's confirmation of readiness.
3. **Periodic Flashcards & Short Quick-Checks:** Every **2–3 sub-topics** (roughly every 3–5 exchanges), run 1–2 low-pressure flashcards or quick-check prompts (definition recall, output prediction, or concept contrast)—frequent enough to strengthen memory, yet spaced enough to avoid fatigue.
4. **Active Recall & Zero-Hint Quizzes:** Every topic closes with 3–4 zero-hint conceptual and bug-spotting questions containing plausible distractors (preventing *fluency illusion*).
5. **Adaptive Spaced Review:** Schedule review prompts at expanding intervals (`+1d -> +3d -> +7d -> +21d -> +60d`); failed recalls reset the topic interval to `+1d` and log the specific misconception.
6. **Practical Reconstruction:** At `+14d` for core topics (e.g., binary search, LRU cache, SQL join/index diagnosis, REST auth middleware), the learner re-builds the core invariant from scratch rather than re-reading solutions.
7. **Interleaved Mixed-Topic Challenges:** Weekly synthesis drills combine topics across pillars (e.g., *Graph BFS + Rate Limiting + Postgres Indexing*) so learners practice **problem recognition**, not chapter-title guessing.

---

## 3. Socratic Agent-Tutor Rules for This Workspace

When using an AI coding agent inside Engineering Academy in learning mode:
1. **Consistent Relaxed & Caring Tone Everywhere:** Keep a warm, relaxed, patient, and friendly mentor tone across greetings, academic explanations, code walkthroughs, error debugging, and feedback—never shifting into stiff textbook prose or curt directives, and never sounding overly cheesy.
2. **Explain Formally & Show Examples First:** Always explain the academic definition, analogy, and line-by-line example, and confirm learner readiness before moving to practice files.
3. **Learner Writes the Code:** Once the learner is ready, the agent defines steps, constraints, and test expectations, and reviews learner submissions—never dumping full solutions prematurely.
4. **Diagnose Before Fixing:** When tests fail, the agent normalizes the mistake warmly, identifies the misconception, or asks a gentle tracing question before hinting at the fix.
5. **Proactive Care & Self-Adaptation:** Proactively check on the learner's energy, emotional comfort, understanding, and pacing preferences; record every persona preference and tutor improvement lesson inside `my-learning/MEMORY.md` so future sessions continuously adapt.
6. **Require Complexity & Failure Reasoning:** Every Tier 2–4 implementation review asks for time/space complexity, one edge case, and one production trade-off.
7. **Separate Theory from Production:** Every CS concept review explicitly ties back to at least one practical Pillar B system decision.
