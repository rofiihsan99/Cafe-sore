"use strict";
// Fetch API & JSON
const DATA_URL = "data/products.json";

const catalogStatus = document.querySelector("#catalog-status");
const produkGrid = document.querySelector("#produk-dinamis");
const produkRingkasan = document.querySelector("#produk-ringkasan");
const produkUnggulan = document.querySelector("#produk-unggulan");
const filterButtons = document.querySelectorAll("[data-filter]");

let products = [];
let activeCategory = "Semua";

const rupiahFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0
});

function formatRupiah(value) {
  return rupiahFormatter.format(value);
}

function setStatus(state, message) {
  if (!catalogStatus) return;

  catalogStatus.classList.remove("loading", "success", "empty", "error");
  catalogStatus.classList.add(state);
  catalogStatus.textContent = message;
}

function buatKartuProduk(product) {
  const card = document.createElement("article");
  card.classList.add("product-card", "js-product-card");

  if (product.featured) {
    const badge = document.createElement("span");
    badge.classList.add("badge-featured");
    badge.textContent = "Unggulan";
    card.append(badge);
  }

  const image = document.createElement("img");
  image.classList.add("product-image");
  image.src = product.image;
  image.alt = product.name;
  image.loading = "lazy";

  const title = document.createElement("h3");
  title.textContent = product.name;

  const category = document.createElement("p");
  category.classList.add("category-note");
  category.textContent = product.category;

  const price = document.createElement("p");
  price.classList.add("price");
  price.textContent = formatRupiah(product.price);

  const description = document.createElement("p");
  description.classList.add("product-description");
  description.textContent = product.description;

  const stock = document.createElement("span");
  stock.classList.add("stock-badge");
  if (product.stock === 0) {
    stock.classList.add("out-of-stock");
    stock.textContent = "Stok Habis";
  } else {
    stock.textContent = `Stok: ${product.stock}`;
  }

  card.append(image, title, category, price, description, stock);
  return card;
}

function tampilkanUnggulan(items) {
  if (!produkUnggulan) return;

  const unggulan = items.filter((item) => item.featured === true);

  if (unggulan.length === 0) {
    produkUnggulan.textContent = "Belum ada produk unggulan.";
    return;
  }

  produkUnggulan.textContent = `Produk unggulan: ${unggulan
    .map((item) => item.name)
    .join(", ")}`;
}

function renderProducts(items) {
  if (!produkGrid) return;

  produkGrid.replaceChildren();

  if (items.length === 0) {
    const empty = document.createElement("p");
    empty.classList.add("empty-state");
    empty.textContent = "Belum ada produk yang sesuai dengan kategori ini.";
    produkGrid.append(empty);

    if (produkRingkasan) {
      produkRingkasan.textContent = "0 produk ditemukan.";
    }
    return;
  }

  items.forEach((item) => {
    produkGrid.append(buatKartuProduk(item));
  });

  if (produkRingkasan) {
    produkRingkasan.textContent =
      activeCategory === "Semua"
        ? `${items.length} produk ditemukan.`
        : `${items.length} produk ditemukan pada kategori ${activeCategory}.`;
  }
}

function updateFilterButtons(category) {
  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === category;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function applyFilter(category) {
  activeCategory = category;
  updateFilterButtons(category);

  const filtered =
    category === "Semua"
      ? products
      : products.filter((item) => item.category === category);

  renderProducts(filtered);

  if (filtered.length === 0) {
    setStatus("empty", `Tidak ada produk untuk kategori ${category}.`);
  } else {
    setStatus("success", `${filtered.length} produk ditampilkan.`);
  }
}

async function loadProducts() {
  setStatus("loading", "Memuat data produk...");

  if (produkRingkasan) {
    produkRingkasan.textContent = "Menunggu data produk.";
  }
  if (produkGrid) {
    produkGrid.replaceChildren();
  }

  try {
    const response = await fetch(DATA_URL);

    if (!response.ok) {
      throw new Error(`HTTP status ${response.status}`);
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      throw new Error("Format data produk tidak valid.");
    }

    products = data;
    tampilkanUnggulan(products);
    activeCategory = "Semua";
    updateFilterButtons("Semua");
    renderProducts(products);
    setStatus("success", `${products.length} produk berhasil dimuat.`);
  } catch (error) {
    products = [];

    if (produkRingkasan) {
      produkRingkasan.textContent = "0 produk ditemukan.";
    }
    if (produkUnggulan) {
      produkUnggulan.textContent = "Produk unggulan belum tersedia.";
    }

    renderProducts([]);
    setStatus("error", `Gagal memuat produk: ${error.message}`);
    console.warn("Gagal memuat produk:", error);
  }
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => applyFilter(button.dataset.filter));
});

loadProducts();
