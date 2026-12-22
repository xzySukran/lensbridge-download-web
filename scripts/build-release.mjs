#!/usr/bin/env node
// Builds the public release files from the private release.json:
//   * downloads the installer from its source (GitHub Release) into public/download/
//     so visitors download it from this site only (no GitHub account/repo in the page),
//   * verifies/records SHA-256 and size,
//   * writes public/latest.json WITHOUT the source address.
//
//   node scripts/build-release.mjs            # download + write latest.json (CI)
//   node scripts/build-release.mjs --no-fetch # only write latest.json (local preview)
import { readFileSync, writeFileSync, mkdirSync, existsSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

export const FILE = 'LensBridge-Setup.exe';
const MAX_ASSET = 25 * 1024 * 1024; // Workers static asset limit

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const rel = JSON.parse(readFileSync(join(root, 'release.json'), 'utf8'));
const dest = join(root, 'public', 'download', FILE);
const fetchIt = !process.argv.includes('--no-fetch');

if (fetchIt) {
  const res = await fetch(rel.source_url, { redirect: 'follow' });
  if (!res.ok) {
    console.error(`Installer ${rel.version} belum tersedia di sumbernya (HTTP ${res.status}).\n` +
      'Tunggu sampai workflow desktop-release selesai, lalu jalankan deploy lagi.');
    process.exit(2);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length > MAX_ASSET) {
    console.error(`Installer ${(buf.length / 1048576).toFixed(1)} MiB melebihi batas 25 MiB file statis Workers.`);
    process.exit(3);
  }
  const sha = createHash('sha256').update(buf).digest('hex');
  if (rel.sha256 && rel.sha256 !== sha) {
    console.error(`SHA-256 tidak cocok!\n  diharapkan ${rel.sha256}\n  didapat    ${sha}`);
    process.exit(4);
  }
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, buf);
  rel.sha256 = sha;
  rel.size = buf.length;
  console.log(`download/${FILE}: ${(buf.length / 1048576).toFixed(1)} MiB sha256=${sha.slice(0, 16)}…`);
} else if (existsSync(dest)) {
  rel.size = statSync(dest).size;
}

const latest = {
  version: rel.version,
  released: rel.released,
  file: FILE,
  url: `download/${FILE}`,
  sha256: rel.sha256 || '',
  size: rel.size || 0,
  min_windows_build: rel.min_windows_build,
  page: rel.page,
  phone_url: rel.phone_url,
  notes: rel.notes,
};
writeFileSync(join(root, 'public', 'latest.json'), `${JSON.stringify(latest, null, 2)}\n`);
console.log(`latest.json -> ${latest.version}`);
