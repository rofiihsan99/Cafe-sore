# Cafe Sore — Kedai Kopi & Ruang Singgah Pekalongan

Website profil bisnis dan katalog menu interaktif untuk **Cafe Sore** yang berlokasi di Jl. Gadjah Mada, Pekalongan, Jawa Tengah. Dirancang untuk menyajikan informasi jam operasional, kurasi menu kopi dan camilan lokal, galeri suasana ruang, serta pemesanan dan reservasi meja secara langsung.

**Live Demo:** [https://rofiihsan99.github.io/Cafe-sore/](https://rofiihsan99.github.io/Cafe-sore/)

---

## Fitur Utama

- **Beranda & Kurasi Sorotan:** Menampilkan identitas kedai, jam buka harian (`13.00–18.00 WIB`), menu unggulan, serta suasana sore di kedai.
- **Katalog Menu Interaktif (`produk.html`):** Daftar minuman kopi, non-kopi, dan camilan hangat yang dilengkapi penyaringan kategori dinamis.
- **Galeri Suasana (`galeri.html`):** Dokumentasi visual ruang kedai, proses penyeduhan, dan sajian dengan pratinjau *lightbox*.
- **Tentang Kedai (`tentang.html`):** Cerita di balik pemilihan biji kopi lokal, konsep ruang tenang, dan nilai penyajian.
- **Kontak & Reservasi Meja (`kontak.html`):** Informasi alamat, tautan petunjuk arah, serta formulir pesan dan reservasi yang terintegrasi langsung dengan WhatsApp.

---

## Struktur Direktori

    Cafe-sore/
    ├── assets/
    │   ├── audio/          # Aset audio pendukung suasana
    │   ├── css/            # Stylesheet utama dan tata letak responsif
    │   ├── data/           # Data terstruktur katalog produk (JSON)
    │   ├── images/         # Logo, foto produk, dan dokumentasi galeri
    │   └── js/             # Logika interaktif, filter menu, dan navigasi
    ├── index.html          # Halaman utama (Beranda)
    ├── produk.html         # Halaman katalog menu
    ├── galeri.html         # Halaman galeri foto
    ├── tentang.html        # Halaman profil & cerita kedai
    ├── kontak.html         # Halaman kontak & reservasi
    └── README.md           # Dokumentasi proyek

---

## Teknologi yang Digunakan

- **HTML5:** Struktur halaman semantik dan aksesibel (`header`, `nav`, `main`, `section`, `footer`).
- **CSS3:** Pengaturan tema warna hangat melalui *CSS Custom Properties*, tata letak *Flexbox* dan *CSS Grid*, serta desain responsif untuk perangkat seluler maupun desktop.
- **Vanilla JavaScript:** Manipulasi DOM tanpa ketergantungan *library* eksternal untuk navigasi seluler, filter katalog, dan interaksi formulir.
- **GitHub Pages:** Hosting statis untuk publikasi situs secara langsung dari cabang `main`.

---

## Menjalankan Proyek Secara Lokal

1. *Clone* repositori ini ke komputer lokal:

       git clone [https://github.com/rofiihsan99/Cafe-sore.git](https://github.com/rofiihsan99/Cafe-sore.git)

2. Masuk ke direktori proyek:

       cd Cafe-sore

3. Buka file `index.html` langsung di peramban (*browser*), atau jalankan melalui server lokal:

       python3 -m http.server 8000

   Kemudian akses `http://localhost:8000` di peramban.

---

## Pengembang

**Muhammad Rofi' Ihsan**
- GitHub: [@rofiihsan99](https://github.com/rofiihsan99)
- Email: rofterdepan@gmail.com
