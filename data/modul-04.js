/* Materi Modul 4: Pemrograman dan Scripting
   L[n]  = penjelasan ringkas per bagian, topik dipisah tanda garis tegak
   RICH  = pelajaran interaktif per topik, kunci "modul.bagian.topik" (mulai dari 0)
           blok: ["p",teks] ["h",subjudul] ["call",judul,teks] ["hot",[[label,ikon,teks],...]] ["chk",[soal,[opsi],indexBenar,penjelasan]]
   Q[n]  = kuis akhir modul, R[n] = sumber belajar */
L[4]=[
"Python adalah bahasa utama keamanan: mudah dipelajari dan penuh library (requests, scapy, socket). Mulai dari variabel, list, dictionary, fungsi, dan file I/O, lalu buat port scanner sederhana.|Bash menyambung perintah Linux jadi skrip otomatis: variabel, kondisi, loop. Sangat berguna untuk tugas cepat seperti memproses log atau menjalankan scan berulang.|PowerShell untuk otomatisasi Windows dan Active Directory. Berbasis objek: hasil perintah bisa di-pipe dan difilter. Penting juga untuk membaca skrip penyerang.|JavaScript berjalan di browser, jadi wajib untuk memahami XSS dan keamanan web. Pelajari DOM, event, dan fetch, serta cara kerja cookie dan localStorage.|SQL mengelola basis data (SELECT, INSERT, WHERE, JOIN). Memahaminya adalah syarat memahami SQL injection dan cara mencegahnya dengan prepared statement.|C dan C++ dasar (pointer, array, manajemen memori) diperlukan untuk memahami buffer overflow dan reverse engineering. Tidak perlu mahir, cukup paham cara memori bekerja.|Go dan Rust makin banyak dipakai untuk tool keamanan dan malware modern. Opsional; pelajari setelah kuat di Python.",
"Regex mencocokkan pola teks: cari IP, email, atau baris login gagal di log. Latihan di regex101.com dan pakai bersama grep atau Python re.|Git menyimpan riwayat versi kode; GitHub menghostingnya. Pelajari init, add, commit, push, branch, dan jangan pernah commit password atau API key.|Berinteraksi dengan layanan web lewat HTTP client (curl, Python requests). Pahami REST, JSON, dan autentikasi token karena API adalah target pengujian umum.|Parsing log: baca file besar, ekstrak field, hitung frekuensi. Skrip yang menghitung IP dengan login gagal terbanyak adalah proyek awal yang bagus.|Struktur data dasar (list, dictionary, set, stack, queue) dan kompleksitas sederhana membantu menulis tool yang cepat dan memahami algoritma kriptografi.|Proyek kecil: port scanner, pengecek password lemah, pemantau perubahan file, atau parser log SSH. Unggah ke GitHub sebagai bagian portofolio."
];
Q[4]=[
["Bahasa yang paling umum untuk membuat tool keamanan cepat adalah...",["Python","COBOL","Swift","Pascal"],0,"Python ringkas dan punya banyak library keamanan serta jaringan."],
["Cara utama mencegah SQL injection adalah...",["Menyembunyikan error","Prepared statement","Memakai HTTP","Memperpanjang URL"],1,"Prepared statement memisahkan kode SQL dari data masukan."],
["Mana yang tidak boleh dilakukan saat memakai Git?",["Membuat branch","Commit API key ke repositori","Menulis pesan commit jelas","Menarik perubahan terbaru"],1,"Rahasia yang ter-commit tetap ada di riwayat dan bisa dicuri."],
["Regex paling cocok dipakai untuk...",["Mengenkripsi file","Mencocokkan pola teks di log","Membuat subnet","Mengatur VLAN"],1,"Regex mencari dan mengekstrak pola seperti IP atau email dari teks."]
];
R[4]=[["Python.org Tutorial","https://docs.python.org/3/tutorial/"],["regex101","https://regex101.com"],["Pro Git (gratis)","https://git-scm.com/book/id/v2"],["SQLBolt","https://sqlbolt.com"]];
Object.assign(RICH,{

});
