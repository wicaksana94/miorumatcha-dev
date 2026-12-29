document.documentElement.classList.add("js");

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

/* Mobile navigation */
const navToggle = document.querySelector(".nav-toggle");
const mobileNav = document.getElementById("mobile-nav");

function setMobileNav(open) {
  if (!navToggle || !mobileNav) return;
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
  mobileNav.hidden = !open;
}

if (navToggle && mobileNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    setMobileNav(!isOpen);
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMobileNav(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
      setMobileNav(false);
      navToggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 960) setMobileNav(false);
  });
}

/* Poster modal */
const posterModal = document.getElementById("poster-modal");
const posterOpeners = document.querySelectorAll("[data-open-poster]");
const posterClose = posterModal?.querySelector("[data-close-poster]");

function openPoster() {
  if (!posterModal) return;
  if (typeof posterModal.showModal === "function") {
    posterModal.showModal();
  } else {
    posterModal.setAttribute("open", "");
  }
  document.body.classList.add("modal-open");
}

function closePoster() {
  if (!posterModal) return;
  if (typeof posterModal.close === "function") {
    posterModal.close();
  } else {
    posterModal.removeAttribute("open");
    document.body.classList.remove("modal-open");
  }
}

posterOpeners.forEach((button) => button.addEventListener("click", openPoster));
posterClose?.addEventListener("click", closePoster);

posterModal?.addEventListener("click", (event) => {
  if (event.target === posterModal) closePoster();
});

posterModal?.addEventListener("close", () => {
  document.body.classList.remove("modal-open");
});

/* Subtle scroll reveals */
const revealItems = document.querySelectorAll(".reveal");

if (!("IntersectionObserver" in window) || reduceMotion.matches) {
  revealItems.forEach((item) => item.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );

  revealItems.forEach((item) => observer.observe(item));
}
