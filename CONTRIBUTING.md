# Contributing to Engineering Academy

Thank you for helping improve this Software Engineering & Software Architect curriculum.

## 1. Content & Source Integrity

- **Verify Sources First:** All external repositories must be recorded in [source-registry.yaml](file:///c:/Engineering%20Academy/research/source-registry.yaml) with canonical URL, verified `LICENSE`, and pinned commit SHA before citing.
- **No Unlicensed or `NoDerivatives` Material:** Do not integrate content from `CC-BY-NC-ND` or license-less repositories.
- **Label Provenance:** Follow [topic-template.yaml](file:///c:/Engineering%20Academy/templates/topic-template.yaml) to separate `original_source`, `summarized_knowledge`, `newly_authored`, and `engineering_interpretation`.

## 2. Adding or Updating Curriculum Modules

1. Register any new competency node in [graph.json](file:///c:/Engineering%20Academy/knowledge-graph/graph.json) and [knowledge-dependency-graph.md](file:///c:/Engineering%20Academy/docs/architecture/knowledge-dependency-graph.md).
2. Create paired `curriculum/<domain>/<node-id>.yaml` and `<node-id>.md` files plus practice items using [exercise-and-assessment-template.md](file:///c:/Engineering%20Academy/templates/exercise-and-assessment-template.md).
3. Document significant architectural trade-offs using [adr-template.md](file:///c:/Engineering%20Academy/templates/adr-template.md) in `docs/decisions/`.
4. Run the validator and verify `0 errors`:
   ```bash
   node scripts/validate.mjs
   ```
