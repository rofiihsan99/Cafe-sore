"use strict";

// Formulir kontak: validasi, ringkasan pesan, tautan WhatsApp, dan preferensi lokal.
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#form-kontak");
  if (!form) return;

  const WA_NUMBER = "6281578019664";
  const STORAGE_KEY = "cafe-sore-preferensi-kontak";

  const previewPanel = document.querySelector("#panel-preview");
  const previewList = document.querySelector("#preview-form");
  const formFeedback = document.querySelector("#form-feedback");
  const waLink = document.querySelector("#wa-link");
  const paketSelect = document.querySelector("#paket");
  const btnSimpanPref = document.querySelector("#btn-simpan-pref");
  const btnHapusPref = document.querySelector("#btn-hapus-pref");
  const statusPref = document.querySelector("#status-pref");
  const topikInputs = Array.from(form.querySelectorAll('input[name="topik"]'));
  const topikFieldset = topikInputs.length ? topikInputs[0].closest("fieldset") : null;
  const topikError = document.querySelector("#topik-error");

  const fieldIds = ["nama", "email", "telepon", "paket", "pesan", "setuju"];
  const fields = fieldIds.map((id) => document.querySelector(`#${id}`)).filter(Boolean);

  const TOPIK_LABELS = {
    produk: "Ketersediaan menu",
    reservasi: "Reservasi tempat atau acara",
    kerjasama: "Kerja sama UMKM & kemitraan"
  };

  function getFieldError(field) {
    const validity = field.validity;
    if (field.id === "setuju" && validity.valueMissing) {
      return "Centang pernyataan ini untuk melanjutkan.";
    }
    if (validity.valueMissing) return "Bagian ini wajib diisi.";
    if (validity.typeMismatch) return "Format email belum benar. Contoh: nama@email.com.";
    if (validity.tooShort) return `Isi minimal ${field.minLength} karakter.`;
    if (validity.patternMismatch) return "Gunakan format 08xxxxxxxxxx, misalnya 081234567890.";
    return "";
  }

  function validateField(field) {
    field.setCustomValidity("");
    const message = getFieldError(field);
    field.setCustomValidity(message);

    const errorEl = document.querySelector(`#${field.id}-error`);
    if (message) {
      field.setAttribute("aria-invalid", "true");
    } else {
      field.removeAttribute("aria-invalid");
    }
    if (errorEl) errorEl.textContent = message;
    return message === "";
  }

  function validateTopik() {
    const chosen = topikInputs.some((input) => input.checked);
    if (topikFieldset) {
      if (chosen) topikFieldset.removeAttribute("aria-invalid");
      else topikFieldset.setAttribute("aria-invalid", "true");
    }
    if (topikError) {
      topikError.textContent = chosen ? "" : "Pilih salah satu topik pertanyaan.";
    }
    return chosen;
  }

  function setFeedback(message, success = false) {
    if (!formFeedback) return;
    formFeedback.textContent = message;
    formFeedback.classList.toggle("success", success);
  }

  // Validasi saat pengguna meninggalkan kolom atau memperbaiki isian
  fields.forEach((field) => {
    const isSelectOrCheckbox = field.tagName === "SELECT" || field.type === "checkbox";

    field.addEventListener("blur", () => {
      if (isSelectOrCheckbox || field.value.trim() !== "" || field.getAttribute("aria-invalid") === "true") {
        validateField(field);
      }
    });

    field.addEventListener(isSelectOrCheckbox ? "change" : "input", () => {
      if (field.getAttribute("aria-invalid") === "true") validateField(field);
    });
  });

  topikInputs.forEach((input) => {
    input.addEventListener("change", () => {
      if (topikFieldset && topikFieldset.getAttribute("aria-invalid") === "true") validateTopik();
    });
  });

  function setPrefStatus(message, warning = false) {
    if (!statusPref) return;
    statusPref.textContent = message;
    statusPref.classList.toggle("is-warning", warning);
  }

  function simpanPreferensi() {
    const topikTerpilih = topikInputs.find((input) => input.checked);
    const paket = paketSelect ? paketSelect.value : "";
    const topik = topikTerpilih ? topikTerpilih.value : "";

    if (!paket && !topik) {
      setPrefStatus("Pilih paket atau topik dulu sebelum menyimpan pilihan.", true);
      return;
    }

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ paket, topik, updatedAt: new Date().toISOString() })
      );
      setPrefStatus("Pilihan paket dan topik tersimpan di perangkat ini.");
    } catch {
      setPrefStatus("Pilihan gagal disimpan. Penyimpanan lokal mungkin dibatasi peramban.", true);
    }
  }

  function muatPreferensi() {
    let tersimpan = null;
    try {
      tersimpan = localStorage.getItem(STORAGE_KEY);
    } catch {
      return;
    }
    if (!tersimpan) return;

    try {
      const preferensi = JSON.parse(tersimpan);
      if (preferensi.paket && paketSelect) paketSelect.value = preferensi.paket;
      if (preferensi.topik) {
        const radio = topikInputs.find((input) => input.value === preferensi.topik);
        if (radio) radio.checked = true;
      }

      let waktu = "";
      if (preferensi.updatedAt) {
        const tanggal = new Date(preferensi.updatedAt);
        if (!Number.isNaN(tanggal.getTime())) {
          waktu = tanggal.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
        }
      }
      setPrefStatus(
        waktu
          ? `Pilihan tersimpan dimuat (disimpan pukul ${waktu}).`
          : "Pilihan tersimpan dimuat."
      );
    } catch {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        /* penyimpanan tidak tersedia */
      }
    }
  }

  function hapusPreferensi() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* penyimpanan tidak tersedia */
    }
    if (paketSelect) paketSelect.value = "";
    topikInputs.forEach((input) => {
      input.checked = false;
    });
    if (topikFieldset) topikFieldset.removeAttribute("aria-invalid");
    if (topikError) topikError.textContent = "";
    setPrefStatus("Pilihan yang tersimpan sudah dihapus.");
  }

  if (btnSimpanPref) btnSimpanPref.addEventListener("click", simpanPreferensi);
  if (btnHapusPref) btnHapusPref.addEventListener("click", hapusPreferensi);

  function showPreview() {
    const data = new FormData(form);
    const paketText =
      paketSelect && paketSelect.selectedOptions[0]
        ? paketSelect.selectedOptions[0].textContent
        : String(data.get("paket") || "");
    const topikValue = String(data.get("topik") || "");
    const topikText = TOPIK_LABELS[topikValue] || topikValue;
    const telepon = String(data.get("telepon") || "");

    const rows = [
      ["Nama", data.get("nama")],
      ["Email", data.get("email")],
      ["WhatsApp", telepon || "-"],
      ["Paket", paketText],
      ["Topik", topikText],
      ["Pesan", data.get("pesan")]
    ];

    if (previewList) {
      previewList.replaceChildren();
      rows.forEach(([label, value]) => {
        const row = document.createElement("div");
        if (label === "Pesan") row.classList.add("preview-message");
        const dt = document.createElement("dt");
        dt.textContent = label;
        const dd = document.createElement("dd");
        dd.textContent = String(value || "");
        row.append(dt, dd);
        previewList.append(row);
      });
    }

    if (waLink) {
      const lines = [
        "Halo Cafe Sore, saya ingin mengirim pesan.",
        "",
        `Nama: ${data.get("nama")}`,
        `Email: ${data.get("email")}`,
        telepon ? `WhatsApp: ${telepon}` : null,
        `Paket: ${paketText}`,
        `Topik: ${topikText}`,
        "",
        `Pesan: ${data.get("pesan")}`
      ].filter(Boolean);
      waLink.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    }

    if (previewPanel) {
      previewPanel.hidden = false;
      previewPanel.focus({ preventScroll: true });
      previewPanel.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "nearest"
      });
    }

    setFeedback("Pesan sudah siap. Periksa ringkasannya, lalu lanjutkan ke WhatsApp.", true);
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const fieldsValid = fields.map((field) => validateField(field)).every(Boolean);
    const topikValid = validateTopik();

    if (!fieldsValid || !topikValid) {
      setFeedback("Ada bagian yang perlu diperbaiki. Periksa kolom yang ditandai.");
      if (previewPanel) previewPanel.hidden = true;

      const firstInvalid = Array.from(form.querySelectorAll("input, select, textarea")).find((el) => {
        if (el.getAttribute("aria-invalid") === "true") return true;
        return !topikValid && el.name === "topik";
      });
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    showPreview();
  });

  muatPreferensi();
});
