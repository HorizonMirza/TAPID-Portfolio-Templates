# Arsitektur

Enam situs statis yang berdiri sendiri, ditambah satu galeri. Semuanya memakai Astro, CSS biasa, dan TypeScript. Tidak ada server atau database.

## Struktur

```text
.
├── Portfolio 1..6 - <Tema>/
│   ├── AGENTS.md              Aturan AI yang ikut tersalin ke repository klien
│   ├── Documentation/         Manual book Word dan PDF
│   └── Frontend/              Proyek Astro yang bisa diterbitkan sendiri
│       ├── public/            Foto, ikon, dan font
│       └── src/
│           ├── portfolio.json Konten situs
│           ├── portfolio.ts   Skema data dan teks antarmuka
│           ├── pages/         Rute bahasa dan halaman 404
│           ├── components/    Kerangka dan bagian halaman
│           ├── scripts/       Mode warna, navigasi, bahasa, dan animasi
│           └── styles/        Satu file CSS untuk setiap bagian
├── Documentation/             Dokumen seluruh repository
├── Tests/                     Tes otomatis
└── .github/
    ├── pages/                 Sumber galeri dan skrip build
    └── workflows/             Pemeriksaan, penerbitan, dan audit keamanan
```

## Alur data

```mermaid
flowchart LR
  A[portfolio.json] --> B[portfolio.ts memeriksa skema]
  B --> C[localize memilih bahasa]
  C --> D[Komponen Astro]
  D --> E["/ dan /en/"]
  D --> F["/id/"]
```

1. `portfolio.ts` memeriksa `portfolio.json` dengan Zod. Data yang salah menggagalkan build.
2. `astro.config.ts` memastikan setiap gambar lokal ada di `public/`.
3. `localize()` memilih teks sesuai bahasa dan hanya membuat menu untuk bagian yang ada isinya.
4. `footer-channels.ts` mengenali jenis kontak dari alamatnya.
5. Bila `settings.demo` bernilai `true`, kontak contoh dari `demo-contact.ts` ikut ditampilkan.

`/en/` dipertahankan supaya tautan Inggris yang lama tetap berfungsi.

## Skrip halaman

`scripts/page.ts` menjalankan semua fitur saat halaman dibuka dan setelah bahasa berganti. Setiap fitur menerima `AbortSignal`, jadi pendengar kejadian lama dilepas sebelum yang baru dipasang.

| File                    | Tugas                                       |
| ----------------------- | ------------------------------------------- |
| `color-mode.ts`         | Mode terang dan gelap serta penyimpanannya  |
| `language-switch.ts`    | Mengganti bahasa tanpa memuat ulang halaman |
| `section-navigation.ts` | Gulir ke bagian dan penanda menu aktif      |
| `scroll-reveal.ts`      | Animasi saat bagian masuk layar             |
| `project-preview.ts`    | Memperbesar gambar proyek                   |
| `loading-media.ts`      | Status gambar yang sedang dimuat            |

## Kenapa kode bersama disalin

Setiap folder tema harus bisa disalin ke repository klien dan langsung jalan. Karena itu komponen dan skrip yang sama sengaja ada di keenam folder, bukan dijadikan satu paket.

Risikonya, satu salinan bisa tertinggal saat yang lain diperbaiki. `Tests/structure.test.mjs` mencegahnya dengan membandingkan semua file bersama. File yang boleh berbeda tercantum di awal tes itu.

## Galeri

`.github/pages/build.py` melakukan langkah berikut:

1. Menolak tema yang berisi kontak asli.
2. Memeriksa dan membangun keenam tema.
3. Menyesuaikan alamat setiap tema dengan subfoldernya di GitHub Pages.
4. Membangun halaman galeri dan halaman 404 dari `.github/pages/src/`.
5. Memeriksa semua tautan internal dan alamat di CSS.

## Tes

| File                    | Yang diperiksa                                                                          |
| ----------------------- | --------------------------------------------------------------------------------------- |
| `structure.test.mjs`    | Kesamaan file antartema, dependensi, manual, dan tautan dokumen                         |
| `interaction.spec.ts`   | Mode warna, menu, bahasa, pratinjau gambar, tab, animasi, dan tampilan tanpa JavaScript |
| `responsive.spec.ts`    | Tata letak di 14 ukuran layar dan dua bahasa                                            |
| `accessibility.spec.ts` | Aksesibilitas dengan axe pada mode terang dan gelap                                     |
| `gallery.spec.ts`       | Tautan galeri dan halaman 404                                                           |

Tes browser memakai dua varian setiap tema: konten lengkap, dan konten tanpa foto untuk meniru klien yang belum mengirim gambar. `Tests/build.mjs` menyiapkan keduanya.
