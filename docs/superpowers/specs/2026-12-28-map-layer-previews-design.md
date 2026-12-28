# Desain Preview Layer Peta Desa

## Tujuan

Membuat preview layer Basic, Street, dan Satelit di pemilih basemap terlihat seperti tampilan peta sebenarnya, bukan ilustrasi SVG generik.

## Desain

- Ganti ilustrasi di `BaseMapPreview` dengan mini-peta MapLibre noninteraktif.
- Mini-peta memakai style yang sama dengan pilihan Basic, Street, atau Satelit pada peta utama.
- Pusat dan tingkat zoom mini-peta dibuat tetap di area Desa Cibinong supaya perbedaan antar-layer mudah dibandingkan.
- Label nama layer dan tombol siklus tetap berada di atas mini-peta dan mempertahankan aksesibilitas yang sudah ada.
- Preview mengikuti layer aktif. Ketika style berganti, preview ikut memperbarui style.

## Batasan dan dampak

- Mini-peta menambahkan satu instance MapLibre berukuran kecil; kontrol interaksi dinonaktifkan agar tidak bersaing dengan peta utama.
- Sumber tile dan atribusi tetap mengikuti style masing-masing. Atribusi yang tampil untuk peta utama tetap dipertahankan.
- Tidak ada perubahan pada pencarian tempat, batas desa, marker kantor, atau kontrol peta utama.

## Pemeriksaan

- Pastikan ketiga pilihan menampilkan style masing-masing di preview.
- Pastikan preview memperbarui tampilan saat layer diganti dan tidak menerima gesture peta.
- Pastikan ukuran mini-peta, label, dan tombol tetap terbaca pada layout mobile dan desktop.
