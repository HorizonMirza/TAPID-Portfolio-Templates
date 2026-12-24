# Penerbitan

## Galeri di GitHub Pages

Setiap push ke `main` menjalankan [Publish portfolio demos](../.github/workflows/portfolio-pages.yml). Situs hanya diterbitkan bila semua langkah berhasil.

| Langkah   | Isi                                                                                                                          |
| --------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `quality` | Format dan lint                                                                                                              |
| `build`   | Memeriksa data, membangun situs, dan memeriksa tautan                                                                        |
| `deploy`  | Menerbitkan ke [horizonmirza.github.io/TAPID-Portfolio-Templates](https://horizonmirza.github.io/TAPID-Portfolio-Templates/) |

Bila hasil lama masih terlihat, tekan **Ctrl + F5**.

### Kembali ke versi lama

Batalkan commit yang bermasalah, lalu push. Situs diterbitkan ulang otomatis.

```sh
git revert <commit>
git push origin main
```

## Situs klien di Vercel

1. Impor repository klien di Vercel.
2. Isi pengaturannya:

   | Pengaturan       | Nilai                                                                        |
   | ---------------- | ---------------------------------------------------------------------------- |
   | Framework Preset | Astro                                                                        |
   | Root Directory   | `Frontend`, atau `Portfolio N - <Tema>/Frontend` bila memakai repository ini |
   | Build Command    | `npm run build`                                                              |
   | Output Directory | `dist`                                                                       |
   | Node.js Version  | 24.x                                                                         |

3. Isi variabel `TAPID_SITE_URL` dengan alamat HTTPS resmi klien. Alamat ini dipakai untuk canonical, tautan bahasa, dan pratinjau tautan. Bila kosong, build memakai domain produksi dari Vercel.
4. Terbitkan, lalu selesaikan [daftar periksa serah terima](PANDUAN.md#4-periksa-sebelum-serah-terima).

Untuk domain sendiri, tambahkan domain di pengaturan Vercel, ikuti petunjuk DNS-nya, ubah `TAPID_SITE_URL`, lalu terbitkan ulang.

Bila versi baru bermasalah, pilih penerbitan sebelumnya yang masih baik di Vercel dan jadikan versi produksi lagi. Setelah itu perbaiki commit penyebabnya.

Rujukan: [Astro di Vercel](https://docs.astro.build/en/guides/deploy/vercel/).

## Masalah umum

| Gejala                                           | Penyebab dan cara mengatasinya                                                     |
| ------------------------------------------------ | ---------------------------------------------------------------------------------- |
| `Missing or invalid public image`                | File gambar tidak ada di `Frontend/public/`. Periksa nama dan huruf besar kecilnya |
| Pesan Zod saat build                             | Ada kolom `portfolio.json` yang salah. Nama kolomnya tertulis di pesan             |
| `TAPID_SITE_URL must be a public HTTPS base URL` | Isi dengan alamat lengkap yang diawali `https://`                                  |
| `must use demo-only contact data`                | Ada kontak asli di galeri publik. Kembalikan ke konten contoh                      |
| Kontak contoh muncul di situs klien              | `settings.demo` masih `true`                                                       |
