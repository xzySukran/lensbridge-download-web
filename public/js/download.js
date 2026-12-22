// Fills the page from latest.json (written by scripts/build-release.mjs at deploy time).
// The installer is served from this site (download/…); no third-party address is used.
const $ = (id) => document.getElementById(id);

function fmtSize(bytes) {
  if (!bytes) return '';
  return bytes >= 1e6 ? `${(bytes / 1e6).toFixed(1)} MB` : `${Math.round(bytes / 1e3)} KB`;
}

function fmtDate(iso) {
  const d = new Date(`${iso}T00:00:00`);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}

const isWindows = () => /Windows/i.test(navigator.userAgent);
// only same-site relative paths are accepted for the download link
const safePath = (u) => (typeof u === 'string' && /^download\/[\w.-]+\.exe$/.test(u) ? u : null);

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
  const file = r.file || 'LensBridge-Setup.exe';
  const btn = $('downloadBtn');
  const href = safePath(r.url);
  if (href) {
    btn.href = href;
    btn.setAttribute('download', file);
  }
  $('btnSub').textContent = [file, `v${r.version}`, fmtSize(r.size)].filter(Boolean).join(' · ');
  $('navVersion').textContent = `v${r.version}`;
  $('footVersion').textContent = `versi ${r.version}`;
  $('relVersion').textContent = r.version;
  $('relMeta').textContent = r.released ? `Dirilis ${fmtDate(r.released)}` : '';
  $('relNotes').replaceChildren(...(r.notes || []).map((n) => Object.assign(document.createElement('li'), { textContent: n })));
  if (/^[0-9a-f]{64}$/.test(r.sha256 || '')) {
    $('sha').textContent = r.sha256;
    $('checksum').hidden = false;
  }
  if (typeof r.phone_url === 'string' && /^https:\/\/[\w.-]+\/?$/.test(r.phone_url)) {
    const step = $('phoneStep');
    const a = Object.assign(document.createElement('a'), {
      href: r.phone_url, rel: 'noreferrer', textContent: r.phone_url.replace(/^https:\/\//, '').replace(/\/$/, ''),
    });
    step.replaceChildren('Masuk ke ', a, ' (atau pindai QR di Control Panel), lalu ketik kode dan PIN.');
  }
  if (!isWindows()) {
    $('ctaNote').textContent = 'Buka halaman ini di PC Windows 11 untuk mengunduh. Di iPhone, buka halaman kamera yang tertera di Control Panel.';
  }
}

load();
