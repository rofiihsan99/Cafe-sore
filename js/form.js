"use strict";

document.addEventListener("DOMContentLoaded", () => {
  // 1. Selector DOM Utama 
  const form = document.querySelector("#form-kontak");
  const previewBox = document.querySelector("#panel-preview");
  const previewText = document.querySelector("#preview-form");
  const formFeedback = document.querySelector("#form-feedback");
  const btnSimpanPref = document.querySelector("#btn-simpan-pref");
  const btnHapusPref = document.querySelector("#btn-hapus-pref");
  const statusPref = document.querySelector("#status-pref");

  // Guard condition tak eror
  if (!form) return;

  const fieldIds = ["nama", "email", "telepon", "paket", "pesan", "setuju"];
  const fields = fieldIds.map((id) => document.querySelector(`#${id}`)).filter(Boolean);
  const topikInputs = document.querySelectorAll('input[name="topik"]');
  const topikError = document.querySelector("#topik-error");

  const STORAGE_KEY = "cafe-sore-preferensi-kontak";
  
  // 2. Helper Pesan Error
  function getFieldError(field) {
    const validity = field.validity;
    if (validity.valueMissing) return "Bagian ini wajib diisi.";
    if (validity.typeMismatch) return "Format data belum sesuai.";
    if (validity.tooShort) return `Isi minimal ${field.minLength} karakter.`;
    if (validity.patternMismatch) return "Format nomor belum sesuai (contoh: 086619668603).";
    return "";
  }

  function tampilkanError(field, pesan) {
    const errorEl = document.querySelector(`#${field.id}-error`);
    field.setCustomValidity(pesan);
    field.setAttribute("aria-invalid", pesan ? "true" : "false");
    if (errorEl) {
      errorEl.textContent = pesan;
    }
  }

  function validasiField(field) {
    field.setCustomValidity("");
    const pesan = getFieldError(field);
    tampilkanError(field, pesan);
    return pesan === "";
  }

  function validasiTopik() {
    const adaPilihan = Array.from(topikInputs).some((input) => input.checked);
    if (!adaPilihan) {
      if (topikError) topikError.textContent = "Silakan pilih salah satu topik pertanyaan.";
      return false;
    }
    if (topikError) topikError.textContent = "";
    return true;
  }

  // 3. Real-time Feedback 
  fields.forEach((field) => {
    field.addEventListener("blur", () => validasiField(field));
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") {
        validasiField(field);
      }
    });
  });

  topikInputs.forEach((input) => {
    input.addEventListener("change", () => validasiTopik());
  });

  // 4. Preview Data Terkirim
  function tampilkanPreview() {
    const data = new FormData(form);

    // Ambil nilai checkbox waktu kontak 
    const waktuKontakChecked = Array.from(document.querySelectorAll('input[name="waktu_kontak"]:checked'))
      .map((el) => el.nextElementSibling ? el.nextElementSibling.textContent.trim() : el.value)
      .join(", ");

    const textPreview = [
      `Nama         : ${data.get("nama")}`,
      `Email        : ${data.get("email")}`,
      `Telepon      : ${data.get("telepon") || "-"}`,
      `Paket        : ${data.get("paket")}`,
      `Topik        : ${data.get("topik") || "-"}`,
      `Waktu Kontak : ${waktuKontakChecked || "-"}`,
      `Pesan        : ${data.get("pesan")}`
    ].join("\n");

    if (previewText && previewBox) {
      previewText.textContent = textPreview;
      previewBox.style.display = "block";
    }

    if (formFeedback) {
      formFeedback.textContent = "Form valid. Pesan berhasil terkirim dan preview dibuat.";
      formFeedback.classList.add("success");
    }
  }

  // 5. Form Submit Handler
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const semuaValid = fields.every((field) => validasiField(field));
    const topikValid = validasiTopik();

    // Jika form TIDAK VALID
    if (!semuaValid || !topikValid || !form.checkValidity()) {
      if (formFeedback) {
        formFeedback.textContent = "Periksa kembali bagian yang ditandai merah di bawah.";
        formFeedback.classList.remove("success");
      }
      if (previewBox) previewBox.style.display = "none";

      form.reportValidity();

      // Focus Management
      const invalidField = form.querySelector(":invalid");
      if (invalidField) {
        invalidField.focus();
      }
      return;
    }

    // Jika SEMUA VALID
    tampilkanPreview();
    simpanPreferensi();
  });

  // 6. localStorage, json
  function simpanPreferensi() {
    const paketSelect = document.querySelector("#paket");
    const topikTerpilih = document.querySelector('input[name="topik"]:checked');
    const paket = paketSelect ? paketSelect.value.trim() : "";
    const topik = topikTerpilih ? topikTerpilih.value.trim() : "";

    // Jangan simpan objek kosong
    if (!paket && !topik) {
      if (statusPref) {
        statusPref.textContent = "Pilih paket atau topik terlebih dahulu sebelum menyimpan preferensi.";
        statusPref.classList.add("is-warning");
      }
      return;
    }

    const preferensi = {
      paket,
      topik,
      updatedAt: new Date().toISOString()
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(preferensi));
      if (statusPref) {
        statusPref.textContent = "Preferensi paket & topik berhasil disimpan secara lokal.";
        statusPref.classList.remove("is-warning");
      }
    } catch (error) {
      console.warn("Gagal menyimpan preferensi ke localStorage:", error);
      if (statusPref) {
        statusPref.textContent = "Preferensi gagal disimpan. Penyimpanan lokal mungkin tidak tersedia.";
        statusPref.classList.add("is-warning");
      }
    }
  }

  function muatPreferensi() {
    try {
      const tersimpan = localStorage.getItem(STORAGE_KEY);
      if (!tersimpan) return;

      const preferensi = JSON.parse(tersimpan);

      if (preferensi.paket) {
        const paketSelect = document.querySelector("#paket");
        if (paketSelect) paketSelect.value = preferensi.paket;
      }

      if (preferensi.topik) {
        const topikRadio = document.querySelector(`input[name="topik"][value="${preferensi.topik}"]`);
        if (topikRadio) topikRadio.checked = true;
      }

      if (statusPref) {
        statusPref.textContent = `Preferensi lokal dimuat (Terakhir diperbarui: ${new Date(preferensi.updatedAt).toLocaleTimeString("id-ID")}).`;
        statusPref.classList.remove("is-warning");
      }
    } catch (error) {
      console.warn("Data preferensi tidak valid atau rusak, menghapus dari storage.", error);
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  function hapusPreferensi() {
    localStorage.removeItem(STORAGE_KEY);
    const paketSelect = document.querySelector("#paket");
    if (paketSelect) paketSelect.value = "";
    topikInputs.forEach((r) => (r.checked = false));
    if (statusPref) {
      statusPref.textContent = "Preferensi lokal telah dihapus.";
      statusPref.classList.remove("is-warning");
    }
  }

  // Event listener tombol preferensi lokal
  if (btnSimpanPref) {
    btnSimpanPref.addEventListener("click", () => {
      simpanPreferensi();
    });
  }

  if (btnHapusPref) {
    btnHapusPref.addEventListener("click", () => {
      hapusPreferensi();
    });
  }

  // Muat preferensi saat halaman awal terbuka
  muatPreferensi();
});