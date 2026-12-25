# Aturan Repository

Berlaku untuk semua agen AI dan kontributor TAP.ID Portfolio Templates.

## Baca sesuai tugas

| Tugas                        | Dokumen                                            |
| ---------------------------- | -------------------------------------------------- |
| Tampilan, warna, atau font   | [DESIGN_SYSTEM.md](Documentation/DESIGN_SYSTEM.md) |
| Komponen, skrip, atau galeri | [ARCHITECTURE.md](Documentation/ARCHITECTURE.md)   |
| Fitur atau perilaku halaman  | [PRD.md](Documentation/PRD.md)                     |
| Menyiapkan situs klien       | [PANDUAN.md](Documentation/PANDUAN.md)             |
| Penerbitan                   | [DEPLOYMENT.md](Documentation/DEPLOYMENT.md)       |

## Yang harus dijaga

- Pertahankan urutan bagian halaman dan ciri khas setiap tema, kecuali pemilik meminta perubahan.
- Setiap folder tema harus bisa diterbitkan sendiri. Jangan mengimpor file dari luar foldernya.
- Terapkan perubahan file bersama ke keenam tema.
- Isi `id` dan `en` untuk setiap teks.
- Pakai konten contoh saja. Jangan menyimpan data klien, kata sandi, atau token.
- Jangan melewati, mematikan, atau melonggarkan pemeriksaan supaya lolos.

## Memeriksa

Pakai Node.js 24 LTS dan Python 3. Jalankan dari folder utama sebelum push:

```sh
npm ci --prefix .github/code-style
npm run format --prefix .github/code-style
npm run lint --prefix .github/code-style
python3 .github/pages/build.py _site
```

Folder `_site` harus kosong sebelum build. Untuk perubahan dokumen saja, `format` sudah cukup.

Setelah mengubah tampilan atau skrip, periksa di browser: HP, tablet, dan laptop, mode terang dan gelap, `/` dan `/id/`, menu, serta pratinjau gambar. Perbarui juga gambar di manual Word dan ekspor ulang PDF-nya.

## Git

- Commit langsung ke `main` dan jangan membuat branch baru, kecuali diminta.
- Author Horizon Mirza, dengan awalan `[CLAUDIA]` untuk Claude. Contoh: `[CLAUDIA] fix(kontak): betulkan jarak kartu`.
- Jangan menambahkan `Co-Authored-By` atau atribusi AI lain.
- Commit tanpa tanda tangan dengan `git commit --no-gpg-sign`, supaya GitHub tidak menampilkan label Unverified.
- Laporkan hasil pemeriksaan apa adanya, lalu pastikan workflow di GitHub berhasil.
- Bila audit keamanan mingguan gagal, perbarui paket di keenam tema dengan versi yang sama.
