/* Materi Modul 7: Keamanan Jaringan
   L[n]  = penjelasan ringkas per bagian, topik dipisah tanda garis tegak
   RICH  = pelajaran interaktif per topik, kunci "modul.bagian.topik" (mulai dari 0)
           blok: ["p",teks] ["h",subjudul] ["call",judul,teks] ["hot",[[label,ikon,teks],...]] ["chk",[soal,[opsi],indexBenar,penjelasan]]
   Q[n]  = kuis akhir modul, R[n] = sumber belajar */
L[7]=[
"Firewall stateful melacak status koneksi dan hanya mengizinkan balasan untuk koneksi yang sah; NGFW menambah inspeksi aplikasi, IPS, dan filter URL. Aturan terbaik: tolak semua secara default, izinkan hanya yang diperlukan.|IDS mendeteksi dan memberi peringatan, IPS memblokir otomatis. Snort dan Suricata memakai signature dan aturan; sesuaikan aturan agar false positive tidak membanjiri analis.|Proxy menengahi akses keluar untuk filter dan logging; WAF melindungi aplikasi web dari serangan seperti SQL injection dan XSS dengan menyaring HTTP. WAF membantu tetapi bukan pengganti kode yang aman.|VPN membuat terowongan terenkripsi. IPsec umum untuk site-to-site, WireGuard modern dan ringan, OpenVPN fleksibel. Gunakan autentikasi kuat dan batasi akses VPN hanya ke sumber daya yang perlu.|NAC memeriksa perangkat sebelum diizinkan masuk jaringan. 802.1X memakai RADIUS untuk mengautentikasi perangkat di port switch atau Wi-Fi sehingga perangkat tak dikenal tidak bisa langsung terhubung.",
"Segmentasi membagi jaringan menjadi zona (pengguna, server, tamu, IoT) dengan kontrol antar zona. DMZ menempatkan layanan publik di zona terpisah agar penyerang yang membobolnya tidak langsung menjangkau jaringan internal.|Zero Trust: jangan percaya otomatis, selalu verifikasi. Setiap permintaan diautentikasi dan diotorisasi berdasarkan identitas, perangkat, dan konteks, bukan lokasi jaringan. Dibangun dengan MFA, mikrosegmentasi, dan least privilege.|Hardening perangkat jaringan: ganti password bawaan, nonaktifkan Telnet dan layanan tak terpakai, pakai SSH, batasi akses manajemen, aktifkan logging, dan perbarui firmware.|Port security membatasi jumlah atau MAC yang boleh di satu port switch dan menutup port bila ada pelanggaran. Aktifkan juga DHCP snooping dan dynamic ARP inspection, dan matikan port yang tidak dipakai.|WPA3 memberi enkripsi dan perlindungan password lebih kuat dibanding WPA2. Gunakan password panjang, nonaktifkan WPS, pisahkan jaringan tamu, dan pakai WPA2/WPA3-Enterprise di organisasi.|Nmap memetakan host dan port terbuka (nmap -sV 192.168.1.0/24). Pakai untuk memeriksa pertahanan sendiri: layanan yang tidak seharusnya terbuka. Pindai hanya jaringan milikmu atau yang berizin."
];
Q[7]=[
["Perbedaan IDS dan IPS adalah...",["IDS memblokir, IPS hanya memberi peringatan","IDS memberi peringatan, IPS dapat memblokir","Keduanya sama","IDS hanya untuk Wi-Fi"],1,"IPS ditempatkan inline sehingga dapat memblokir lalu lintas."],
["Prinsip Zero Trust adalah...",["Percaya semua di jaringan internal","Selalu verifikasi tiap permintaan","Mematikan firewall","Hanya pakai VPN"],1,"Zero Trust tidak mempercayai berdasarkan lokasi jaringan."],
["Tujuan utama DMZ adalah...",["Mempercepat internet","Memisahkan layanan publik dari jaringan internal","Menyimpan backup","Mengganti NAT"],1,"DMZ membatasi dampak bila layanan publik dibobol."],
["Standar untuk autentikasi per port jaringan adalah...",["802.1X","802.3","STP","VTP"],0,"802.1X memakai RADIUS untuk mengautentikasi perangkat sebelum akses."]
];
R[7]=[["Nmap Reference Guide","https://nmap.org/book/man.html"],["Suricata Docs","https://docs.suricata.io"],["NIST SP 800-207 Zero Trust","https://csrc.nist.gov/pubs/sp/800/207/final"]];
Object.assign(RICH,{

});
