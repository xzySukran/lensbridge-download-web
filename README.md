# download-web – halaman unduh setupinstaller.exe

Halaman publik tempat pengguna mengunduh `setupinstaller.exe`: satu file yang memasang software Control Panel dan driver kamera virtual sekaligus.

* **Deploy:** Worker statis `lensbridge` → `https://lensbridge.<akun>.workers.dev`
* **Data rilis:** `public/latest.json`, satu-satunya file yang berubah saat ada versi baru. Halaman membacanya saat dibuka, dan aplikasi PC membacanya untuk cek pembaruan.
* **Versi halaman:** `VERSION` (terpisah dari versi software PC di `latest.json`)

```bash
npm install
npm test        # validasi latest.json
npm run deploy
```

## Merilis versi software baru

Biasanya otomatis: tag `desktop-vX.Y.Z` di repo memicu build installer, GitHub Release, pembaruan `latest.json`, dan deploy halaman ini. Secara manual:

```bash
node scripts/set-latest.mjs --version 1.1.0 \
  --file path/ke/setupinstaller.exe \
  --url https://github.com/AKUN/lensbridge/releases/download/desktop-v1.1.0/setupinstaller.exe \
  --note "Perbaikan …" --note "Fitur baru …"
npm run deploy
```

`--file` menghitung ukuran dan SHA-256 secara otomatis. Tanpa `--url` (`"url": ""`), tombol mengarah ke `public/downloads/setupinstaller.exe`. Ini hanya bisa dipakai bila file ≤ 25 MiB (batas file statis Workers); untuk file lebih besar pakai GitHub Releases.

## Isi `latest.json`

```json
{
  "version": "1.0.0", "released": "2026-12-21", "file": "setupinstaller.exe",
  "url": "https://github.com/…/setupinstaller.exe", "sha256": "…", "size": 0,
  "min_windows_build": 22000,
  "page": "https://lensbridge.<akun>.workers.dev/",
  "phone_url": "https://lensbridge-cam.<akun>.workers.dev/",
  "notes": ["…"]
}
```
