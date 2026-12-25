# Kebutuhan Produk

Versi 1.0.0, Desember 2026.

## Tujuan

TAP.ID membutuhkan situs portofolio yang bisa disiapkan cepat untuk klien dari berbagai bidang, tanpa membuat desain dari nol setiap kali. Repository ini menyediakan enam template siap pakai dan satu galeri untuk memilihnya.

## Pengguna

| Pengguna               | Kebutuhan                                                              |
| ---------------------- | ---------------------------------------------------------------------- |
| Calon klien            | Melihat dan membandingkan enam tema sebelum memilih                    |
| Klien                  | Punya situs portofolio yang rapi dan mudah diperbarui                  |
| Pengunjung situs klien | Mengenal klien, melihat karyanya, lalu menghubunginya                  |
| Tim TAP.ID             | Mengisi konten, menerbitkan, dan menyerahkan situs tanpa mengubah kode |

## Enam tema

| No. | Tema             | Cocok untuk               | Demo                                                                         |
| --: | ---------------- | ------------------------- | ---------------------------------------------------------------------------- |
|   1 | Computer Science | Teknologi dan data        | [Buka](https://horizonmirza.github.io/TAPID-Portfolio-Templates/teknologi/)  |
|   2 | Insurance        | Asuransi dan risiko       | [Buka](https://horizonmirza.github.io/TAPID-Portfolio-Templates/asuransi/)   |
|   3 | Management       | Manajemen dan operasional | [Buka](https://horizonmirza.github.io/TAPID-Portfolio-Templates/management/) |
|   4 | Visual Design    | Desain komunikasi visual  | [Buka](https://horizonmirza.github.io/TAPID-Portfolio-Templates/dkv/)        |
|   5 | Finance          | Keuangan dan akuntansi    | [Buka](https://horizonmirza.github.io/TAPID-Portfolio-Templates/finance/)    |
|   6 | General          | Bidang lain               | [Buka](https://horizonmirza.github.io/TAPID-Portfolio-Templates/general/)    |

## Fitur

### Isi halaman

| Bagian     | Kebutuhan                                                                               |
| ---------- | --------------------------------------------------------------------------------------- |
| Beranda    | Nama, peran, slogan, perkenalan, foto, dan tombol Resume CV. Tetap rapi tanpa foto      |
| Tentang    | Bio dan pendidikan. Kolom pendidikan boleh kosong                                       |
| Proyek     | Judul, kategori, uraian, gambar yang bisa diperbesar, dan tautan opsional               |
| Keahlian   | Daftar keahlian dalam dua bahasa                                                        |
| Pengalaman | Jabatan, instansi, periode, dan uraian                                                  |
| Kontak     | Kartu WhatsApp, email, LinkedIn, GitHub, Instagram, Linktree, situs lain, dan Resume CV |

Proyek, keahlian, dan pengalaman yang kosong tidak ditampilkan, begitu juga menunya.

### Perilaku

- Bahasa Inggris di `/` dan bahasa Indonesia di `/id/`. Pergantian bahasa mempertahankan posisi baca.
- Mode terang dan gelap. Pilihan pengunjung diingat browser.
- Menu atas di laptop dan menu bawah di HP, dengan penanda bagian yang sedang dibaca.
- Halaman 404 dengan tautan kembali.
- Warna aksen bisa diganti lewat data.

## Syarat mutu

| Syarat         | Ukuran                                                                        | Diperiksa oleh       |
| -------------- | ----------------------------------------------------------------------------- | -------------------- |
| Responsif      | Tidak ada isi yang terpotong atau keluar layar dari 320px sampai 2560px       | Pemeriksaan manual   |
| Aksesibel      | Tidak ada pelanggaran axe pada mode terang dan gelap                          | Pemeriksaan manual   |
| Mudah disentuh | Tautan dan tombol minimal 40 × 40px                                           | Pemeriksaan manual   |
| Tetap terbaca  | Isi muncul tanpa JavaScript, dan animasi mengikuti pengaturan kurangi gerakan | Pemeriksaan manual   |
| Data benar     | Build gagal bila `portfolio.json` salah atau gambar lokal hilang              | Skema data dan build |
| Tautan benar   | Tidak ada tautan internal yang rusak di galeri                                | Skrip build          |

## Di luar cakupan

- Login, database, dan panel admin. Semua situs statis.
- Formulir kontak. Pengunjung menghubungi klien langsung lewat kanalnya.
- Blog dan toko online.
- Data klien asli di repository ini. Galeri hanya memakai konten contoh, dan skrip build menolak kontak yang bukan contoh.
