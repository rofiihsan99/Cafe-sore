"use strict";

// 1. Data Produk UMKM Cafe Sore 
const produkUmkm = [
  { nama: "Kopi Susu Sore", kategori: "Kopi", harga: 15000, stok: 12, unggulan: true },
  { nama: "Americano Senja", kategori: "Kopi", harga: 12000, stok: 4, unggulan: false },
  { nama: "Matcha Latte Sore", kategori: "Non-Kopi", harga: 18000, stok: 0, unggulan: false },
  { nama: "Roti Bakar Sore", kategori: "Snack", harga: 12000, stok: 8, unggulan: true }
];

// 2. Helper Functions
function formatRupiah(nilai) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(nilai);
}

function statusStok(stok) {
  if (stok <= 0) {
    return { label: "Habis", className: "empty" };
  }
  if (stok <= 5) {
    return { label: "Stok terbatas", className: "warning" };
  }
  return { label: "Tersedia", className: "available" };
}

function labelKategori(kategori) {
  switch (kategori) {
    case "Kopi":
      return "Kopi Pilihan";
    case "Non-Kopi":
      return "Minuman Segar";
    case "Snack":
      return "Camilan Teman Kopi";
    default:
      return "Menu UMKM";
  }
}

// 3. DOM Selection 
const produkGrid = document.querySelector("#produk-dinamis") || document.querySelector("#produk-grid");
const produkStatus = document.querySelector("#produk-ringkasan") || document.querySelector("#produk-status");
const produkUnggulanEl = document.querySelector("#produk-unggulan");
const tombolFilter = document.querySelectorAll("[data-filter]");

// 4. Function Pembuat Elemen DOM Produk 
function buatElemenProduk(produk) {
  const card = document.createElement("article");
  card.classList.add("product-card", "js-product-card");

  if (produk.unggulan) {
    const badge = document.createElement("span");
    badge.classList.add("badge-featured");
    badge.textContent = "Unggulan";
    card.append(badge);
  }

  const title = document.createElement("h3");
  title.textContent = produk.nama;

  const category = document.createElement("p");
  category.classList.add("category-note");
  category.textContent = labelKategori(produk.kategori);

  const price = document.createElement("p");
  price.classList.add("price");
  price.textContent = formatRupiah(produk.harga);

  const stock = document.createElement("span");
  const status = statusStok(produk.stok);
  stock.classList.add("stock-badge");
  if (status.className) {
    stock.classList.add(status.className);
  }
  stock.textContent = status.label;

  // Tombol Sembunyikan u/ remove
  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.textContent = "Sembunyikan";
  removeButton.classList.add("ghost-button");
  removeButton.addEventListener("click", () => {
    card.remove();
    if (produkStatus) {
      produkStatus.textContent = "Satu kartu disembunyikan dari tampilan sementara.";
    }
  });

  card.append(title, category, price, stock, removeButton);
  return card;
}

// 5. Function Pembuat Empty State 
function buatEmptyState(kategori) {
  const empty = document.createElement("p");
  empty.classList.add("empty-state");
  empty.textContent = `Belum ada produk pada kategori ${kategori}.`;
  return empty;
}

// 6. Function Utama Rendering Data 
function renderProduk(kategoriAktif = "Semua") {
  // Guard condition DOM
  if (!produkGrid || !produkStatus) {
    console.warn("Target render produk tidak ditemukan di halaman ini.");
    return;
  }

  // Filter Data Produk
  const produkTampil = kategoriAktif === "Semua"
    ? produkUmkm
    : produkUmkm.filter((produk) => produk.kategori === kategoriAktif);

  // Kosongkan container lama agar kartu tidak double
  produkGrid.replaceChildren();

  // Cek Empty State, Jika hasil filter 0
  if (produkTampil.length === 0) {
    produkGrid.append(buatEmptyState(kategoriAktif));
    produkStatus.textContent = `0 produk ditemukan untuk kategori ${kategoriAktif}.`;
    return;
  }

  // Render Setiap Produk ke DOM
  produkTampil.forEach((produk) => {
    produkGrid.append(buatElemenProduk(produk));
  });

  // Update Status Teks
  produkStatus.textContent = `${produkTampil.length} produk ditampilkan (Kategori: ${kategoriAktif}).`;

  // Update Produk Unggulan
  if (produkUnggulanEl) {
    const unggulan = produkUmkm.find((p) => p.unggulan);
    produkUnggulanEl.textContent = unggulan
      ? `Produk unggulan: ${unggulan.nama}`
      : "Belum ada produk unggulan.";
  }
}

// 7. Event Listener Tombol Filter (P11: addEventListener & classList)
tombolFilter.forEach((tombol) => {
  tombol.addEventListener("click", (event) => {
    const tombolAktif = event.currentTarget;
    const kategori = tombolAktif.dataset.filter;

    // Reset class is-active
    tombolFilter.forEach((item) => item.classList.remove("is-active"));
    tombolAktif.classList.add("is-active");

    // Render ulang katalog
    renderProduk(kategori);
  });
});

// Run awal saat DOM siap
document.addEventListener("DOMContentLoaded", () => {
  renderProduk("Semua");
});