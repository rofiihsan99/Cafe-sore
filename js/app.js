"use strict";

// Navigasi mobile, animasi gulir, lightbox galeri, dan pemutar cerita.
document.addEventListener("DOMContentLoaded", () => {
  // Navigasi mobile
  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.querySelector("#site-nav");

  function setNav(open) {
    if (!navToggle || !siteNav) return;
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
    siteNav.classList.toggle("is-open", open);
  }

  if (header && navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      setNav(navToggle.getAttribute("aria-expanded") !== "true");
    });

    siteNav.addEventListener("click", (event) => {
      if (event.target.closest("a")) setNav(false);
    });

    document.addEventListener("click", (event) => {
      if (navToggle.getAttribute("aria-expanded") === "true" && !header.contains(event.target)) {
        setNav(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
        setNav(false);
        navToggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 940) setNav(false);
    });
  }

  // Tombol jeda ticker suasana
  const tickerBar = document.querySelector(".ticker-bar");
  const tickerToggle = document.querySelector(".ticker-toggle");
  if (tickerBar && tickerToggle) {
    tickerToggle.addEventListener("click", () => {
      const paused = tickerBar.classList.toggle("is-paused");
      tickerToggle.setAttribute("aria-pressed", String(paused));
    });
  }

  // Tahun berjalan di footer
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  // Lightbox galeri
  const lightbox = document.querySelector("#lightbox");
  if (lightbox && typeof lightbox.showModal === "function") {
    const lightboxImg = lightbox.querySelector("#lightbox-img");
    const lightboxCaption = lightbox.querySelector("#lightbox-caption");
    const closeBtn = lightbox.querySelector(".lightbox-close");
    let lastTrigger = null;

    document.querySelectorAll(".shot-open").forEach((button) => {
      button.addEventListener("click", () => {
        const sourceImg = button.querySelector("img");
        lastTrigger = button;
        if (lightboxImg) {
          lightboxImg.src = button.dataset.full || (sourceImg ? sourceImg.src : "");
          lightboxImg.alt = sourceImg ? sourceImg.alt : "";
        }
        if (lightboxCaption) lightboxCaption.textContent = button.dataset.caption || "";
        lightbox.showModal();
        if (closeBtn) closeBtn.focus();
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", () => lightbox.close());
    }

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) lightbox.close();
    });

    lightbox.addEventListener("close", () => {
      if (lastTrigger) lastTrigger.focus();
    });
  }

  // Piringan berputar selama audio diputar
  document.querySelectorAll("audio[data-story]").forEach((audio) => {
    const panel = audio.closest(".audio-panel");
    if (!panel) return;
    const sync = () => panel.classList.toggle("is-playing", !audio.paused && !audio.ended);
    audio.addEventListener("play", sync);
    audio.addEventListener("pause", sync);
    audio.addEventListener("ended", sync);
  });
});
