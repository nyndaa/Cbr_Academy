CyberPath - cara pakai

1. Buka index.html di browser (klik dua kali).
2. Agar progres tersimpan dan terbaca di semua halaman, jalankan server lokal dari folder ini:
   python -m http.server 8000
   lalu buka http://localhost:8000
   (Chrome/Edge biasanya sudah bisa lewat klik dua kali; Firefox sebaiknya pakai server lokal.)
3. Progres bisa dipindah antar perangkat lewat tombol Ekspor dan Impor.

Struktur:
- index.html            beranda
- modul-01.html ... modul-24.html   satu halaman per modul
- css/style.css         tampilan
- js/app.js             mesin tampilan
- data/kurikulum.js     daftar modul, bagian, dan topik
- data/modul-NN.js      ISI MATERI tiap modul (ini yang diisi/diedit)

Menambah materi: buka data/modul-NN.js, lihat contoh format di data/modul-01.js, lalu tambahkan entri RICH untuk tiap topik.
