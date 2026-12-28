---
name: Cafe Sore
description: Sistem visual situs Cafe Sore Pekalongan — jurnal sore bertekstur kertas dengan slab-serif editorial, terakota, dan espresso.
colors:
  paper: "#f3e9d7"
  paper-light: "#fbf5ea"
  paper-deep: "#e8d8bf"
  ink: "#221610"
  ink-soft: "#5b4638"
  espresso: "#2a1a12"
  coffee: "#6b412b"
  terracotta: "#b24a24"
  terracotta-deep: "#8e3819"
  caramel: "#d99a55"
  line: "rgba(34, 22, 16, 0.15)"
  line-strong: "rgba(34, 22, 16, 0.5)"
  ok: "#2f5b3a"
  warn: "#85530f"
  danger: "#9e2b20"
typography:
  display:
    fontFamily: "\"Besley\", \"Iowan Old Style\", \"Palatino Linotype\", Palatino, Georgia, serif"
    fontSize: "clamp(2.9rem, 1.7rem + 5.2vw, 6rem)"
    fontWeight: 700
    lineHeight: 0.94
    letterSpacing: "-0.032em"
  body:
    fontFamily: "\"Karla\", \"Avenir Next\", \"Segoe UI\", system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1rem, 0.96rem + 0.18vw, 1.075rem)"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  label:
    fontFamily: "\"Karla\", \"Avenir Next\", \"Segoe UI\", system-ui, -apple-system, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.09em"
rounded:
  xs: "3px"
  sm: "6px"
  md: "14px"
  arch: "999px 999px 10px 10px"
spacing:
  "2xs": "0.375rem"
  xs: "0.625rem"
  sm: "1rem"
  md: "1.5rem"
  lg: "clamp(2rem, 1.5rem + 2vw, 3.25rem)"
  xl: "clamp(3.25rem, 2.4rem + 4vw, 6rem)"
  "2xl": "clamp(4.5rem, 3.2rem + 6vw, 8.5rem)"
components:
  button-primary:
    backgroundColor: "{colors.terracotta}"
    textColor: "{colors.paper-light}"
    rounded: "{rounded.xs}"
    padding: "0.95rem 1.45rem"
  button-primary-hover:
    backgroundColor: "{colors.terracotta-deep}"
    textColor: "{colors.paper-light}"
  button-light:
    backgroundColor: "{colors.paper-light}"
    textColor: "{colors.espresso}"
    rounded: "{rounded.xs}"
    padding: "0.95rem 1.45rem"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.xs}"
    padding: "0.65rem 1rem"
  product-card:
    backgroundColor: "{colors.paper-light}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "1.45rem"
  tag:
    backgroundColor: "{colors.terracotta}"
    textColor: "{colors.paper-light}"
    rounded: "{rounded.xs}"
    padding: "0.28rem 0.55rem"
---

# Design System: Cafe Sore

## Overview

**Creative North Star: "Jurnal Sore di Atas Kertas"**

Cafe Sore dihadirkan sebagai halaman jurnal sore yang dicetak di atas kertas krem hangat: judul slab-serif besar, aksen terakota, catatan tempel, garis buku besar untuk daftar harga, dan blok espresso gelap untuk jam buka. Arah ini datang dari momen sore di Jl. Gadjah Mada — cahaya miring, uap kopi, dan obrolan yang tidak terburu-buru — bukan dari template landing page.

Setiap halaman memakai ritme editorial yang sama: pembuka lapang dengan satu gagasan besar, isi yang tersusun seperti lembar katalog atau catatan harian, lalu penutup gelap yang mengajak mampir atau menghubungi. Warna dan tekstur kertas menyatukan semuanya; foto menjadi bintang dengan bingkai arsip dan bayangan lembut, sedangkan UI tetap tegas dan bersudut kecil.

**Key Characteristics:**
- Kertas hangat berbutir dengan tinta arang gelap dan aksen terakota.
- Besley (slab serif variabel) untuk display, Karla untuk isi; penekanan memakai italic terakota.
- Tagihan katalog, garis putus-putus, stempel miring, dan catatan tempel sebagai detail khas.
- Blok espresso gelap untuk ajakan berkunjung, footer, dan panel audio.
- Gerak terbatas: penyusunan hero, ticker suasana, piringan audio berputar, dan transisi hover.

## Colors

Palet berasal dari meja kayu sore hari: kertas krem, kopi sangrai, terakota, dan karamel. Semua teks isi memenuhi kontras WCAG AA pada permukaannya masing-masing.

### Primary
- **Terracotta** (`#b24a24`): tombol utama, lencana, latar pita pernyataan, dan bidang matahari. Di atas kertas krem muda kontrasnya 4,96:1 sehingga aman untuk teks putih kertas.
- **Terracotta Deep** (`#8e3819`): teks aksen dan tautan di atas kertas biasa (6,39:1 di atas `paper`, 7,09:1 di atas `paper-light`), juga state hover tombol utama dan cincin fokus.

### Secondary
- **Caramel** (`#d99a55`): teks dan tautan di atas espresso (6,94:1), penanda pada ticker, dan latar hover tombol terang.
- **Coffee** (`#6b412b`): ibu jari scrollbar dan aksen tengah palet kopi.

### Neutral
- **Paper** (`#f3e9d7`): latar halaman utama dengan tekstur butir SVG.
- **Paper Light** (`#fbf5ea`): kartu produk, panel formulir, catatan tempel, dan permukaan terangkat.
- **Paper Deep** (`#e8d8bf`): latar placeholder gambar.
- **Ink** (`#221610`): teks utama (14,66:1 di atas `paper`), latar tombol filter aktif.
- **Ink Soft** (`#5b4638`): paragraf pendukung dan keterangan (7,34:1 di atas `paper`).
- **Espresso** (`#2a1a12`): footer, blok ajakan berkunjung, panel audio, dan ticker.
- **Line / Line Strong** (`rgba(34, 22, 16, 0.15)` / `0.5`): garis pemisah, garis buku besar, dan batas input dengan kontras batas minimal 3:1.

### Status
- **Ok** (`#2f5b3a`): stok tersedia dan pesan sukses.
- **Warn** (`#85530f`): stok terbatas.
- **Danger** (`#9e2b20`): pesan galat dan border input tidak valid.

**Aturan Kontras Rule.** Teks terakota di atas `paper` tidak boleh memakai `terracotta`; gunakan `terracotta-deep`. Di atas espresso, aksen memakai `caramel` atau `paper-light`.

## Typography

**Display Font:** Besley (fallback Iowan Old Style, Palatino Linotype, Palatino, Georgia, serif)
**Body Font:** Karla (fallback Avenir Next, Segoe UI, system-ui, sans-serif)
**Label Font:** Karla, huruf kapital berjarak lebar untuk label kecil.

**Character:** Besley adalah slab serif bergaya Clarendon yang hangat dan sedikit kuno, seperti judul buku resep atau papan nama kedai lama. Karla adalah sans grotesk yang netral dan ramah, menjaga keterbacaan di ukuran kecil dan di layar ponsel. Penekanan judul memakai italic Besley berwarna terakota, bukan huruf kapital atau gradasi.

### Hierarchy
- **Display** (700, `clamp(2.9rem, 1.7rem + 5.2vw, 6rem)`, line-height 0,94, tracking -0,032em): judul hero beranda; judul halaman dalam memakai `clamp(2.7rem, 1.6rem + 4.8vw, 5.5rem)`.
- **Headline** (700, `clamp(2.25rem, 1.6rem + 3vw, 4.25rem)`, line-height 1,06, tracking -0,02em): judul bagian utama (`h2`).
- **Title** (600–700, `clamp(1.25rem, 1.5vw, 1.55rem)`): judul kartu produk, langkah pemesanan, dan subjudul.
- **Body** (400, `clamp(1rem, 0.96rem + 0.18vw, 1.075rem)`, line-height 1,65): isi dan paragraf; lebar ukur dibatasi sekitar 34–62ch.
- **Lead** (400, `clamp(1.1rem, 1.02rem + 0.4vw, 1.3rem)`, line-height 1,6): paragraf pembuka halaman, warna `ink-soft`.
- **Label** (700, 0,72–0,8rem, tracking 0,08–0,12em, kapital): label jam buka, kategori produk, footer, dan status stok. Ukuran minimum teks fungsional adalah 0,72rem (11,5px).

**Aturan Satu Penekanan Rule.** Setiap judul hanya menekankan satu frasa dengan `<em>` italic terakota; jangan memberi italic pada seluruh judul atau lebih dari satu frasa dalam satu judul.

## Layout

Lebar konten dibatasi `min(100% - 2 × gutter, 74rem)` dengan gutter `clamp(1.15rem, 0.7rem + 2.2vw, 2.75rem)`. Ritme vertikal bagian memakai token `--space-xl` (hingga 6rem) dan `--space-2xl` (hingga 8,5rem) untuk blok gelap. Header lengket setinggi 4,5rem (4,15rem di ponsel) dengan `scroll-padding-top`.

Titik ubah:
- **≤ 960px**: grid dua kolom (hero, cerita, sorotan menu, ajakan berkunjung, tentang, kontak, catatan pemesanan) menjadi satu kolom.
- **≤ 940px**: navigasi berubah menjadi tombol menu dengan panel dropdown; CTA header pindah ke dalam panel.
- **≤ 860px**: katalog produk menjadi satu kolom; footer menjadi dua kolom.
- **≤ 680px**: teaser galeri dan galeri menjadi satu kolom; fakta dan baris nilai menumpuk; panel audio satu kolom.
- **≤ 580px**: kartu produk menumpuk gambar di atas isi; tombol aksi penuh; footer satu kolom.

## Elevation & Depth

Kedalaman terutama dibangun lewat lapisan tonal: `paper-light` terangkat di atas `paper`, dan `espresso` menjadi bidang gelap yang dalam. Bayangan hanya muncul pada objek fisik jurnal — foto berbingkai, catatan tempel, tumpukan kertas formulir, dan kartu jam buka — serta pada state hover kartu produk. Bayangan selalu beroffset dan berblur lembut; tidak ada bayangan blok keras atau halo berwarna tanpa offset.

### Shadow Vocabulary
- **Photo** (`0 24px 48px -28px rgba(34, 22, 16, 0.55), 0 3px 10px rgba(34, 22, 16, 0.08)`): foto hero, foto sorotan, dan foto tentang.
- **Sheet** (`0 18px 36px -24px rgba(34, 22, 16, 0.4)`): catatan tempel hero, hover kartu produk, dan panel formulir.
- **Dark lift** (`0 28px 50px -25px rgba(0, 0, 0, 0.7)`): kartu jam buka di atas blok espresso.

## Shapes

Sudut bersifat tegas dan kecil: `3px` untuk tombol, input, dan tag; `6px` untuk kartu dan panel; `14px` untuk panel audio dan formulir. Lengkungan organik hanya dipakai pada bingkai foto — arch `999px 999px 10px 10px` untuk potret dan hero, lingkaran penuh untuk matahari terakota dan piringan audio. Stempel "Unggulan" dimiringkan -4° dan catatan tempel hero -2,5°/1,5° untuk membawa kesan kertas fisik. Tidak ada pil untuk tombol atau lencana.

## Components

### Buttons
- **Shape:** persegi tegas (`3px`), tinggi minimum 48px; varian kecil 40px.
- **Primary:** latar `terracotta`, teks `paper-light`, padding `0.95rem 1.45rem`; hover menjadi `terracotta-deep`.
- **Light:** latar `paper-light`, teks `espresso`, hover menjadi `caramel`.
- **Outline:** transparan dengan garis `line-strong`, teks `ink`, hover garis `ink` dengan latar tinta 5%.
- **Focus:** outline 2px `terracotta`/`terracotta-deep` dengan offset 3px; di atas espresso memakai `caramel`.
- **Link Arrow:** tautan teks bergaris bawah dengan panah SVG inline yang bergeser 4px saat hover.

### Chips (Filter Kategori)
- **Style:** tombol filter persegi (`3px`) dengan garis `line-strong`, tinggi minimum 44px, teks Karla 600 0,92rem.
- **State:** aktif memakai latar `ink` dan teks `paper-light`; `aria-pressed` disinkronkan dengan state visual.

### Cards / Containers
- **Product Card:** latar `paper-light`, garis 1px `line`, radius 6px, grid gambar–isi; hover mengangkat 4px dengan bayangan `sheet`. Kategori kecil, nama Besley, deskripsi, harga tabular, tautan pesan.
- **Visit Card:** lembar `paper-light` di atas espresso, diputar 1,5°, berisi jam buka besar dan alamat.
- **Form Panel:** permukaan `paper-light` dengan radius 14px dan bayangan `sheet`; fieldset preferensi di dalamnya bergaris putus-putus, bukan kartu bertumpuk.

### Inputs / Fields
- **Style:** latar `paper`, garis 1px `line-strong`, radius 3px, tinggi minimum 46px; placeholder `#6b594b` (5,5:1 di atas `paper`).
- **Focus:** outline 2px `terracotta`, border `terracotta-deep`.
- **Error:** border `danger`, latar `#fff9f4`, pesan galat 0,8rem di bawah field dengan `aria-live`.

### Navigation
- **Style:** header kertas lengket; tautan Karla 600 0,93rem dengan garis bawah terakota yang tumbuh dari kiri; halaman aktif memakai `aria-current="page"` dan warna `terracotta-deep`.
- **Mobile:** tombol 44px dengan tiga garis; panel dropdown kertas di bawah header, `aria-expanded`/`aria-controls`, menutup dengan Escape, klik tautan, klik di luar, atau saat layar melebar.

### Signature Components
- **Hero Note:** catatan tempel `paper-light` diputar -2,5° dengan selotip karamel dan garis putus-putus di atas harga; menampilkan menu unggulan sore.
- **Price Ledger:** daftar harga dengan garis putus-putus di antara nama dan harga, angka tabular, dan tag Unggulan.
- **Ticker Suasana:** pita espresso dengan teks italic Besley dan pemisah titik karamel; berhenti saat hover, punya tombol jeda yang bisa dijangkau keyboard, dan menghormati `prefers-reduced-motion`.
- **Audio Record Panel:** panel espresso dengan ilustrasi piringan hitam bergaris radial yang berputar selama audio diputar.

## Do's and Don'ts

### Do:
- **Do** pertahankan latar kertas `paper` dengan tekstur butir halus dan permukaan terangkat `paper-light`.
- **Do** pakai Besley untuk semua judul dan Karla untuk isi, label, tombol, dan kontrol.
- **Do** pakai italic terakota hanya untuk satu frasa penekanan dalam judul.
- **Do** jaga kontras teks minimal 4,5:1 (gunakan `terracotta-deep` untuk teks terakota di atas kertas).
- **Do** tampilkan state kosong, galat, sukses, dan fokus yang jelas pada setiap kontrol.
- **Do** hormati `prefers-reduced-motion`; matikan ticker, animasi hero, dan putaran piringan audio saat diminta.
- **Do** tempatkan aksi nyata di setiap halaman: lihat menu, WhatsApp, reservasi, atau petunjuk arah.

### Don't:
- **Don't** memakai gradasi neon ungu-biru, glassmorphism dekoratif, atau teks bergradasi.
- **Don't** menambah testimoni palsu, penghargaan, angka penjualan, atau harga yang tidak ada di `data/products.json`.
- **Don't** memakai emoji atau glyph Unicode sebagai ikon; gambar panah dan ikon sebagai SVG inline.
- **Don't** membuat tombol atau lencana berbentuk pil, atau sudut membulat seragam di semua elemen.
- **Don't** memakai bayangan blok keras, garis aksen satu sisi pada kotak membulat, atau kartu di dalam kartu.
- **Don't** menambah pustaka, framework, atau CDN eksternal; font sudah di-host sendiri di `assets/fonts/`.
- **Don't** mengubah jalur relatif `../` atau memindahkan berkas keluar dari `html/`, `css/`, `js/`, `data/`, `assets/`.
