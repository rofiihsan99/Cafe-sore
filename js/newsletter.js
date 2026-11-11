"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const NEWSLETTER_KEY = "kopi-nusa-newsletter-email";

  // Fungsi utilitas membaca data ringan dari storage
  function bacaNewsletterTerakhir() {
    try {
      const tersimpan = localStorage.getItem(NEWSLETTER_KEY);
      return tersimpan ? JSON.parse(tersimpan) : null;
    } catch (error) {
      console.warn("Gagal membaca preferensi newsletter.", error);
      localStorage.removeItem(NEWSLETTER_KEY);
      return null;
    }
  }

  // Inisialisasi agar tak crash
  const dataNewsletter = bacaNewsletterTerakhir();
  if (dataNewsletter) {
    console.log("Newsletter terdaftar secara lokal:", dataNewsletter.email);
  }
});