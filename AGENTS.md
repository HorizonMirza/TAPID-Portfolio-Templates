# Aturan Repository

Berlaku untuk semua agen AI dan kontributor. Aturan di folder tema melengkapi file ini.

## Baca sesuai tugas

| Tugas                             | Dokumen                                            |
| --------------------------------- | -------------------------------------------------- |
| Tampilan, warna, atau font        | [DESIGN_SYSTEM.md](Documentation/DESIGN_SYSTEM.md) |
| Komponen, skrip, galeri, atau tes | [ARCHITECTURE.md](Documentation/ARCHITECTURE.md)   |
| Fitur atau perilaku halaman       | [PRD.md](Documentation/PRD.md)                     |
| Commit, pemeriksaan, atau rilis   | [WORKFLOW.md](Documentation/WORKFLOW.md)           |
| Penerbitan                        | [DEPLOYMENT.md](Documentation/DEPLOYMENT.md)       |

## Yang harus dijaga

- Pertahankan urutan bagian halaman dan ciri khas setiap tema, kecuali pemilik meminta perubahan.
- Setiap folder tema harus bisa diterbitkan sendiri. Jangan mengimpor file dari luar foldernya.
- Terapkan perubahan file bersama ke keenam tema.
- Isi `id` dan `en` untuk setiap teks.
- Pakai konten contoh saja. Jangan menyimpan data klien, kata sandi, atau token.
- Jangan melewati, mematikan, atau melonggarkan tes supaya lolos.

## Git

- Commit langsung ke `main` dan jangan membuat branch baru, kecuali diminta.
- Author Horizon Mirza, dengan awalan `[CLAUDIA]` untuk Claude.
- Jangan menambahkan `Co-Authored-By` atau atribusi AI lain.
- Jalankan pemeriksaan yang sesuai di [WORKFLOW.md](Documentation/WORKFLOW.md#memeriksa) sebelum push, lalu laporkan hasilnya apa adanya.
