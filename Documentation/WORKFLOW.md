# Alur Kerja

## Persiapan

Pakai Node.js 24 LTS dan Python 3. Dari folder utama:

```sh
npm ci
python3 .github/pages/build.py _site
```

Perintah terakhir memasang dependensi keenam tema dan membangun galeri di `_site`. Di Windows, ganti `python3` dengan `python`. Folder `_site` harus kosong sebelum perintah dijalankan lagi.

Untuk melihat satu tema, buka folder `Frontend` miliknya lalu jalankan `npm run dev`.

## Mengubah

1. Baca [AGENTS.md](../AGENTS.md) dan dokumen yang terkait.
2. Ubah file yang perlu saja.
3. Bila mengubah file bersama, salin ke keenam tema.
4. Bila mengubah tampilan, perbarui gambar di manual Word lalu ekspor ulang PDF-nya.
5. Catat perubahan di [CHANGELOG.md](../CHANGELOG.md) bila terlihat oleh pengguna.

## Memeriksa

| Yang diubah               | Perintah minimum                                         |
| ------------------------- | -------------------------------------------------------- |
| Dokumen                   | `npm run format:check`                                   |
| `portfolio.json`          | `npm run check` dan `npm run build` di `Frontend`        |
| CSS, komponen, atau skrip | `npm run format:check`, `npm run lint`, dan build galeri |
| Galeri atau skrip build   | `npm run format:check`, `npm run lint`, dan build galeri |

`npm run format` merapikan format otomatis. Build galeri adalah perintah `build.py` di bagian Persiapan.

Setelah mengubah tampilan atau skrip, periksa sendiri di browser: ukuran HP, tablet, dan laptop, mode terang dan gelap, `/` dan `/id/`, menu, serta pratinjau gambar.

## Commit

- Commit langsung ke `main` dan jangan membuat branch baru, kecuali diminta.
- Author selalu Horizon Mirza.
- Awali pesan dengan nama agen, lalu jenis dan lingkupnya: `[CLAUDIA] fix(kontak): betulkan jarak kartu`.
- Jenis yang dipakai: `feat`, `fix`, `style`, `refactor`, `docs`, `ci`, dan `chore`.
- Jangan menambahkan `Co-Authored-By` atau atribusi AI lain.

Setelah push, pastikan workflow di GitHub berhasil dan periksa situsnya.

## Dependensi

Workflow [Security audit](../.github/workflows/security.yml) memeriksa celah keamanan setiap minggu. Bila gagal:

1. Perbarui paket di keenam tema dengan versi yang sama.
2. Jalankan build galeri dan periksa hasilnya di browser.
3. Commit dengan jenis `fix(deps)`.

Dependabot sengaja tidak membuat pull request, karena commit-nya akan menambah nama lain di daftar Contributors.

## Rilis

Pakai [Semantic Versioning](https://semver.org/lang/id/).

| Perubahan                                            | Contoh                 | Versi          |
| ---------------------------------------------------- | ---------------------- | -------------- |
| Format `portfolio.json` lama tidak bisa dipakai lagi | Kolom diganti nama     | Mayor, `2.0.0` |
| Fitur atau tema baru                                 | Tema ketujuh           | Minor, `1.1.0` |
| Perbaikan                                            | Jarak kartu dibetulkan | Patch, `1.0.1` |

1. Pindahkan isi **Belum dirilis** di `CHANGELOG.md` ke versi baru.
2. Samakan `version` di `package.json` utama.
3. Setelah workflow di `main` berhasil, buat tag `vX.Y.Z` dan rilis di GitHub.
