# Sistem Desain

Setiap tema punya warna, font, bentuk, dan susunan sendiri. Struktur halaman dan cara pakainya sama di semua tema.

## Identitas tema

| Tema             | Aksen     | Latar terang                | Latar gelap                      | Font tema                    | Bentuk sudut              |
| ---------------- | --------- | --------------------------- | -------------------------------- | ---------------------------- | ------------------------- |
| Computer Science | `#2859E8` | `#F5F7FF`                   | `#0B1429`                        | Space Grotesk                | Membulat kecil            |
| Insurance        | `#32A85A` | Campuran hijau 7% dan putih | Campuran hijau 10% dan `#0E1914` | DM Sans                      | Membulat berselang-seling |
| Management       | `#FFDF24` | `#FFFDF0`                   | `#211C0D`                        | Manrope                      | Siku                      |
| Visual Design    | `#FF5148` | `#FFF2ED`                   | `#271817`                        | Bricolage Grotesque          | Siku                      |
| Finance          | `#BD48F9` | `#FAF3FF`                   | `#0E0813`                        | Newsreader untuk judul       | Kanan atas membulat       |
| General          | `#000000` | `#FFFFFF`                   | `#000000`                        | Playfair Display untuk judul | Siku                      |

Finance dan General memakai font sistem untuk teks isi. Semua font tema disimpan di `Frontend/public/fonts/` beserta lisensi OFL-nya.

## Ciri khas yang harus dijaga

| Tema             | Ciri khas                                                        |
| ---------------- | ---------------------------------------------------------------- |
| Computer Science | Beranda bernuansa teknis dan garis waktu pengalaman dengan titik |
| Insurance        | Kartu dengan sudut berselang-seling dan kontak dua kolom         |
| Management       | Pengalaman yang bisa dibuka tutup dengan batang tahun            |
| Visual Design    | Tipografi besar dan proyek dengan tab                            |
| Finance          | Judul serif dan kartu bergaris atas                              |
| General          | Hitam putih dengan gaya editorial                                |

## Token CSS

Warna ditulis di `theme.css`, ukuran di `base.css`. Pakai token, jangan menulis nilai warna baru di file bagian.

| Token                           | Fungsi                                                                         |
| ------------------------------- | ------------------------------------------------------------------------------ |
| `--bg`, `--surface`, `--subtle` | Latar halaman, kartu, dan area lembut                                          |
| `--ink`, `--muted`              | Teks utama dan teks pendukung                                                  |
| `--line`                        | Garis dan batas                                                                |
| `--button`, `--button-ink`      | Latar tombol dan teks di atasnya                                               |
| `--inverse`, `--inverse-ink`    | Area dengan warna terbalik                                                     |
| `--focus`                       | Garis fokus keyboard                                                           |
| `--page-gutter`                 | Jarak sisi halaman, 1,125rem sampai 4,5rem. Isi dibatasi 100rem di layar lebar |
| `--section-space`               | Jarak antarbagian, 3,5rem sampai 8rem                                          |
| `--section-heading-size`        | Judul bagian, 2,5rem sampai 5,25rem                                            |
| `--contact-heading-size`        | Judul kontak, 1,9rem sampai 3,25rem. Sengaja lebih kecil dari judul lain       |

`--custom-light` dan `--custom-dark` diisi otomatis dari `settings.accent` milik klien. Setiap tema harus tetap terbaca dengan warna itu.

## Ukuran layar

| Lebar                       | Perubahan utama                                 |
| --------------------------- | ----------------------------------------------- |
| Sampai 49rem (784px)        | Isi beranda dan bagian lain disusun ke bawah    |
| 49rem sampai 64rem (1024px) | Susunan mulai berdampingan, menu tetap di bawah |
| Di atas 64rem               | Menu pindah ke atas dan susunan laptop dipakai  |

Perangkat sentuh tetap memakai menu bawah sampai 86rem (1376px).

Titik tambahan seperti 34rem, 40rem, 45rem, dan 55rem dipakai bila isi suatu bagian membutuhkannya. Bagian kontak menjadi tiga kolom mulai 55rem, kecuali Insurance yang tetap dua kolom.

## Aturan

- Kontras teks minimal 4,5:1, atau 3:1 untuk teks besar.
- Ukuran teks paling kecil 12px dan area sentuh minimal 40 × 40px.
- Hormati pengaturan kurangi gerakan untuk setiap animasi baru.
- Periksa perubahan pada mode terang, mode gelap, `/`, dan `/id/`.
