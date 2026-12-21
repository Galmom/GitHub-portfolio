// UMBRAL — site behavior. Animations always run; no reduced-motion gating.
document.documentElement.classList.add("js");

// Header solid state after scrolling past the hero.
const header = document.querySelector(".site-header");
if (header) {
  const onScroll = () => {
    header.dataset.solid = window.scrollY > 40 ? "true" : "false";
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

// Mobile nav toggle.
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.dataset.open === "true";
    nav.dataset.open = String(!open);
    toggle.setAttribute("aria-expanded", String(!open));
  });
  nav.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      nav.dataset.open = "false";
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

// Demo contact form: intercept submit, confirm locally, never send data.
const form = document.querySelector("form.form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const note = form.querySelector(".form-note");
    if (note) {
      note.textContent = "Gracias, " + (form.elements.nombre?.value || "") + ". Esto es una demo: tu consulta no se envió.";
    }
    form.reset();
  });
}

// Scroll reveals.
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.15, rootMargin: "0px 0px -5% 0px" }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}