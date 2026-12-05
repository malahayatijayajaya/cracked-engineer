#!/usr/bin/env node
/**
 * Engineering Academy repository validator (zero third-party dependencies).
 * Verifies:
 *  1. Required root, doc, template, exercise, project, and assessment files exist.
 *  2. All Markdown file:/// links across the entire repository resolve on disk.
 *  3. JSON files parse cleanly (knowledge-graph/graph.json, spaced-repetition tracker).
 *  4. research/source-registry.yaml uniqueness, required keys, 40-char SHAs, and local snapshots.
 *  5. knowledge-graph/graph.json DAG acyclicity (DFS), valid domains, and Pillar A <-> B bridges.
 *  6. 1:1 Curriculum coverage: every domain has README.md, every graph node has .yaml + .md,
 *     zero duplicate topic IDs, valid source_id references, and existing practice paths.
 */

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

let errors = 0;

function fail(msg) {
  console.error(`ERROR: ${msg}`);
  errors += 1;
}

function ok(msg) {
  console.log(`OK: ${msg}`);
}

const requiredFiles = [
  "README.md",
  "AGENTS.md",
  "CONTRIBUTING.md",
  "LICENSE",
  ".gitignore",
  "docs/research/initial-project-audit.md",
  "docs/research/source-repository-audit.md",
  "docs/research/license-compliance-report.md",
  "docs/architecture/knowledge-dependency-graph.md",
  "docs/architecture/repository-architecture.md",
  "docs/curriculum/curriculum-overview.md",
  "docs/curriculum/implementation-roadmap.md",
  "docs/learning-methodology/learning-experience-design.md",
  "docs/onboarding/start-here-zero-to-one.md",
  "docs/decisions/README.md",
  "research/source-registry.yaml",
  "knowledge-graph/graph.json",
  "templates/topic-template.yaml",
  "templates/exercise-and-assessment-template.md",
  "templates/adr-template.md",
  "exercises/README.md",
  "exercises/starter/tier-1/01-js-basics.js",
  "exercises/starter/tier-1/01-js-basics.test.js",
  "exercises/starter/tier-1/02-html-css-card.html",
  "exercises/starter/tier-1/02-html-css-card.css",
  "exercises/starter/tier-1/03-python-basics.py",
  "projects/README.md",
  "assessments/README.md",
  "assessments/spaced-repetition-tracker-template.json",
];

for (const rel of requiredFiles) {
  if (!fs.existsSync(path.join(ROOT, rel))) {
    fail(`Missing required file: ${rel}`);
  }
}

// Recursively collect Markdown files outside research/repository-snapshots and .git
function collectFiles(dirRel, ext) {
  const full = path.join(ROOT, dirRel);
  if (!fs.existsSync(full)) return [];
  const results = [];
  for (const entry of fs.readdirSync(full, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "repository-snapshots") continue;
    const childRel = dirRel === "." ? entry.name : path.join(dirRel, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFiles(childRel, ext));
    } else if (entry.name.endsWith(ext)) {
      results.push(childRel);
    }
  }
  return results;
}

const mdFiles = collectFiles(".", ".md");
let checkedLinks = 0;
for (const rel of mdFiles) {
  const text = fs.readFileSync(path.join(ROOT, rel), "utf8");
  for (const match of text.matchAll(/\(file:\/\/\/([^)#]+)(?:#[^)]*)?\)/g)) {
    checkedLinks += 1;
    const target = decodeURIComponent(match[1]).replace(/\//g, path.sep);
    if (!fs.existsSync(target)) {
      fail(`Broken file:/// link in ${rel} -> ${target}`);
    }
  }
}
ok(`Checked ${mdFiles.length} Markdown files (${checkedLinks} file:/// links resolved)`);

// Validate spaced repetition JSON
try {
  const sr = JSON.parse(
    fs.readFileSync(path.join(ROOT, "assessments/spaced-repetition-tracker-template.json"), "utf8"),
  );
  if (!Array.isArray(sr.records) || sr.records.length === 0) {
    fail("spaced-repetition-tracker-template.json has no records");
  }
} catch (err) {
  fail(`Invalid JSON in spaced-repetition-tracker-template.json: ${err.message}`);
}

// Validate research/source-registry.yaml
const registryIds = new Set();
const registryPath = path.join(ROOT, "research/source-registry.yaml");
if (fs.existsSync(registryPath)) {
  const yaml = fs.readFileSync(registryPath, "utf8");
  if (yaml.includes("\t")) fail("Tabs found in research/source-registry.yaml");

  const blocks = yaml.split(/^\s{2}-\s+id:\s+/m).slice(1);
  const validStatuses = new Set([
    "acquired",
    "acquired-shallow",
    "pending",
    "pending-approval",
    "reference-only-no-clone",
    "blocked-unresolved",
  ]);

  for (const block of blocks) {
    const id = block.split(/\r?\n/)[0].trim();
    if (registryIds.has(id)) fail(`Duplicate source id in registry: ${id}`);
    registryIds.add(id);

    for (const key of ["name:", "pillar:", "classification:", "acquisition_status:", "commit_sha:", "acquisition_date:"]) {
      if (!block.includes(key)) fail(`Source '${id}' missing required key '${key}'`);
    }

    const statusMatch = block.match(/^\s{4}acquisition_status:\s+([a-z0-9-]+)/m);
    if (!statusMatch || !validStatuses.has(statusMatch[1])) {
      fail(`Source '${id}' has invalid acquisition_status: ${statusMatch?.[1] ?? "missing"}`);
    } else if (statusMatch[1].startsWith("acquired")) {
      const snapMatch = block.match(/^\s{4}snapshot_path:\s+(.+)$/m);
      const shaMatch = block.match(/^\s{4}commit_sha:\s+"?([0-9a-f]{40})"?/m);
      if (!shaMatch) fail(`Acquired source '${id}' lacks valid 40-char commit_sha`);
      if (!snapMatch || !fs.existsSync(path.join(ROOT, snapMatch[1].trim()))) {
        fail(`Acquired source '${id}' snapshot directory missing: ${snapMatch?.[1] ?? "unset"}`);
      }
    }
  }
  ok(`Validated ${registryIds.size} source entries in research/source-registry.yaml`);
}

// Validate knowledge-graph/graph.json & 1:1 curriculum coverage
const graphPath = path.join(ROOT, "knowledge-graph/graph.json");
if (fs.existsSync(graphPath)) {
  let graph;
  try {
    graph = JSON.parse(fs.readFileSync(graphPath, "utf8"));
  } catch (err) {
    fail(`Invalid JSON in knowledge-graph/graph.json: ${err.message}`);
  }

  if (graph) {
    const domainIds = new Set((graph.domains || []).map((d) => d.id));
    for (const d of domainIds) {
      const domainReadme = path.join(ROOT, "curriculum", d, "README.md");
      if (!fs.existsSync(domainReadme)) {
        fail(`Missing domain README: curriculum/${d}/README.md`);
      }
    }

    const nodeMap = new Map();
    for (const node of graph.nodes || []) {
      if (!node.id || !node.title || !node.domain) {
        fail(`Graph node missing required fields: ${JSON.stringify(node)}`);
        continue;
      }
      if (nodeMap.has(node.id)) fail(`Duplicate graph node id: ${node.id}`);
      if (!domainIds.has(node.domain)) fail(`Node '${node.id}' references unknown domain '${node.domain}'`);
      nodeMap.set(node.id, node);
    }

    for (const node of nodeMap.values()) {
      for (const prereq of [...(node.mandatory_prerequisites || []), ...(node.recommended_prerequisites || [])]) {
        if (!nodeMap.has(prereq)) {
          fail(`Node '${node.id}' references missing prerequisite '${prereq}'`);
        }
      }
    }

    const state = new Map();
    function dfs(nodeId, stack) {
      const cur = state.get(nodeId) || 0;
      if (cur === 1) {
        fail(`Circular prerequisite detected: ${[...stack, nodeId].join(" -> ")}`);
        return;
      }
      if (cur === 2) return;
      state.set(nodeId, 1);
      const node = nodeMap.get(nodeId);
      if (node) {
        for (const p of [...(node.mandatory_prerequisites || []), ...(node.recommended_prerequisites || [])]) {
          if (nodeMap.has(p)) dfs(p, [...stack, nodeId]);
        }
      }
      state.set(nodeId, 2);
    }
    for (const id of nodeMap.keys()) dfs(id, []);

    for (const bridge of graph.pillar_bridges || []) {
      if (!nodeMap.has(bridge.cs_node)) fail(`Bridge references missing cs_node '${bridge.cs_node}'`);
      if (!nodeMap.has(bridge.engineering_node)) fail(`Bridge references missing engineering_node '${bridge.engineering_node}'`);
    }

    // 1:1 Curriculum YAML + MD check
    const topicIdsSeen = new Set();
    for (const node of nodeMap.values()) {
      const yamlRel = path.join("curriculum", node.domain, `${node.id}.yaml`);
      const mdRel = path.join("curriculum", node.domain, `${node.id}.md`);
      const yamlFull = path.join(ROOT, yamlRel);
      const mdFull = path.join(ROOT, mdRel);

      if (!fs.existsSync(yamlFull)) {
        fail(`Missing curriculum metadata: ${yamlRel}`);
        continue;
      }
      if (!fs.existsSync(mdFull)) {
        fail(`Missing curriculum guide: ${mdRel}`);
      }

      const yTxt = fs.readFileSync(yamlFull, "utf8");
      if (yTxt.includes("\t")) fail(`Tabs found in ${yamlRel}`);

      const idMatch = yTxt.match(/^\s{2}id:\s+([a-z0-9-]+)\s*$/m);
      const domMatch = yTxt.match(/^\s{2}domain:\s+([a-z0-9-]+)\s*$/m);
      if (!idMatch || idMatch[1] !== node.id) {
        fail(`Topic id mismatch in ${yamlRel} (expected ${node.id}, got ${idMatch?.[1]})`);
      } else if (topicIdsSeen.has(idMatch[1])) {
        fail(`Duplicate topic id across curriculum: ${idMatch[1]}`);
      } else {
        topicIdsSeen.add(idMatch[1]);
      }

      if (!domMatch || domMatch[1] !== node.domain) {
        fail(`Domain mismatch in ${yamlRel} (expected ${node.domain}, got ${domMatch?.[1]})`);
      }

      for (const reqKey of ["learning_objectives:", "content_provenance:", "original_source:", "newly_authored:", "sources:"]) {
        if (!yTxt.includes(reqKey)) fail(`${yamlRel} missing required key '${reqKey}'`);
      }

      for (const srcMatch of yTxt.matchAll(/source_id:\s+([a-z0-9-]+)/g)) {
        if (!registryIds.has(srcMatch[1])) {
          fail(`${yamlRel} references unknown source_id '${srcMatch[1]}'`);
        }
      }

      for (const pathMatch of yTxt.matchAll(/^\s{4}-\s+((?:exercises|projects|assessments)\/[^\s#]+\.md)\s*$/gm)) {
        if (!fs.existsSync(path.join(ROOT, pathMatch[1]))) {
          fail(`${yamlRel} references missing practice file '${pathMatch[1]}'`);
        }
      }
    }

    // Also verify no orphan topic YAML files exist outside graph.json
    const allTopicYamls = collectFiles("curriculum", ".yaml");
    for (const rel of allTopicYamls) {
      const base = path.basename(rel, ".yaml");
      if (!nodeMap.has(base)) {
        fail(`Orphan curriculum YAML not registered in graph.json: ${rel}`);
      }
    }

    ok(
      `Validated ${domainIds.size} domains, ${nodeMap.size} acyclic nodes (${allTopicYamls.length} topic YAMLs + MDs), and ${(graph.pillar_bridges || []).length} pillar bridges`,
    );
  }
}

// Check syntax of JS starter files via node --check
for (const jsStarter of ["exercises/starter/tier-1/01-js-basics.js", "exercises/starter/tier-1/01-js-basics.test.js"]) {
  const full = path.join(ROOT, jsStarter);
  if (fs.existsSync(full)) {
    try {
      execFileSync(process.execPath, ["--check", full], { stdio: "pipe" });
    } catch (err) {
      fail(`JS syntax check failed for ${jsStarter}: ${err.message}`);
    }
  }
}

if (errors > 0) {
  console.error(`\nValidation FAILED with ${errors} error(s).`);
  process.exit(1);
}
console.log("\nAll repository validation checks PASSED (0 errors).");
