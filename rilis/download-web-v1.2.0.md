# LensBridge download-web – v1.2.0

| | |
|---|---|
| **Komponen** | `lensbridge-download-web` (halaman unduh installer Windows) |
| **Versi halaman** | **1.2.0** (sebelumnya 1.0.0) |
| **Tanggal** | 22 Desember 2026 |
| **Alamat** | https://lensbridge.system-project.workers.dev |
| **Worker Cloudflare** | `lensbridge` |
| **Software yang disajikan** | LensBridge **v2.0.0** (`LensBridge-Setup.exe`) |
| **Pasangan versi** | system **v2.0.0**, iphone-web **v1.5.0** |

Versi halaman ada di file `VERSION`; versi software yang diunduh tampil di tombol unduh dan di bagian **Rilis**.

---

## 1. Ringkasan

Tampilan halaman diperbarui total, dan halaman tidak lagi menampilkan data yang tidak perlu dipublikasikan: installer kini diunduh dari domain sendiri, bukan dari akun/repo GitHub.

## 2. Perbaikan keamanan & privasi

| Masalah (v1.0.0) | Perbaikan (v1.2.0) |
|---|---|
| Tombol unduh mengarah ke `github.com/<akun>/<repo>/releases/...`, sehingga nama akun dan repo terlihat. | Installer diunduh saat deploy dan disajikan dari `/download/LensBridge-Setup.exe` di domain ini. |
| `public/latest.json` memuat alamat GitHub. | Alamat sumber dipindah ke **`release.json`** (di luar `public/`, tidak dipublikasikan). `latest.json` dibuat otomatis tanpa alamat sumber. |
| Ilustrasi menampilkan contoh kode dan PIN yang tampak asli. | Diganti ilustrasi Control Panel tanpa kode/PIN. |
| Header keamanan dasar. | Ditambah HSTS, `X-Frame-Options: DENY`, `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy`, `Referrer-Policy: no-referrer`, CSP `object-src 'none'` dan `upgrade-insecure-requests`. |
| Tidak ada pemeriksaan data sensitif sebelum deploy. | `npm test` **menolak deploy** bila folder `public/` berisi alamat GitHub, token, Account ID, atau email. |
| SHA-256 tidak diverifikasi. | Saat deploy, SHA-256 installer dicocokkan dengan nilai dari rilis; bila berbeda, deploy dibatalkan. |

## 3. Tampilan baru

* Hero dengan ilustrasi Control Panel + iPhone, tombol **Unduh untuk Windows** berisi nama file, versi, dan ukuran.
* Enam kartu fitur versi 2.0: Delay rendah, Percantik, Landscape-kan, Kamera Pro, Aman end-to-end, Pasang & hapus bersih.
* Cara pakai 4 langkah (dengan alamat halaman kamera iPhone).
* **Pertanyaan umum**: SmartScreen, cara mendapat delay terendah, Wi-Fi kos/kantor, cara menghapus LensBridge, apakah perlu aplikasi di iPhone.
* Bagian Rilis: versi, tanggal, catatan rilis, persyaratan, SHA-256.
* Ikon baru (sama dengan aplikasi PC). Tampilan menyesuaikan layar HP.

## 4. Alur rilis baru

```
system: tag desktop-vX.Y.Z
   └─ workflow desktop-release → GitHub Release (setupinstaller.exe)
        └─ (secret DOWNLOAD_WEB_TOKEN) → event desktop-release ke repo ini
             └─ workflow deploy:
                  1. perbarui release.json (versi, alamat sumber, SHA-256, ukuran)
                  2. scripts/build-release.mjs: unduh installer → public/download/LensBridge-Setup.exe,
                     cek SHA-256, cek ≤ 25 MiB, tulis public/latest.json (tanpa alamat sumber)
                  3. npm test (validasi + cek data pribadi)
                  4. wrangler deploy
```

* Bila installer versi baru belum ada (rilis masih dibangun), deploy **dilewati dengan peringatan**; halaman lama tetap aktif.
* Tanpa `DOWNLOAD_WEB_TOKEN`: setelah rilis selesai, jalankan **Actions › deploy › Run workflow**.
* `public/download/` tidak masuk git (`.gitignore`).

## 5. Perubahan teknis

| File | Perubahan |
|---|---|
| `release.json` | **Baru** – sumber data rilis (privat). |
| `scripts/build-release.mjs` | **Baru** – unduh installer, verifikasi, tulis `latest.json`. |
| `scripts/set-latest.mjs` | **Dihapus** (digantikan `build-release.mjs`). |
| `scripts/check.mjs` | Validasi baru + pemindai data pribadi di `public/`. |
| `.github/workflows/deploy.yml` | Alur rilis baru (bagian 4). |
| `public/index.html`, `public/css/style.css`, `public/js/download.js` | Tampilan baru; tautan unduh hanya menerima path lokal `download/…`. |
| `public/_headers` | Header keamanan baru; nama file unduhan `LensBridge-Setup.exe`. |
| `public/latest.json` | Dibuat otomatis; versi 2.0.0. |
| `public/icons/*` | Ikon baru. |
| `.gitignore` | `public/download/` |
| `VERSION`, `package.json`, `CHANGELOG.md` | 1.2.0 |

## 6. Kompatibilitas

* `latest.json` tetap di alamat yang sama, sehingga software PC 1.0.0 yang sudah terpasang tetap mendapat pemberitahuan *Versi baru 2.0.0 tersedia* dan membuka halaman ini.
* Batas Cloudflare Workers: 25 MiB per file. Deploy gagal dengan pesan jelas bila installer lebih besar.

## 7. Perintah

```bash
npm install
npm run build   # unduh installer + tulis public/latest.json
npm test        # validasi + cek data pribadi
npm run deploy  # build + test + deploy
```

## 8. Pengujian yang dilakukan

| Uji | Hasil |
|---|---|
| `npm test` (validasi + pemindai data pribadi) | Lulus |
| `build-release.mjs` dengan rilis yang ada (v1.0.0) | Installer 16,0 MiB terunduh, SHA-256 cocok |
| `build-release.mjs` dengan rilis yang belum ada | Berhenti dengan kode 2 → workflow melewati deploy dengan peringatan |
| Tampilan halaman di Chromium (1280 px) | Tanpa error konsol |
