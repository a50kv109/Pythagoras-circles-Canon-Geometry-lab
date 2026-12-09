/**
 * @license
 * SPDX-License-Identifier: MIT
 */

/**
 * Automated Read-Only F/R Registry & DAG Integrity Suite
 *
 * Verifies the structural invariants of `docs/canonical/relation-passports/`:
 *   1. Presence of README, RELATION_INVENTORY, FR_COMBINED_DEPENDENCY_GRAPH, and all 15 R-passports (R01-R14 with R03a/R03b)
 *   2. Decoupled epistemic fields (`mathematical_status` & `verification_status`), zero conflated `PROVEN_AND_VERIFIED`
 *   3. Exact 6 R-RELATION subtypes for R01-R13 and isolated `FRAME_MAPPING` (`MAPS_FRAME`) for R14
 *   4. R03 family split (`R03a` upstream of `F06`, `R03b` downstream of `F06` & `F07..F09`)
 *   5. Cycle-free combined `F ∪ R` DAG verified by Kahn's topological sort
 *   6. All referenced `src/...` implementation/test paths and `F01`–`F19` anchors exist on disk
 *   7. Preservation of historical registries (`F01`–`F19`, `PCL-A01`–`PCL-G30`, `F-001`–`F-007`)
 */

import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '../..');

const REL_DIR = path.join(ROOT, 'docs/canonical/relation-passports');
const PASSPORTS_DIR = path.join(REL_DIR, 'passports');
const FORMULA_PASSPORTS_DIR = path.join(ROOT, 'docs/canonical/formula-passports/passports');

const VALID_SUBTYPES = new Set([
  'CONSTANT_COEFFICIENT',
  'PARAMETRIC_COEFFICIENT',
  'FUNCTIONAL_RELATION',
  'JOINT_INVARIANT',
  'SCALING_OPERATOR',
  'SENSITIVITY_RELATION',
]);

const VALID_MATH_STATUSES = new Set([
  'PROVEN',
  'ANALYTICALLY_VERIFIED',
  'EXPERIMENTAL',
  'HYPOTHESIS',
  'UNVERIFIED',
  'REFUTED',
]);

const VALID_VERIF_STATUSES = new Set([
  'NUMERICALLY_VERIFIED',
  'EXPERIMENTAL',
  'UNVERIFIED',
]);

const EXPECTED_PASSPORTS = [
  'R01_CENTRAL_SQRT_IDENTITY.md',
  'R02_CIRCLE_AREA_PYTHAGOREAN_AND_INCIRCLE_CONTRAST.md',
  'R03a_GENERAL_INCIRCLE_PARTITION_S_EQ_PR.md',
  'R03b_SUBTRIANGLE_PARTITION_CONSISTENCY.md',
  'R04_EXTERIOR_SQUARES_PYTHAGOREAN_COUPLING.md',
  'R05_THALES_KC_METRIC_AND_CENTER_SHIFT.md',
  'R06_SHAPE_RATIO_AND_ANGULAR_REDUCTION.md',
  'R07_SPECTRAL_RATIO_CURVES.md',
  'R08_RECIPROCAL_LEG_SWAP_DUALITY.md',
  'R09_INCIRCLE_RATIO_GLOBAL_EXTREMUM.md',
  'R10_HOMOTHETY_SCALING_OPERATOR.md',
  'R11_SIX_CIRCLE_TANGENCY_AND_LIMIT_RELATIONS.md',
  'R12_INCIRCLE_ARC_SIDE_AREA_LAWS.md',
  'R13_ASYMPTOTIC_SENSITIVITY_AND_CONDITIONING.md',
  'R14_CROSS_FRAME_AND_ENGINE_MAPPING.md',
];

function extractYamlBlock(markdown: string, fileName: string): string {
  const match = markdown.match(/```yaml\n([\s\S]*?)```/);
  assert.ok(match, `${fileName}: missing \`\`\`yaml metadata block`);
  return match[1];
}

function getScalarField(yaml: string, key: string): string | undefined {
  const re = new RegExp(`^\\s*${key}:\\s*"?([^"\\n]+)"?\\s*$`, 'm');
  const m = yaml.match(re);
  return m ? m[1].trim() : undefined;
}

function getInlineListField(yaml: string, key: string): string[] {
  const re = new RegExp(`^\\s*${key}:\\s*\\[(.*?)\\]\\s*$`, 'm');
  const m = yaml.match(re);
  if (!m) return [];
  return m[1]
    .split(',')
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

function getBulletPaths(yaml: string, sectionKey: string): string[] {
  const sectionRe = new RegExp(`^\\s*${sectionKey}:\\s*\\n((?:\\s+-\\s+.*\\n)*)`, 'm');
  const m = yaml.match(sectionRe);
  if (!m) return [];
  const lines = m[1].split('\n').filter((l) => l.trim().startsWith('- '));
  return lines.map((line) => {
    const raw = line.replace(/^\s*-\s*"?/, '').replace(/"?\s*$/, '').trim();
    // Strip optional parenthetical notes after the file path, e.g. "src/foo.ts (validator)"
    return raw.split(/\s+/)[0];
  });
}

console.log('Running Automated F/R Registry & DAG Integrity Check...\n');

// 1. Core registry files exist
for (const docFile of ['README.md', 'RELATION_INVENTORY.md', 'FR_COMBINED_DEPENDENCY_GRAPH.md']) {
  assert.ok(existsSync(path.join(REL_DIR, docFile)), `Missing registry doc: ${docFile}`);
}

const actualPassports = readdirSync(PASSPORTS_DIR).filter((f) => f.endsWith('.md')).sort();
assert.deepEqual(
  actualPassports,
  [...EXPECTED_PASSPORTS].sort(),
  'Passports directory must contain exact 15 R-passport files (R01-R14 with R03a/R03b)'
);
console.log('✓ All 15 R-passport files and 3 registry documents exist.');

// 2. Historical registries preservation check (Zero-Breakage Naming)
const fFiles = readdirSync(FORMULA_PASSPORTS_DIR).filter((f) => /^F\d{2}_.*\.md$/.test(f)).sort();
assert.equal(fFiles.length, 19, `Expected 19 F01-F19 formula passports, found ${fFiles.length}`);
const validFIds = new Set(fFiles.map((f) => f.slice(0, 3))); // F01..F19

const umfpText = readFileSync(path.join(ROOT, 'docs/FORMULA_PASSPORTS.md'), 'utf8');
assert.ok(umfpText.includes('PCL-A01') && umfpText.includes('PCL-G30'), 'PCL-A01..PCL-G30 missing');

const semFiles = readdirSync(path.join(ROOT, 'docs/semantic-formula-passports')).filter((f) => /^F-00[1-7]-/.test(f));
assert.equal(semFiles.length, 7, 'Expected 7 F-001..F-007 semantic passports');
console.log('✓ Legacy registries F01–F19 (19), PCL-A01–PCL-G30, and F-001–F-007 preserved intact.');

// 3. Validate each R-passport metadata block, epistemic rules, and file references
const parsedNodes = new Map<
  string,
  {
    fAnchors: string[];
    upstreamR: string[];
  }
>();

for (const fileName of EXPECTED_PASSPORTS) {
  const fullPath = path.join(PASSPORTS_DIR, fileName);
  const content = readFileSync(fullPath, 'utf8');
  const yaml = extractYamlBlock(content, fileName);

  for (const block of [
    'A_identity_and_status:',
    'B_mathematical_core:',
    'C_connected_entities:',
    'D_structural_coupling:',
    'E_parameter_space_behavior:',
    'F_verification_contract:',
    'G_traceability:',
  ]) {
    assert.ok(yaml.includes(block), `${fileName}: missing schema block ${block}`);
  }

  const relationId = getScalarField(yaml, 'relation_id');
  assert.ok(relationId, `${fileName}: missing relation_id`);
  assert.ok(!parsedNodes.has(relationId), `Duplicate relation_id: ${relationId}`);

  // Epistemic checks: decoupled statuses, no PROVEN_AND_VERIFIED in status fields
  const mathStatus = getScalarField(yaml, 'mathematical_status');
  const verifStatus = getScalarField(yaml, 'verification_status');
  assert.ok(
    mathStatus && VALID_MATH_STATUSES.has(mathStatus),
    `${fileName}: invalid mathematical_status=${mathStatus}`
  );
  assert.ok(
    verifStatus && VALID_VERIF_STATUSES.has(verifStatus),
    `${fileName}: invalid verification_status=${verifStatus}`
  );
  assert.equal(getScalarField(yaml, 'epistemic_status'), undefined, `${fileName}: legacy epistemic_status prohibited`);
  assert.ok(!yaml.includes('PROVEN_AND_VERIFIED'), `${fileName}: PROVEN_AND_VERIFIED prohibited in YAML`);

  // Classification check: R14 isolated as FRAME_MAPPING; R01-R13 strictly in 6 R-RELATION subtypes
  if (relationId === 'R14') {
    assert.equal(getScalarField(yaml, 'passport_kind'), 'FRAME_MAPPING', 'R14 must be FRAME_MAPPING');
    assert.equal(getScalarField(yaml, 'edge_type'), 'MAPS_FRAME', 'R14 edge_type must be MAPS_FRAME');
    assert.equal(getScalarField(yaml, 'relation_subtype'), undefined, 'R14 must not have R-RELATION relation_subtype');
  } else {
    const subtype = getScalarField(yaml, 'relation_subtype');
    assert.ok(
      subtype && VALID_SUBTYPES.has(subtype),
      `${fileName}: invalid relation_subtype=${subtype}`
    );
  }

  // R03 family checks
  if (relationId === 'R03a' || relationId === 'R03b') {
    assert.equal(getScalarField(yaml, 'relation_family'), 'R03', `${relationId} must belong to family R03`);
  }

  // Anchors & path verification
  const fAnchors = getInlineListField(yaml, 'f_anchors');
  const upstreamR = getInlineListField(yaml, 'upstream_r_dependencies');
  for (const fId of fAnchors) {
    assert.ok(validFIds.has(fId), `${fileName}: unknown f_anchor ${fId}`);
  }

  const implPaths = getBulletPaths(yaml, 'source_implementations');
  const validatorPaths = getBulletPaths(yaml, 'runtime_validators');
  const testPaths = getBulletPaths(yaml, 'test_evidence');
  assert.ok(implPaths.length > 0, `${fileName}: must list >=1 source_implementations path`);
  assert.ok(testPaths.length > 0, `${fileName}: must list >=1 test_evidence path`);

  for (const relPath of [...implPaths, ...validatorPaths, ...testPaths]) {
    assert.ok(existsSync(path.join(ROOT, relPath)), `${fileName}: referenced file does not exist: ${relPath}`);
  }

  parsedNodes.set(relationId, { fAnchors, upstreamR });
}

// Verify R03a/R03b acyclic bridge and R13 corrected t^2 asymptotics
const r03a = parsedNodes.get('R03a')!;
const r03b = parsedNodes.get('R03b')!;
assert.ok(!r03a.fAnchors.includes('F06'), 'R03a must NOT depend on F06');
assert.equal(r03a.upstreamR.length, 0, 'R03a must have no upstream R dependencies');
assert.ok(r03b.upstreamR.includes('R03a'), 'R03b must depend on R03a');
assert.ok(r03b.fAnchors.includes('F06'), 'R03b must anchor F06');

const r13Content = readFileSync(path.join(PASSPORTS_DIR, 'R13_ASYMPTOTIC_SENSITIVITY_AND_CONDITIONING.md'), 'utf8');
assert.ok(r13Content.includes('t^2 - t^3 + O(t^4)'), 'R13 must specify exact t^2 - t^3 + O(t^4) asymptotics');
console.log('✓ All 15 R-passport schemas, epistemic statuses, file paths, R03a/R03b bridge, and R14 FRAME_MAPPING verified.');

// 4. Combined F ∪ R DAG Topological Sort (Kahn's Algorithm)
// Build combined adjacency list: edge u -> v means u must precede v
const allNodes = new Set<string>([
  'F-BASE(r_perp)',
  ...validFIds,
  ...parsedNodes.keys(),
]);
const adj = new Map<string, Set<string>>();
const inDegree = new Map<string, number>();

for (const n of allNodes) {
  adj.set(n, new Set());
  inDegree.set(n, 0);
}

function addEdge(from: string, to: string): void {
  assert.ok(allNodes.has(from) && allNodes.has(to), `Unknown DAG edge ${from} -> ${to}`);
  if (!adj.get(from)!.has(to)) {
    adj.get(from)!.add(to);
    inDegree.set(to, (inDegree.get(to) ?? 0) + 1);
  }
}

// Logical F-layer dependencies (with F06 anchored on R03a instead of F10 to keep DAG cycle-free!)
const logicalFDeps: Record<string, string[]> = {
  F01: [],
  F02: [],
  F03: ['F01'],
  F04: ['F03'],
  F05: ['F06'],
  F06: ['F01', 'F02', 'R03a'], // Key cycle-breaking dependency via R03a
  F07: ['F06'],
  F08: ['F06'],
  F09: ['F01', 'F06'],
  F10: ['F02', 'F04', 'F06', 'F07', 'F08', 'F09'],
  F11: [],
  F12: [],
  F13: ['F01'],
  F14: [],
  F15: [],
  F16: ['F01'],
  F17: ['F01'],
  F18: [],
  F19: [],
};

for (const [node, deps] of Object.entries(logicalFDeps)) {
  for (const dep of deps) {
    addEdge(dep, node);
  }
}
addEdge('F-BASE(r_perp)', 'R03a');

// Add all edges declared in R01-R14 YAML metadata
for (const [rId, info] of parsedNodes.entries()) {
  for (const fDep of info.fAnchors) {
    addEdge(fDep, rId);
  }
  for (const rDep of info.upstreamR) {
    assert.ok(parsedNodes.has(rDep), `${rId}: unknown upstream R dependency ${rDep}`);
    addEdge(rDep, rId);
  }
}

// Kahn's topological sort
const queue: string[] = [];
for (const [node, deg] of inDegree.entries()) {
  if (deg === 0) queue.push(node);
}
const topoOrder: string[] = [];
while (queue.length > 0) {
  const curr = queue.shift()!;
  topoOrder.push(curr);
  for (const nxt of adj.get(curr)!) {
    const newDeg = (inDegree.get(nxt) ?? 0) - 1;
    inDegree.set(nxt, newDeg);
    if (newDeg === 0) queue.push(nxt);
  }
}

assert.equal(
  topoOrder.length,
  allNodes.size,
  `Cycle detected in combined F ∪ R DAG! Sorted ${topoOrder.length}/${allNodes.size}`
);
assert.ok(topoOrder.indexOf('R03a') < topoOrder.indexOf('F06'), 'Topological order must satisfy R03a < F06');
assert.ok(topoOrder.indexOf('F06') < topoOrder.indexOf('R03b'), 'Topological order must satisfy F06 < R03b');

console.log(`✓ Cycle-free DAG confirmed via Kahn topological sort (${topoOrder.length}/${allNodes.size} nodes ordered cleanly).`);
console.log('\nALL F/R REGISTRY & DAG INTEGRITY CHECKS PASSED!');
