// UI compartida — badge de carrito, toasts, newsletter simulado, nav móvil.
import * as cart from "./services/cart.js";

export function money(n) {
  return n.toFixed(2).replace(".", ",") + " €";
}

export function refreshBadge() {
  const el = document.querySelector("[data-cart-count]");
  if (!el) return;
  const n = cart.count();
  el.textContent = n;
  el.classList.toggle("is-empty", n === 0);
}

export function toast(message, kind = "ok") {
  const wrap = document.querySelector("[data-toast-wrap]") || (() => {
    const d = document.createElement("div");
    d.className = "toast-wrap";
    d.setAttribute("data-toast-wrap", "");
    d.setAttribute("aria-live", "polite");
    document.body.appendChild(d);
    return d;
  })();
  const t = document.createElement("div");
  t.className = `toast toast--${kind}`;
  t.textContent = message;
  wrap.appendChild(t);
  requestAnimationFrame(() => t.classList.add("is-visible"));
  setTimeout(() => {
    t.classList.remove("is-visible");
    setTimeout(() => t.remove(), 350);
  }, 2600);
}

export function stars(rating) {
  const full = Math.round(rating);
  return "★".repeat(full) + "☆".repeat(5 - full);
}

export function initChrome() {
  refreshBadge();
  document.addEventListener("fw:cart-changed", refreshBadge);

  // Nav móvil
  const btn = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");
  if (btn && nav) {
    btn.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(open));
    });
  }

  // Newsletter simulado (footer de todas las páginas)
  const form = document.querySelector("[data-newsletter]");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = form.querySelector("input[type=email]");
      if (!email || !email.value.includes("@")) {
        toast("Escribe un correo válido para suscribirte.", "error");
        return;
      }
      const btn = form.querySelector("button");
      btn.disabled = true;
      btn.textContent = "Enviando…";
      setTimeout(() => {
        btn.disabled = false;
        btn.textContent = "Suscribirme";
        email.value = "";
        toast("¡Gracias! Recibirás las novedades de Fernwild.");
      }, 900);
    });
  }

  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();
}