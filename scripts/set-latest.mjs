#!/usr/bin/env node
// Updates public/latest.json for a new desktop release. Used by the release workflow,
// or by hand:
//   node scripts/set-latest.mjs --version 1.1.0 --file ../system/target/release/setupinstaller.exe \
//        --url https://github.com/OWNER/lensbridge/releases/download/desktop-v1.1.0/setupinstaller.exe \
//        --note "Perbaikan ..." --note "Fitur ..."
// Without --url the file is expected in public/downloads/ (max 25 MiB on Workers static assets).
import { readFileSync, writeFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const latestPath = join(root, 'public', 'latest.json');

const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(`--${name}`); return i >= 0 ? args[i + 1] : undefined; };
const notes = args.flatMap((a, i) => (a === '--note' ? [args[i + 1]] : []));

const version = opt('version');
if (!version || !/^\d+\.\d+\.\d+/.test(version)) {
  console.error('missing or invalid --version (x.y.z)');
  process.exit(1);
}
const latest = JSON.parse(readFileSync(latestPath, 'utf8'));
latest.version = version;
latest.released = opt('date') ?? new Date().toISOString().slice(0, 10);
if (opt('url') !== undefined) latest.url = opt('url');
const file = opt('file');
if (file) {
  const bytes = readFileSync(file);
  latest.size = statSync(file).size;
  latest.sha256 = createHash('sha256').update(bytes).digest('hex');
}
if (notes.length) latest.notes = notes;
for (const k of ['page', 'phone_url']) if (opt(k)) latest[k] = opt(k);

writeFileSync(latestPath, `${JSON.stringify(latest, null, 2)}\n`);
console.log(`latest.json -> ${version}${latest.sha256 ? ` sha256=${latest.sha256.slice(0, 12)}…` : ''}`);
