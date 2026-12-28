# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML5, CSS3, and vanilla JavaScript. No frameworks, no external libraries, no build step. Pages live in `html/`, styles in `css/`, scripts in `js/`, menu data in `data/products.json`, and media in `assets/`.

## Users

- Warga Pekalongan dan sekitarnya yang mencari tempat ngobrol atau nongkrong santai pada sore hari.
- Mahasiswa dan pekerja kreatif yang butuh meja untuk mengerjakan tugas atau rapat kecil, dengan Wi-Fi dan stopkontak.
- Pelanggan paket rumahan, kantor, dan calon mitra/reseller yang ingin bertanya atau memesan lewat WhatsApp.

## Product Purpose

Memperkenalkan Cafe Sore sebagai kedai kopi sore di Pekalongan: menunjukkan suasana, menu dan harga, galeri, lokasi/jam buka, serta memudahkan pengunjung menghubungi, reservasi, atau memesan. Situs ini adalah etalase dan titik kontak utama untuk presentasi kepada klien UMKM.

## Positioning

Kedai kopi sore yang tenang dan membumi di Jl. Gadjah Mada, Pekalongan: kopi dari biji lokal dengan harga ramah mahasiswa, ruang yang nyaman untuk bekerja atau berbincang, dan suasana sore yang pelan-pelan.

## Operating Context

- Jam buka: setiap hari, 13.00–18.00 WIB.
- Lokasi: Jl. Gadjah Mada, Pekalongan, Jawa Tengah.
- Pemesanan dan pertanyaan diarahkan ke WhatsApp; reservasi meja lewat halaman Kontak.
- Konten situs statis; katalog menu dimuat dari `data/products.json` dan formulir kontak berjalan lokal di peramban (tanpa backend).

## Capabilities and Constraints

- Lima halaman: Beranda, Menu (`produk.html`), Galeri, Tentang, Kontak.
- Katalog menu dinamis dengan filter kategori (Semua, Kopi, Non-Kopi, Snack, Bundling), status stok, dan tautan pesan WhatsApp.
- Galeri foto dengan pratinjau besar (lightbox) dan pemutar audio cerita Cafe Sore.
- Formulir kontak dengan validasi Bahasa Indonesia, ringkasan pesan, penerusan ke WhatsApp, dan preferensi paket/topik yang disimpan di `localStorage`.
- Tidak boleh menambah library/framework eksternal; font boleh di-host sendiri di `assets/fonts/`.
- Semua path aset dari dalam `html/` memakai `../`; situs harus tetap berfungsi saat dibuka lewat server lokal maupun `file://` (katalog memakai data cadangan bila `fetch` diblokir).

## Brand Commitments

- Nama: Cafe Sore (Pekalongan).
- Nada: hangat, tenang, akrab, membumi; Bahasa Indonesia natural khas bisnis kuliner lokal.
- Palet terarah: krem kertas hangat, cokelat kopi sangrai, aksen terakota/karamel, teks arang gelap dengan kontras tinggi.
- Tanpa emoji, tanpa gaya template AI (hero simetris dua tombol, tiga kartu fitur berikon bulat, testimoni palsu), tanpa gradasi neon ungu-biru.

## Evidence on Hand

- Logo asli: `assets/images/cafeS.jpeg`; turunan potong yang dipakai di situs: `logo-mark.jpeg` (emblem matahari & cangkir).
- Font yang di-host sendiri di `assets/fonts/`: Besley (variabel, roman & italic) untuk display, Karla (variabel) untuk isi.
- Foto: `kopi-susu.jpeg`, `americano.jpeg`, `matcha-latte.jpeg`, `Roti-bakar.jpeg`, `proses.jpg`, `tim.jpg`.
- Audio: `assets/audio/cerita-umkm.mp3`.
- Data menu: `data/products.json` (4 item, 2 unggulan).
- Data operasional dari riwayat repositori: jam buka 13.00–18.00 WIB, Jl. Gadjah Mada Pekalongan, tautan WhatsApp lama. Nomor WhatsApp ditampilkan sebagai 0811-5755-1964 berdasarkan data lama tersebut — **perlu dikonfirmasi klien sebelum publikasi**.
- Belum ada: alamat lengkap nomor rumah, akun media sosial, email resmi, ulasan pelanggan nyata. Jangan mengarang testimoni, penghargaan, atau angka penjualan.

## Product Principles

1. Pengunjung harus langsung tahu: ini kedai kopi sore di Pekalongan, buka jam berapa, dan di mana.
2. Tunjukkan menu, harga, suasana, dan manusia di baliknya dengan jujur; jangan mengarang klaim.
3. Setiap halaman mengarah ke tindakan nyata: lihat menu, mampir, reservasi, atau chat WhatsApp.
4. Kualitas terasa dari detail: tipografi, ritme spasi, state interaktif, dan bahasa yang manusiawi.

## Accessibility & Inclusion

- Target WCAG 2.1 AA: kontras teks minimal 4.5:1, fokus keyboard jelas, navigasi mobile dapat dioperasikan keyboard dan pembaca layar, `alt` deskriptif pada semua gambar, label eksplisit untuk setiap input, pesan galat diumumkan lewat `aria-live`, dan animasi menghormati `prefers-reduced-motion`.
