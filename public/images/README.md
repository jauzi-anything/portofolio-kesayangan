# Folder aset gambar

Semua file di `public/` disajikan apa adanya oleh Next.js. File `public/images/profile/foto.webp` bisa dibuka di `/images/profile/foto.webp`.

## Struktur

| Folder | Isi | Contoh nama file |
| --- | --- | --- |
| `profile/` | Foto profil, foto About | `photo.webp`, `about.webp` |
| `projects/<slug>/` | Cover dan screenshot galeri satu project. Nama folder = slug project. | `cover.webp`, `gallery-01.webp`, `gallery-02.webp` |
| `experience/` | Logo perusahaan atau instansi | `lna.png`, `polines.png`, `brin.png` |
| `certifications/` | Gambar sertifikat atau badge | `aws-cloud-practitioner-2025.webp` |
| `publications/` | Cover atau thumbnail paper/artikel | `edge-ai-paper-2025.webp` |
| `misc/` | Gambar lain (Open Graph, ilustrasi, dsb.) | `og-image.png` |

Folder project yang sudah ada: `edge-perception`, `mevi-dashboard`, `autonomous-driving-dataset`. Untuk project baru, buat folder dengan nama yang sama persis dengan slug-nya.

File `.gitkeep` hanya supaya folder kosong ikut ter-commit. Boleh dihapus setelah folder berisi gambar.

## Aturan nama file

- Huruf kecil, pisahkan kata dengan `-`. Tanpa spasi.
- Contoh benar: `gallery-01.webp`. Contoh salah: `Screenshot 2025-01-01 at 10.00.png`.

## Format dan ukuran

- Foto dan screenshot: `.webp` (paling kecil) atau `.jpg`.
- Logo dengan latar transparan: `.png`.
- Jaga ukuran file di bawah 500 KB. Lebar 1600 px cukup untuk cover dan galeri, 800 px cukup untuk foto profil.

## Cara memakai

Isi field gambar di `/admin` (atau di `src/data/defaults.ts`) dengan path yang diawali `/`, tanpa `public`:

```
/images/profile/photo.webp
/images/projects/edge-perception/cover.webp
```

Field gambar menerima path di website ini, URL `http(s)://`, atau file yang diunggah lewat menu Media di admin.

Bedanya: file di folder ini ikut di-commit ke git dan perlu deploy ulang setiap kali berubah. File yang diunggah lewat admin tersimpan di database dan langsung tampil tanpa deploy.
