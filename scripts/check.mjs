#!/usr/bin/env node
// Sanity check before deploy: latest.json is complete, and nothing private is published.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import assert from 'node:assert/strict';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pub = join(root, 'public');
const l = JSON.parse(readFileSync(join(pub, 'latest.json'), 'utf8'));
assert.match(l.version, /^\d+\.\d+\.\d+/, 'version');
assert.match(l.released, /^\d{4}-\d{2}-\d{2}$/, 'released');
assert.match(l.url, /^download\/[\w.-]+\.exe$/, 'url must point to this site (download/…)');
assert.ok(Array.isArray(l.notes), 'notes');
if (l.sha256) assert.match(l.sha256, /^[0-9a-f]{64}$/, 'sha256');

// Published files must not reveal where the build comes from or any account data.
// Only the public project page https://github.com/xzySukran/lensbridge may be linked;
// component repos and release/download sources may not.
const PRIVATE = [/github\.com\/(?!xzySukran\/lensbridge["'\s<)])/i, /\/releases\/download\//i, /githubusercontent/i, /\bsource_url\b/, /api[_-]?token/i, /account[_-]?id/i, /@gmail\./i, /GANTI-/];
function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) { walk(p); continue; }
    if (!/\.(html|js|json|css|txt|webmanifest|svg)$|^_headers$/.test(f)) continue;
    const text = readFileSync(p, 'utf8');
    for (const re of PRIVATE) assert.ok(!re.test(text), `${p.slice(root.length + 1)} berisi data yang tidak boleh publik: ${re}`);
  }
}
walk(pub);
console.log(`latest.json OK (desktop ${l.version}); tidak ada data pribadi di public/`);
