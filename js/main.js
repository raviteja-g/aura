document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initScrollReveal();
  updateCartBadge();
  highlightActiveNav();
});

function initNavbar() {
  const navbar = document.querySelector(".navbar");
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");
  const navOverlay = document.querySelector(".nav-overlay");

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      hamburger.classList.toggle("active", isOpen);
      hamburger.setAttribute("aria-expanded", isOpen);
      if (navOverlay) navOverlay.classList.toggle("show", isOpen);
      document.body.style.overflow = isOpen ? "hidden" : "";
    });
  }

  if (navOverlay) {
    navOverlay.addEventListener("click", closeMenu);
  }

  document.querySelectorAll(".nav-menu a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  function closeMenu() {
    if (navMenu) navMenu.classList.remove("open");
    if (hamburger) { hamburger.classList.remove("active"); hamburger.setAttribute("aria-expanded", false); }
    if (navOverlay) navOverlay.classList.remove("show");
    document.body.style.overflow = "";
  }

  if (navbar) {
    window.addEventListener("scroll", () => {
      navbar.classList.toggle("scrolled", window.scrollY > 20);
    }, { passive: true });
  }
}

function initScrollReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });

  els.forEach(el => observer.observe(el));
}

function highlightActiveNav() {
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-menu a").forEach(a => {
    const href = a.getAttribute("href") || "";
    const page = href.split("/").pop();
    a.classList.toggle("active", page === path || (path === "" && page === "index.html"));
  });
}
