# LensBridge download-web – v1.2.2

| | |
|---|---|
| **Versi halaman** | **1.2.2** (sebelumnya 1.2.1) |
| **Tanggal** | 23 Desember 2026 |
| **Alamat** | https://lensbridge.system-project.workers.dev |
| **Software yang disajikan** | LensBridge v2.0.0 (tidak berubah) |

## Perubahan

| File | Sebelum | Sesudah |
|---|---|---|
| `public/_headers` | `frame-ancestors 'none'` + `X-Frame-Options: DENY` | `frame-ancestors https://porto-project.pages.dev` |

Halaman unduh kini bisa tampil sebagai **Preview** di kartu portofolio. Situs lain tetap tidak bisa menampilkannya di dalam frame (perlindungan clickjacking tetap ada). `X-Frame-Options` dihapus karena tidak bisa mengizinkan satu situs tertentu dan sudah digantikan oleh `frame-ancestors` di semua browser modern.

`VERSION`, `package.json`, `CHANGELOG.md`: 1.2.2. Kode halaman tidak berubah.
