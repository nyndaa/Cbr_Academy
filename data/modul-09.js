/* Materi Modul 9: Manajemen Identitas dan Akses
   L[n]  = penjelasan ringkas per bagian, topik dipisah tanda garis tegak
   RICH  = pelajaran interaktif per topik, kunci "modul.bagian.topik" (mulai dari 0)
           blok: ["p",teks] ["h",subjudul] ["call",judul,teks] ["hot",[[label,ikon,teks],...]] ["chk",[soal,[opsi],indexBenar,penjelasan]]
   Q[n]  = kuis akhir modul, R[n] = sumber belajar */
L[9]=[
"Autentikasi memastikan siapa kamu (password, token, biometrik); otorisasi menentukan apa yang boleh kamu lakukan setelah terautentikasi. Keduanya terpisah: berhasil login tidak berarti boleh membuka semua data.|MFA menggabungkan dua atau lebih faktor: yang kamu tahu, yang kamu punya, yang kamu adalah. Aplikasi authenticator dan kunci FIDO2 lebih kuat daripada SMS. Passkey menggantikan password dengan kriptografi kunci publik dan tahan phishing.|RBAC memberi izin berdasarkan peran (admin, kasir); ABAC berdasarkan atribut (departemen, lokasi, waktu). RBAC lebih sederhana, ABAC lebih fleksibel untuk kebijakan kompleks.|Least privilege: beri hanya hak minimum yang dibutuhkan untuk tugas, dan cabut bila tak lagi diperlukan. Tinjau hak akses berkala untuk mencegah privilege creep.|PAM mengelola akun berhak tinggi: penyimpanan kredensial di vault, akses sementara (just-in-time), rekaman sesi, dan persetujuan. Mengurangi risiko akun admin yang dicuri.",
"SSO memungkinkan satu kali login untuk banyak aplikasi lewat identity provider. Mengurangi kelelahan password dan memusatkan kontrol, tetapi akun IdP menjadi target bernilai tinggi sehingga wajib MFA.|SAML adalah standar berbasis XML untuk SSO perusahaan: IdP mengirim assertion bertanda tangan ke service provider. Risiko: validasi tanda tangan yang salah dan XML signature wrapping.|OAuth 2.0 adalah kerangka otorisasi: aplikasi mendapat access token terbatas tanpa mengetahui password pengguna. Gunakan authorization code flow dengan PKCE; kesalahan umum adalah redirect URI longgar dan token bocor.|OpenID Connect menambahkan lapisan identitas di atas OAuth 2.0 lewat ID token (JWT) sehingga aplikasi tahu siapa penggunanya. Dipakai pada fitur Login dengan Google atau Microsoft.|LDAP adalah protokol untuk menanyakan direktori pengguna (dasar Active Directory). Gunakan LDAPS atau StartTLS dan waspadai LDAP injection serta bind anonim.|RADIUS dan TACACS+ memusatkan autentikasi akses jaringan. RADIUS umum untuk Wi-Fi dan VPN; TACACS+ memisahkan AAA dan memberi otorisasi per perintah, cocok untuk administrasi perangkat jaringan."
];
Q[9]=[
["Faktor 'sesuatu yang kamu punya' adalah...",["Password","Kunci keamanan FIDO2","Sidik jari","PIN"],1,"Token atau kunci fisik termasuk faktor kepemilikan."],
["OAuth 2.0 terutama untuk...",["Otorisasi akses terbatas","Enkripsi disk","Routing","Deteksi malware"],0,"OAuth mendelegasikan akses lewat token tanpa membagikan password."],
["Prinsip memberi hak akses minimum disebut...",["Defense in depth","Least privilege","Separation of duty","Zero day"],1,"Least privilege membatasi hak sesuai kebutuhan tugas."],
["Protokol yang lebih cocok untuk otorisasi per perintah di perangkat jaringan adalah...",["RADIUS","TACACS+","DHCP","SNMPv1"],1,"TACACS+ memisahkan AAA dan mendukung otorisasi per perintah."]
];
R[9]=[["OAuth 2.0 Simplified","https://www.oauth.com"],["FIDO Alliance: Passkeys","https://fidoalliance.org/passkeys/"],["Microsoft Learn: Entra ID","https://learn.microsoft.com/entra/identity/"]];
Object.assign(RICH,{

});
