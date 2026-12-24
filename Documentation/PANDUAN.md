# Panduan Menyiapkan Situs Klien

Panduan ini mengubah jawaban Google Form yang sudah disetujui klien menjadi situs portofolio.

## 1. Isi konten

Salin folder tema yang dipilih ke repository klien. Ubah `Frontend/src/portfolio.json`, lalu atur `settings.demo` menjadi `false` supaya situs memakai kontak klien. Ganti semua contoh dengan materi yang boleh dipublikasikan.

| Bagian Google Form               | Kolom di `portfolio.json`                                                                                          |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Beranda dan foto profil          | `profile.name`, `profile.role`, `profile.location`, `profile.headline`, `profile.introduction`, `profile.portrait` |
| Tentang dan pendidikan           | `about.description` dan `about.education`                                                                          |
| Proyek, keahlian, dan pengalaman | `projects`, `skills`, dan `experience`                                                                             |
| Resume CV                        | `profile.cvUrl`                                                                                                    |
| Kontak di kaki halaman           | `contact.links` dan `contact.showResume`                                                                           |
| Warna aksen dan tampilan awal    | `settings.accent` dan `settings.defaultMode`                                                                       |

### Teks

- Isi `id` dan `en` untuk setiap teks dua bahasa.
- Pakai daftar kosong `[]` untuk proyek, keahlian, atau pengalaman yang tidak ada. Bagian dan menunya otomatis hilang.
- Email koordinasi, jawaban formulir mentah, dan kontak pribadi lain tetap disimpan di akun TAP.ID, bukan di repository.

### Gambar

- Simpan di `Frontend/public/media/` dan tulis alamatnya seperti `/media/foto.webp`. Build gagal bila file lokalnya tidak ada.
- Alamat gambar HTTPS juga bisa dipakai. Periksa sendiri di browser karena build tidak mengeceknya.
- Isi teks alternatif dalam dua bahasa.

### Kontak

Tulis kanal kontak sesuai urutan tampilnya. Contoh:

```json
{ "label": "Email", "href": "mailto:nama@example.com", "kind": "email" }
```

- `kind` boleh berisi `whatsapp`, `email`, `linkedin`, `github`, `instagram`, `linktree`, atau `website`.
- Isi `detail` bila ingin menampilkan nomor WhatsApp yang diformat atau nama akun.
- Tautan CV harus dari Google Drive atau Google Docs.
- Atur `contact.showResume` ke `false` bila Resume CV hanya boleh muncul di Beranda.

### Warna

`settings.accent.light` dan `settings.accent.dark` memakai HEX enam digit, misalnya `#6D28D9`. Warna teks di atasnya dipilih otomatis. `settings.defaultMode` berisi `light`, `dark`, atau `system`.

Aturan lengkap tiap kolom ada di `Frontend/src/portfolio.ts` di folder tema.

## 2. Periksa

Pakai Node.js 24 LTS. Jalankan dari folder `Frontend`:

```sh
npm ci
npm run check
npm run build
```

Untuk melihat hasilnya di komputer, jalankan `npm run dev`.

## 3. Terbitkan

Ikuti [penerbitan situs klien di Vercel](DEPLOYMENT.md#situs-klien-di-vercel).

## 4. Periksa sebelum serah terima

**Izin dan konten**

- [ ] Klien setuju nama, foto, kontak, dan proyeknya dipublikasikan.
- [ ] Klien punya hak atas semua gambar, dan orang lain di dalamnya sudah memberi izin.
- [ ] `settings.demo` bernilai `false` dan tidak ada konten contoh yang tersisa.
- [ ] Teks Indonesia dan Inggris terisi dan artinya sama.

**Situs yang sudah terbit**

- [ ] `/` dan `/id/` tampil rapi di HP, tablet, dan laptop, dalam mode terang dan gelap.
- [ ] Setiap kartu kontak membuka alamat yang benar. WhatsApp dan Linktree dicoba dari HP.
- [ ] Resume CV terbuka dari browser yang tidak login.
- [ ] Alamat yang tidak ada menampilkan halaman 404 dengan tautan kembali.

**Penyerahan**

- [ ] Klien punya akses ke repository situsnya dan menerima manual book temanya.
- [ ] Klien tahu cara mengubah `Frontend/src/portfolio.json`.
- [ ] Alamat situs sudah ditambahkan ke Linktree klien.
