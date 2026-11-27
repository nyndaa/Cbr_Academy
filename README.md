<div align="center">

# 🛡️ CyberPath Academy

**Platform E-Learning Keamanan Siber Interaktif — Dari Fondasi Hingga Tingkat Mahir**

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-1c5ee0?style=for-the-badge&logo=github)](https://nyndaa.github.io/Cbr_Academy/)
[![Repository](https://img.shields.io/badge/GitHub-nyndaa%2FCbr__Academy-10294d?style=for-the-badge&logo=github)](https://github.com/nyndaa/Cbr_Academy)
[![Modules](https://img.shields.io/badge/Kurikulum-24_Modul_Lengkap-14935b?style=for-the-badge)](#peta-kurikulum)
[![Zero Dependencies](https://img.shields.io/badge/Stack-HTML_CSS_Vanilla_JS-e07a1f?style=for-the-badge)](#arsitektur--struktur-proyek)

[🚀 Buka Platform Belajar](https://nyndaa.github.io/Cbr_Academy/) • [📚 Peta Kurikulum](#peta-kurikulum) • [🛠️ Cara Menjalankan](#cara-menjalankan-secara-lokal) • [✍️ Panduan Kontribusi Materi](#menambah--mengedit-materi)

</div>

---

## 📖 Tentang Proyek

**CyberPath** adalah platform pembelajaran *cybersecurity* berbasis web statis yang dirancang untuk memandu pelajar dari nol (*zero experience*) hingga siap berkarier di industri keamanan siber. Seluruh materi disusun secara bertahap mengikuti standar global (**NICE Framework**, **MITRE ATT&CK**, dan **OWASP**) dengan pendekatan belajar interaktif berbasis *bite-sized modules*.

### ✨ Fitur Utama
- **🗺️ 24 Modul Berjenjang:** Terbagi dalam 5 jenjang kompetensi (*Fondasi, Menengah, Lanjutan, Spesialisasi,* dan *Karier*).
- **🧩 Komponen Mikro-Interaksi:** Kartu konsep interaktif (*hotspots*), *callout* ringkasan, pemeriksaan pemahaman cepat (*checkpoint*), dan kuis evaluasi di setiap akhir modul.
- **📊 Pelacakan Progres Otomatis:** Menyimpan status penyelesaian setiap sub-topik serta skor kuis terbaik secara otomatis di `localStorage`.
- **💾 Ekspor & Impor Backup (JSON):** Memungkinkan pengguna memindahkan progres belajar antar perangkat dengan mudah tanpa memerlukan *database* eksternal.
- **🔍 Pencarian Cepat & Navigasi Pohon:** Filter topik secara *real-time* dari *sidebar* (pintasan keyboard `/` untuk fokus pencarian, serta panah `←` / `→` untuk berpindah bagian).
- **🌓 Mode Terang & Gelap (*Dark Mode*):** Menyesuaikan tema sistem secara otomatis atau dapat diubah manual melalui tombol di *header*.

---

## 📚 Peta Kurikulum

Kurikulum **CyberPath** mencakup **24 modul terstruktur** across 5 jenjang pembelajaran:

| Jenjang | Modul | Fokus Pembelajaran |
| :--- | :---: | :--- |
| 🟢 **Fondasi** | `Modul 01 – 05` | Pengenalan Keamanan Siber (CIA Triad, UU PDP), Sistem Operasi (Linux & Windows), Jaringan Komputer, Pemrograman & Scripting, serta Kriptografi. |
| 🔵 **Menengah** | `Modul 06 – 12` | Ancaman & Serangan, Keamanan Jaringan, Hardening Endpoint & Active Directory, IAM, Keamanan Web & API (OWASP Top 10), Cloud/DevSecOps, dan GRC (ISO 27001, NIST). |
| 🟣 **Lanjutan** | `Modul 13 – 17` | Operasi SOC & Blue Team (SIEM, Sigma/YARA), Incident Response & Forensik Digital, Penetration Testing & Red Team, Malware Analysis/RE, serta Pengembangan Exploit. |
| 🟠 **Spesialisasi** | `Modul 18 – 22` | Keamanan Wireless/IoT/OT-ICS, Keamanan Mobile (Android/iOS), AI & LLM Security, Blockchain/Web3 Audit, serta Keamanan Hardware & Fisik. |
| ⚪ **Karier** | `Modul 23 – 24` | Peta Sertifikasi Industri (Security+, CCNA, eJPT, OSCP, CISSP), Platform Lab Latihan, Home Lab, Bug Bounty, dan Persiapan Portofolio. |

---

## 🗂️ Arsitektur & Struktur Proyek

Proyek ini dibangun menggunakan **Vanilla HTML, CSS, dan JavaScript** tanpa *framework* berat sehingga ringan, cepat dimuat, dan dapat langsung di-host di **GitHub Pages**:

```text
Cbr_Academy/
├── index.html              # Halaman beranda & ringkasan progres keseluruhan
├── modul-01.html           # Halaman materi Modul 1
├── ...                     # (Modul 02 hingga Modul 23)
├── modul-24.html           # Halaman materi Modul 24
├── css/
│   └── style.css           # Desain responsif, tema terang/gelap, dan komponen UI
├── js/
│   └── app.js              # Mesin rendering SPA-like, pelacak progres, kuis, & ekspor/impor
└── data/
    ├── kurikulum.js        # Struktur hierarki 24 modul, bagian, dan daftar topik
    ├── modul-01.js         # Konten materi, kartu interaktif, & bank soal kuis Modul 1
    └── modul-NN.js         # Konten materi masing-masing modul
```

---

## 💻 Cara Menjalankan Secara Lokal

1. **Clone repositori ini:**
   ```bash
   git clone https://github.com/nyndaa/Cbr_Academy.git
   cd Cbr_Academy
   ```

2. **Jalankan melalui *local web server*:**
   *(Disarankan menggunakan server lokal agar penyimpanan `localStorage` dan navigasi antar-modul berjalan konsisten di semua browser seperti Firefox, Chrome, dan Edge)*
   ```bash
   # Menggunakan Python 3
   python -m http.server 8000
   ```
   Atau gunakan ekstensi **Live Server** jika membuka proyek menggunakan **Visual Studio Code**.

3. **Buka di browser:**
   Akses alamat [`http://localhost:8000`](http://localhost:8000).

---

## ✍️ Menambah & Mengedit Materi

Untuk memperkaya isi penjelasan atau menambahkan soal kuis pada modul tertentu:

1. Buka file modul yang dituju di dalam folder `data/modul-NN.js` (contoh: `data/modul-01.js`).
2. Gunakan referensi format blok konten yang tersedia pada objek `RICH` (mendukung paragraf `p`, sub-judul `h`, kotak sorotan `call`, kartu interaktif `hot`, dan latihan cepat `chk`) serta array soal pada objek `Q`.
3. Simpan perubahan dan *refresh* halaman modul terkait di browser.

---

<div align="center">
  <sub>Dibangun untuk edukasi keamanan siber terbuka • <a href="https://nyndaa.github.io/Cbr_Academy/">Kunjungi CyberPath Academy</a></sub>
</div>