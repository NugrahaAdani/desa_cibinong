# Banner Halaman Visi Misi

## Tujuan

Menambahkan banner foto di bawah navbar halaman visi-misi, mengikuti referensi: gambar memenuhi lebar, diberi overlay gelap, label halaman tampil lebih kecil, dan judul utama "Desa Cibinong" tampil besar.

## Rancangan

- Buat komponen reusable `Banner` di `app/components/banner.tsx`.
- Komponen menerima prop `sectionTitle` agar label dapat berubah untuk halaman lain, misalnya `Visi Misi` atau `Sejarah`.
- Judul utama tetap "Desa Cibinong".
- Gunakan foto lokal yang tersedia di `app/assets/background.webp` sebagai latar, dengan `next/image`, `fill`, dan `object-cover`.
- Tambahkan overlay gelap agar teks putih terbaca; ukuran banner responsif dan konten dipusatkan.
- Render `<Nav />` lalu `<Banner sectionTitle="Visi Misi" />` di halaman visi-misi.

## Batasan

- Tidak mengubah perilaku navbar atau halaman lain.
- Tidak menambah aset gambar atau dependensi.
- Tidak menambahkan state client; banner bersifat presentasional.

## Validasi

- Jalankan lint proyek.
- Pastikan prop halaman bisa diganti tanpa mengubah komponen banner.
- Pastikan banner muncul di bawah navbar dengan judul dan background yang terbaca pada ukuran layar kecil dan besar.
