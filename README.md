# download-web – halaman unduh LensBridge untuk Windows

Halaman publik tempat pengguna mengunduh `LensBridge-Setup.exe`: satu installer yang memasang software Control Panel dan driver kamera virtual sekaligus.

* **Deploy:** Worker statis `lensbridge` → `https://lensbridge.<akun>.workers.dev`
* **Data rilis (privat):** `release.json` – versi, catatan rilis, dan alamat sumber installer (GitHub Release). File ini **tidak** dipublikasikan.
* **Data rilis (publik):** `public/latest.json` dibuat otomatis dari `release.json` tanpa alamat sumber. Halaman membacanya saat dibuka, dan aplikasi PC membacanya untuk cek pembaruan.
* **Installer** diunduh dari sumbernya saat deploy ke `public/download/LensBridge-Setup.exe` (tidak masuk git) dan disajikan dari domain ini, jadi pengunjung tidak melihat akun/repo GitHub. Batas: 25 MiB per file (Workers static assets).
* **Versi halaman:** `VERSION` (terpisah dari versi software PC).

```bash
npm install
npm run build   # unduh installer + tulis public/latest.json
npm test        # validasi + tolak bila ada data pribadi di public/
npm run deploy
```

## Merilis versi software baru

Otomatis: tag `desktop-vX.Y.Z` di repo system membangun installer, membuat GitHub Release, lalu (bila secret `DOWNLOAD_WEB_TOKEN` diset di repo system) memperbarui `release.json` di sini dan men-deploy halaman.

Manual: ubah `version`, `released`, `source_url`, dan `notes` di `release.json`, kosongkan `sha256`, lalu push. Workflow mengunduh installer, menghitung SHA-256 dan ukuran, lalu deploy.


## Lisensi

[MIT](./LICENSE) © 2026 Muhammad Sukran.
