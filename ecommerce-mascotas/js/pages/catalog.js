// Página de catálogo — búsqueda, filtros por categoría y precio, orden.
import { initChrome, money, stars, refreshBadge, toast } from "../ui.js";
import { listCategories, listProducts } from "../services/products.js";
import * as cart from "../services/cart.js";

const state = { q: "", category: "all", sort: "relevance", min: "", max: "" };

const params = new URLSearchParams(location.search);
if (params.get("q")) state.q = params.get("q");
if (params.get("categoria")) state.category = params.get("categoria");
if (params.get("orden")) state.sort = params.get("orden");

function cardHtml(p) {
  return `
    <article class="product-card reveal">
      <div class="thumb">
        ${p.badge ? `<span class="badge">${p.badge}</span>` : ""}
        <img src="${p.img}" alt="${p.name}" loading="lazy" width="400" height="400">
      </div>
      <div class="body">
        <h3><a href="producto.html?id=${p.id}">${p.name}</a></h3>
        <p class="rating">${stars(p.rating)} <span class="muted">${p.rating.toFixed(1)} · ${p.reviews}</span></p>
        <div class="price-row">
          <span class="price">${money(p.price)}</span>
          ${p.oldPrice ? `<span class="price-old">${money(p.oldPrice)}</span>` : ""}
        </div>
        <div class="card-actions">
          <a class="btn btn--ghost" href="producto.html?id=${p.id}">Ver ficha</a>
          <button class="btn btn--primary" data-add="${p.id}">Añadir</button>
        </div>
      </div>
    </article>`;
}

function revealAll() {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    }
  }, { threshold: 0.08 });
  document.querySelectorAll(".reveal:not(.is-in)").forEach((el) => io.observe(el));
}

async function render() {
  const grid = document.querySelector("[data-results]");
  const count = document.querySelector("[data-count]");
  grid.setAttribute("aria-busy", "true");
  const items = await listProducts(state);
  grid.removeAttribute("aria-busy");
  count.textContent = `${items.length} ${items.length === 1 ? "producto" : "productos"}`;
  if (!items.length) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1">
        <h2>Sin resultados</h2>
        <p>Prueba con otros filtros o revisa la búsqueda.</p>
      </div>`;
    return;
  }
  grid.innerHTML = items.map(cardHtml).join("");
  revealAll();
}

async function main() {
  initChrome();
  const cats = await listCategories();

  const catWrap = document.querySelector("[data-filter-cats]");
  catWrap.innerHTML = [`<label><input type="radio" name="cat" value="all" ${state.category === "all" ? "checked" : ""}> Todo</label>`]
    .concat(cats.map((c) => `<label><input type="radio" name="cat" value="${c.id}" ${state.category === c.id ? "checked" : ""}> ${c.name}</label>`))
    .join("");

  document.querySelector("[data-q]").value = state.q;
  document.querySelector("[data-sort]").value = state.sort;

  const search = document.querySelector("[data-search-form]");
  search.addEventListener("submit", (e) => {
    e.preventDefault();
    state.q = document.querySelector("[data-q]").value;
    render();
  });

  document.querySelector("[data-filter-cats]").addEventListener("change", (e) => {
    state.category = e.target.value;
    render();
  });

  document.querySelector("[data-sort]").addEventListener("change", (e) => {
    state.sort = e.target.value;
    render();
  });

  document.querySelector("[data-apply-price]").addEventListener("click", () => {
    state.min = document.querySelector("[data-min]").value;
    state.max = document.querySelector("[data-max]").value;
    render();
  });

  document.querySelector("[data-results]").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add]");
    if (!btn) return;
    cart.add(btn.dataset.add);
    refreshBadge();
    toast("Añadido al carrito.");
  });

  render();
}

main();