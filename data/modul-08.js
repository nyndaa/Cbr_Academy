/* Materi Modul 8: Keamanan Sistem dan Endpoint
   L[n]  = penjelasan ringkas per bagian, topik dipisah tanda garis tegak
   RICH  = pelajaran interaktif per topik, kunci "modul.bagian.topik" (mulai dari 0)
           blok: ["p",teks] ["h",subjudul] ["call",judul,teks] ["hot",[[label,ikon,teks],...]] ["chk",[soal,[opsi],indexBenar,penjelasan]]
   Q[n]  = kuis akhir modul, R[n] = sumber belajar */
L[8]=[
"CIS Benchmarks adalah panduan konfigurasi aman untuk OS, browser, dan layanan, dengan dua level (dasar dan ketat). Pakai sebagai standar hardening dan periksa kepatuhan dengan tool seperti CIS-CAT atau Lynis.|Patch management: inventaris aset, pantau kerentanan, uji, lalu pasang pembaruan sesuai prioritas risiko (kerentanan yang aktif dieksploitasi didahulukan). Banyak insiden besar terjadi karena patch yang tertunda.|Hardening: nonaktifkan layanan dan akun yang tidak perlu, terapkan least privilege, aktifkan firewall host, atur kebijakan password, dan audit log. Linux: SSH berbasis kunci, matikan login root. Windows: terapkan GPO dan Defender.|Antivirus berbasis signature; EDR memantau perilaku endpoint (proses, registry, jaringan), memberi telemetri, dan memungkinkan isolasi perangkat serta investigasi. EDR lebih efektif terhadap ancaman baru dan fileless.|Enkripsi disk (BitLocker, FileVault, LUKS) melindungi data bila perangkat hilang atau dicuri. Simpan recovery key di tempat aman dan aktifkan bersama password atau PIN pra-boot.|Perangkat mobile dan BYOD memerlukan MDM, enkripsi, kunci layar, pembaruan otomatis, dan pemisahan data kerja dan pribadi. Batasi aplikasi dari sumber tak resmi dan kemampuan hapus data jarak jauh.",
"NTLM adalah protokol lama yang rentan relay dan pass-the-hash. Kerberos memakai tiket yang dikelola KDC di domain controller sehingga password tidak dikirim. Serangan umum: Kerberoasting, pass-the-ticket, golden ticket.|Group Policy menerapkan konfigurasi massal ke komputer dan pengguna: kebijakan password, pembatasan aplikasi, firewall, dan pengaturan keamanan lain. Salah konfigurasi GPO bisa membuka jalan eskalasi.|Tiering admin memisahkan akun administrator berdasarkan tingkat aset (domain controller, server, workstation). Admin domain tidak pernah login ke workstation biasa sehingga kredensial tidak tertinggal di mesin yang mudah dibobol.|Serangan AD umum: Kerberoasting, password spraying, pass-the-hash, DCSync, dan penyalahgunaan delegasi. Mitigasi: password layanan panjang, MFA, batasi hak admin, monitor event 4768/4769/4624, dan audit dengan BloodHound."
];
Q[8]=[
["Berbeda dengan antivirus signature, EDR terutama...",["Hanya memindai file","Memantau perilaku dan memberi telemetri endpoint","Menghapus semua log","Menggantikan firewall"],1,"EDR memantau aktivitas proses dan jaringan untuk deteksi dan respons."],
["Mengapa admin domain sebaiknya tidak login ke workstation biasa?",["Lebih lambat","Kredensial bisa dicuri dari mesin berisiko","Lisensi","Tidak ada alasan"],1,"Tiering mencegah kredensial berhak tinggi tertinggal di mesin yang mudah diserang."],
["Tool/standar untuk panduan konfigurasi aman adalah...",["CIS Benchmarks","HTTP","SMTP","RAID"],0,"CIS Benchmarks memberi baseline hardening yang diakui luas."],
["Serangan yang mengincar akun layanan dengan SPN di AD adalah...",["Kerberoasting","Smurf","Teardrop","Bluejacking"],0,"Kerberoasting meminta tiket layanan lalu memecahkan hash-nya secara offline."]
];
R[8]=[["CIS Benchmarks","https://www.cisecurity.org/cis-benchmarks"],["Lynis","https://cisofy.com/lynis/"],["ADSecurity.org","https://adsecurity.org"]];
Object.assign(RICH,{

});
