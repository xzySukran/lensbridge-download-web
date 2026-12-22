# Changelog – download-web

## 1.2.2 – 2026-12-23

- Halaman boleh ditampilkan sebagai pratinjau (iframe) **hanya** di portofolio `https://porto-project.pages.dev` (CSP `frame-ancestors`); `X-Frame-Options: DENY` dihapus karena menggantikannya.

## 1.2.1 – 2026-12-23

- Tombol **GitHub** berlogo di samping tombol unduh, ikon GitHub di navigasi, dan tautan di footer; semuanya mengarah ke repo utama `xzySukran/lensbridge`.
- Pemeriksa data pribadi (`npm test`) kini mengizinkan tautan repo utama saja; tautan ke repo komponen dan alamat unduhan GitHub Release tetap ditolak.

## 1.2.0 – 2026-12-22

- Tampilan baru: hero dengan pratinjau Control Panel, kartu fitur versi 2.0, cara pakai, FAQ (SmartScreen, delay, Wi-Fi kos, cara menghapus), info rilis.
- Tidak ada lagi data pribadi di halaman: installer disajikan dari domain ini (`download/LensBridge-Setup.exe`), bukan dari akun/repo GitHub. Alamat sumber disimpan di `release.json` yang tidak ikut dipublikasikan.
- Contoh kode/PIN yang tampak asli dihapus dari ilustrasi.
- Header keamanan lebih ketat (HSTS, X-Frame-Options, COOP/CORP, Referrer-Policy no-referrer).
- `npm test` menolak deploy bila ada alamat GitHub, token, Account ID, atau email di folder `public/`.
- Ikon baru.

## 1.0.0 – 2026-12-21

- Halaman unduh `setupinstaller.exe` yang membaca `latest.json`.
- Skrip `set-latest.mjs` (versi, ukuran, SHA-256) dan validasi `npm test`.
