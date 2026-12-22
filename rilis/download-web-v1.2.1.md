# LensBridge download-web – v1.2.1

| | |
|---|---|
| **Komponen** | `lensbridge-download-web` (halaman unduh installer Windows) |
| **Versi halaman** | **1.2.1** (sebelumnya 1.2.0) |
| **Tanggal** | 23 Desember 2026 |
| **Alamat** | https://lensbridge.system-project.workers.dev |
| **Software yang disajikan** | LensBridge **v2.0.0** (`LensBridge-Setup.exe`) |
| **Pasangan versi** | system **v2.0.0**, iphone-web **v1.5.0** |

---

## Yang ditambahkan

| Tempat | Perubahan |
|---|---|
| Hero | Tombol **GitHub** (logo GitHub, teks *Kode sumber*) di samping tombol **Unduh untuk Windows**, dengan gaya gelap yang serasi. |
| Navigasi | Ikon GitHub bulat di sebelah tombol *Unduh*. |
| Footer | Tautan *GitHub*. |

Semua tautan mengarah ke repo utama **https://github.com/xzySukran/lensbridge** dan dibuka di tab baru (`rel="noopener noreferrer"`).

## Yang diubah

| File | Perubahan |
|---|---|
| `public/index.html` | Tombol dan ikon GitHub. |
| `public/css/style.css` | Gaya `.btn-gh`, `.nav-gh`, tautan footer; tombol *Unduh* di navigasi tidak terpotong di HP. |
| `scripts/check.mjs` | Pemeriksa data pribadi hanya mengizinkan tautan `github.com/xzySukran/lensbridge`. Tautan ke repo komponen (misalnya `lensbridge-system`) dan alamat `releases/download/` tetap ditolak, sehingga sumber installer tetap tidak tampil di halaman. |
| `VERSION`, `package.json`, `CHANGELOG.md` | 1.2.1 |

Alur rilis dan cara installer disajikan tidak berubah dari [v1.2.0](download-web-v1.2.0.md).

## Pengujian

| Uji | Hasil |
|---|---|
| `npm test` | Lulus |
| Pemeriksa menolak tautan `github.com/xzySukran/lensbridge-system/releases` | Ditolak (sesuai harapan) |
| Tampilan desktop 1280 px dan HP 390 px (Chromium) | Tanpa error konsol; tombol rapi di kedua ukuran |
