// Fills the page from latest.json (written by scripts/set-latest.mjs during a desktop release).
// To publish a new version you only update latest.json; this file never changes.
const $ = (id) => document.getElementById(id);

function fmtSize(bytes) {
  if (!bytes) return '';
  return bytes >= 1e6 ? `${(bytes / 1e6).toFixed(1)} MB` : `${Math.round(bytes / 1e3)} KB`;
}

function fmtDate(iso) {
  const d = new Date(`${iso}T00:00:00`);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}

function isWindows() {
  return /Windows/i.test(navigator.userAgent);
}

async function load() {
  let r;
  try {
    const res = await fetch('latest.json', { cache: 'no-cache' });
    if (!res.ok) throw new Error(res.status);
    r = await res.json();
  } catch {
    $('ctaNote').textContent = 'Informasi rilis tidak dapat dimuat. Coba muat ulang halaman.';
    return;
  }
  const url = r.url || `downloads/${r.file || 'setupinstaller.exe'}`;
  const btn = $('downloadBtn');
  btn.href = url;
  $('btnSub').textContent = [r.file || 'setupinstaller.exe', `v${r.version}`, fmtSize(r.size)].filter(Boolean).join(' · ');
  $('navVersion').textContent = `v${r.version}`;
  $('footVersion').textContent = `versi ${r.version}`;
  $('relVersion').textContent = r.version;
  $('relMeta').textContent = r.released ? `Dirilis ${fmtDate(r.released)}` : '';
  const notes = $('relNotes');
  notes.replaceChildren(...(r.notes || []).map((n) => Object.assign(document.createElement('li'), { textContent: n })));
  if (r.sha256) {
    $('sha').textContent = r.sha256;
    $('checksum').hidden = false;
  }
  if (r.phone_url) {
    const step = $('phoneStep');
    step.textContent = 'Masuk ke ';
    const a = Object.assign(document.createElement('a'), { href: r.phone_url, textContent: r.phone_url.replace(/^https?:\/\//, '').replace(/\/$/, '') });
    step.append(a, ' (atau pindai QR di Control Panel), lalu ketik kode dan PIN.');
  }
  if (!isWindows()) {
    $('ctaNote').textContent = 'Buka halaman ini di PC Windows 11 untuk mengunduh. Di iPhone, buka halaman kamera yang tertera di Control Panel.';
  }
}

load();
