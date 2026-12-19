// Página de inicio — categorías y destacados.
import { initChrome } from "../ui.js";
import { listCategories, listProducts } from "../services/products.js";
import { money, stars } from "../ui.js";

function cardHtml(p) {
  return `
    <article class="product-card reveal">
      <div class="thumb">
        ${p.badge ? `<span class="badge">${p.badge}</span>` : ""}
        <img src="${p.img}" alt="${p.name}" loading="lazy" width="400" height="400">
      </div>
      <div class="body">
        <h3><a href="producto.html?id=${p.id}">${p.name}</a></h3>
        <p class="rating">${stars(p.rating)} <span class="muted">${p.rating.toFixed(1)} · ${p.reviews} opiniones</span></p>
        <div class="price-row">
          <span class="price">${money(p.price)}</span>
          ${p.oldPrice ? `<span class="price-old">${money(p.oldPrice)}</span>` : ""}
        </div>
        <div class="card-actions">
          <a class="btn btn--ghost" href="producto.html?id=${p.id}">Ver ficha</a>
        </div>
      </div>
    </article>`;
}

function revealAll() {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    }
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
}

async function main() {
  initChrome();
  const [cats, featured] = await Promise.all([listCategories(), listProducts({ sort: "rating" })]);

  const catWrap = document.querySelector("[data-cats]");
  catWrap.innerHTML = cats.map((c) => `
    <a class="cat-card reveal" href="catalogo.html?categoria=${c.id}">
      <img src="${c.cover}" alt="Categoría ${c.name}" loading="lazy" width="480" height="300">
      <span>${c.name}</span>
    </a>`).join("");

  document.querySelector("[data-featured]").innerHTML = featured.slice(0, 8).map(cardHtml).join("");
  revealAll();
}

main();