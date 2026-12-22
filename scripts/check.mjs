#!/usr/bin/env node
// Sanity check before deploy: latest.json is complete and well-formed.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import assert from 'node:assert/strict';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const l = JSON.parse(readFileSync(join(root, 'public', 'latest.json'), 'utf8'));
assert.match(l.version, /^\d+\.\d+\.\d+/, 'version');
assert.match(l.released, /^\d{4}-\d{2}-\d{2}$/, 'released');
assert.ok(l.url === '' || /^https:\/\//.test(l.url), 'url must be https or empty (public/downloads/)');
assert.ok(Array.isArray(l.notes), 'notes');
if (l.sha256) assert.match(l.sha256, /^[0-9a-f]{64}$/, 'sha256');
if (/GANTI-/.test(JSON.stringify(l))) console.warn('PERINGATAN: latest.json masih berisi placeholder GANTI-…');
console.log(`latest.json OK (desktop ${l.version})`);
