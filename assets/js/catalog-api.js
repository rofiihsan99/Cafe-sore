"use strict";

// Katalog menu: memuat assets/data/products.json, filter kategori, dan tautan pesan WhatsApp.
document.addEventListener("DOMContentLoaded", () => {
  const DATA_URL = "assets/data/products.json";
  const ASSET_BASE = "../";
  const WA_NUMBER = "6281157551964";

  const catalogStatus = document.querySelector("#catalog-status");
  const produkGrid = document.querySelector("#produk-dinamis");
  const produkUnggulan = document.querySelector("#produk-unggulan");
  const filterButtons = document.querySelectorAll("[data-filter]");

  if (!produkGrid) return;

  // Cadangan agar katalog tetap tampil saat fetch diblokir (mis. dibuka lewat file://).
  const FALLBACK_PRODUCTS = [
    {
      id: "kopi-susu-sore",
      name: "Kopi Susu Sore",
      category: "Kopi",
      price: 15000,
      stock: 12,
      featured: true,
      description: "Kopi susu dingin dengan espresso lokal dan gula aren, cocok diminum sore hari.",
      image: "assets/images/kopi-susu.jpeg",
      alt: "Segelas kopi susu dingin dengan es batu dan lapisan gula aren di Cafe Sore"
    },
    {
      id: "americano-senja",
      name: "Americano Senja",
      category: "Kopi",
      price: 12000,
      stock: 4,
      featured: false,
      description: "Americano dengan pilihan panas atau dingin, rasa kopi kuat dan menyegarkan.",
      image: "assets/images/americano.jpeg",
      alt: "Segelas Americano Senja berisi kopi hitam dan es batu di meja yang terkena cahaya sore"
    },
    {
      id: "matcha-latte-sore",
      name: "Matcha Latte Sore",
      category: "Non-Kopi",
      price: 18000,
      stock: 0,
      featured: false,
      description: "Matcha latte lembut dengan susu segar, pilihan non-kopi favorit pengunjung.",
      image: "assets/images/matcha-latte.jpeg",
      alt: "Matcha latte dingin berlapis susu segar dengan es batu dan mangkuk matcha"
    },
    {
      id: "roti-bakar-sore",
      name: "Roti Bakar Sore",
      category: "Snack",
      price: 12000,
      stock: 8,
      featured: true,
      description: "Roti bakar hangat dengan isian cokelat keju yang lumer.",
      image: "assets/images/Roti-bakar.jpeg",
      alt: "Roti bakar hangat dengan cokelat lumer dan keju parut di atas piring putih"
    }
  ];

  const ARROW_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  const rupiahFormatter = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  });

  let products = [];
  let activeCategory = "Semua";

  function formatRupiah(value) {
    return rupiahFormatter.format(value);
  }

  function setStatus(message, isError = false) {
    if (!catalogStatus) return;
    catalogStatus.textContent = message;
    catalogStatus.classList.toggle("is-error", isError);
  }

  function statusStok(stock) {
    if (stock <= 0) return { label: "Habis", modifier: "stock--out", out: true };
    if (stock <= 5) return { label: `Stok terbatas · ${stock}`, modifier: "stock--low", out: false };
    return { label: `Tersedia · ${stock}`, modifier: "stock--ok", out: false };
  }

  function waLinkFor(product) {
    const text = `Halo Cafe Sore, saya mau pesan ${product.name} (${formatRupiah(product.price)}). Apakah hari ini tersedia?`;
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
  }

  function buatKartuProduk(product) {
    const stock = statusStok(Number(product.stock) || 0);

    const card = document.createElement("article");
    card.className = `product-card${stock.out ? " is-out" : ""}`;

    const media = document.createElement("figure");
    media.className = "product-media";

    const image = document.createElement("img");
    image.src = ASSET_BASE + product.image;
    image.alt = product.alt || `${product.name}, menu Cafe Sore`;
    image.loading = "lazy";
    image.decoding = "async";
    media.append(image);

    if (product.featured) {
      const badge = document.createElement("span");
      badge.className = "tag";
      badge.textContent = "Unggulan";
      media.append(badge);
    }

    const body = document.createElement("div");
    body.className = "product-body";

    const meta = document.createElement("div");
    meta.className = "product-meta";

    const category = document.createElement("span");
    category.className = "product-category";
    category.textContent = product.category;

    const stockBadge = document.createElement("span");
    stockBadge.className = `stock ${stock.modifier}`;
    stockBadge.textContent = stock.label;

    meta.append(category, stockBadge);

    const title = document.createElement("h3");
    title.textContent = product.name;

    const description = document.createElement("p");
    description.className = "product-desc";
    description.textContent = product.description;

    const foot = document.createElement("div");
    foot.className = "product-foot";

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = formatRupiah(product.price);

    const cta = document.createElement("a");
    cta.className = "product-cta";
    cta.href = waLinkFor(product);
    cta.target = "_blank";
    cta.rel = "noopener";
    cta.setAttribute("aria-label", `${stock.out ? "Tanya stok" : "Pesan"} ${product.name} lewat WhatsApp`);
    cta.append(stock.out ? "Tanya stok" : "Pesan");
    const icon = document.createElement("span");
    icon.setAttribute("aria-hidden", "true");
    icon.innerHTML = ARROW_SVG;
    cta.append(icon);

    foot.append(price, cta);
    body.append(meta, title, description, foot);
    card.append(media, body);
    return card;
  }

  function buatEmptyState(category) {
    const wrap = document.createElement("div");
    wrap.className = "empty-state";

    const title = document.createElement("h3");
    const text = document.createElement("p");
    const link = document.createElement("a");
    link.className = "btn btn--outline btn--small";

    if (category === "Bundling") {
      title.textContent = "Paket bundling sedang disiapkan.";
      text.textContent = "Untuk paket kantor, acara, atau kemitraan, ceritakan kebutuhanmu lewat WhatsApp agar kami bantu susunkan.";
      link.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Halo Cafe Sore, saya ingin bertanya tentang paket bundling dan acara.")}`;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "Tanya paket via WhatsApp";
    } else {
      title.textContent = `Belum ada menu ${category.toLowerCase()} hari ini.`;
      text.textContent = "Coba lihat kategori lain, atau tanyakan ketersediaan terbaru lewat halaman kontak.";
      link.href = "kontak.html#form";
      link.textContent = "Tanya lewat halaman kontak";
    }

    wrap.append(title, text, link);
    return wrap;
  }

  function renderFeaturedLine() {
    if (!produkUnggulan) return;
    const unggulan = products.filter((item) => item.featured).map((item) => item.name);
    if (unggulan.length === 0) {
      produkUnggulan.textContent = "Belum ada menu unggulan hari ini.";
      return;
    }
    const list = unggulan.length === 1 ? unggulan[0] : `${unggulan.slice(0, -1).join(", ")} dan ${unggulan[unggulan.length - 1]}`;
    produkUnggulan.textContent = `Unggulan sore ini: ${list}.`;
  }

  function renderProducts(items) {
    produkGrid.replaceChildren();

    if (items.length === 0) {
      produkGrid.append(buatEmptyState(activeCategory));
      setStatus(
        activeCategory === "Semua"
          ? "Belum ada menu yang bisa ditampilkan."
          : `Belum ada menu untuk kategori ${activeCategory}.`
      );
      return;
    }

    const fragment = document.createDocumentFragment();
    items.forEach((item) => fragment.append(buatKartuProduk(item)));
    produkGrid.append(fragment);

    setStatus(
      activeCategory === "Semua"
        ? `${items.length} menu ditampilkan.`
        : `${items.length} menu ditampilkan untuk kategori ${activeCategory}.`
    );
  }

  function applyFilter(category) {
    activeCategory = category;
    filterButtons.forEach((button) => {
      const isActive = button.dataset.filter === category;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    const filtered =
      category === "Semua" ? products : products.filter((item) => item.category === category);
    renderProducts(filtered);
  }

  async function loadProducts() {
    setStatus("Memuat menu…");
    let data = null;

    if (window.location.protocol === "file:") {
      data = FALLBACK_PRODUCTS;
    } else {
      try {
        const response = await fetch(DATA_URL);
        if (!response.ok) throw new Error("Gagal memuat data menu.");
        const json = await response.json();
        if (!Array.isArray(json)) throw new Error("Format data menu tidak valid.");
        data = json;
      } catch {
        data = FALLBACK_PRODUCTS;
      }
    }

    products = data;
    renderFeaturedLine();
    applyFilter("Semua");
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => applyFilter(button.dataset.filter));
  });

  loadProducts();
});
