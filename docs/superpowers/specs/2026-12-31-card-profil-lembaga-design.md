# Rancangan Komponen Profil Lembaga Generik

## Tujuan

Komponen kartu anggota yang saat ini dibutuhkan halaman BPD dapat dipakai ulang oleh halaman lembaga lain tanpa menggandakan markup dan perilaku scroll.

## Rancangan

`CardProfilLembaga` menerima `title` dan `members` melalui props. Setiap anggota memiliki `id`, `name`, `position`, dan `photo` opsional. Komponen merender judul, kartu anggota yang dapat digeser horizontal, serta placeholder avatar ketika foto tidak tersedia. Scrollbar tetap tersembunyi seperti tampilan saat ini.

Halaman BPD menjadi pemakai pertama dan memindahkan data placeholder yang sudah ada ke props komponen. Halaman lembaga lain dapat memakai komponen yang sama dengan memberikan data masing-masing saat tersedia; rancangan ini tidak menambahkan data anggota baru.

## Batasan dan validasi

- Tampilan kartu dan perilaku scroll BPD dipertahankan.
- Foto bersifat opsional; nama dan jabatan tetap wajib.
- Validasi dilakukan dengan lint dan pemeriksaan TypeScript proyek.
