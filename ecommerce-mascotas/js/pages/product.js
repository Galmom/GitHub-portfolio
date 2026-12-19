// Ficha de producto — variantes, cantidad y añadido al carrito.
import { initChrome, money, stars, refreshBadge, toast } from "../ui.js";
import { getProductById, getRelated, priceFor, listCategories } from "../services/products.js";
import * as cart from "../services/cart.js";

let current = null;
let selectedVariant = null;

function variantHtml(p) {
  if (!p.variants) return "";
  const opts = p.variants.options.map((o, i) => `
    <label class="variant-opts">
      <input type="radio" name="variant" value="${o.id}" ${i === 0 ? "checked" : ""} data-delta="${o.delta}">
      ${o.label}${o.delta ? ` <span class="delta">+${money(o.delta)}</span>` : ""}
    </label>`).join("");
  return `
    <div class="variant-field">
      <h3>${p.variants.label}</h3>
      <div class="variant-opts">${opts}</div>
    </div>`;
}

function detailHtml(p) {
  return `
    <div class="gallery">
      <img src="${p.img}" alt="${p.name}" width="640" height="640">
    </div>
    <div class="pinfo">
      ${p.badge ? `<span class="badge">${p.badge}</span>` : ""}
      <h1>${p.name}</h1>
      <p class="rating">${stars(p.rating)} <span class="muted">${p.rating.toFixed(1)} · ${p.reviews} opiniones</span></p>
      <p class="price" data-price>${money(priceFor(p, null))}</p>
      ${p.oldPrice ? `<p class="price-old">Antes ${money(p.oldPrice)}</p>` : ""}
      <p class="desc">${p.description}</p>
      ${variantHtml(p)}
      <div class="qty-add">
        <div class="qty" aria-label="Cantidad">
          <button type="button" data-minus aria-label="Restar uno">−</button>
          <input type="number" value="1" min="1" max="99" data-qty aria-label="Unidades">
          <button type="button" data-plus aria-label="Sumar uno">+</button>
        </div>
        <button class="btn btn--primary" data-add-cart>Añadir al carrito</button>
      </div>
      <p class="hint">Envío estándar desde 5,90 € · gratis desde 60 € · devoluciones en 30 días (simulado)</p>
    </div>`;
}

function relatedCard(p) {
  return `
    <article class="product-card reveal">
      <div class="thumb">
        <img src="${p.img}" alt="${p.name}" loading="lazy" width="400" height="400">
      </div>
      <div class="body">
        <h3><a href="producto.html?id=${p.id}">${p.name}</a></h3>
        <div class="price-row"><span class="price">${money(p.price)}</span></div>
        <div class="card-actions"><a class="btn btn--ghost" href="producto.html?id=${p.id}">Ver ficha</a></div>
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

function updatePrice() {
  const priceEl = document.querySelector("[data-price]");
  const input = document.querySelector(`input[name="variant"]:checked`);
  priceEl.textContent = money(current.price + (input ? Number(input.dataset.delta) : 0));
}

async function main() {
  initChrome();
  const id = new URLSearchParams(location.search).get("id");
  const wrap = document.querySelector("[data-product]");
  const p = id ? await getProductById(id) : null;

  if (!p) {
    wrap.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1">
        <h2>Producto no encontrado</h2>
        <p>La referencia no existe o ha cambiado.</p>
        <p><a class="btn btn--forest" href="catalogo.html">Volver al catálogo</a></p>
      </div>`;
    return;
  }

  current = p;
  selectedVariant = p.variants ? p.variants.options[0].id : null;

  // Breadcrumb
  const cats = await listCategories();
  const cat = cats.find((c) => c.id === p.category);
  document.querySelector("[data-breadcrumb]").innerHTML =
    `<a href="index.html">Inicio</a> · <a href="catalogo.html">Tienda</a>` +
    (cat ? ` · <a href="catalogo.html?categoria=${cat.id}">${cat.name}</a>` : "") +
    ` · <span aria-current="page">${p.name}</span>`;
  document.title = `${p.name} — Fernwild`;

  wrap.innerHTML = detailHtml(p);

  // Variantes → precio
  wrap.querySelectorAll('input[name="variant"]').forEach((r) => {
    r.addEventListener("change", () => {
      selectedVariant = r.value;
      updatePrice();
    });
  });

  // Cantidad
  const qtyInput = wrap.querySelector("[data-qty]");
  wrap.querySelector("[data-minus]").addEventListener("click", () => {
    qtyInput.value = Math.max(1, Number(qtyInput.value) - 1);
  });
  wrap.querySelector("[data-plus]").addEventListener("click", () => {
    qtyInput.value = Math.min(99, Number(qtyInput.value) + 1);
  });

  // Añadir al carrito
  wrap.querySelector("[data-add-cart]").addEventListener("click", () => {
    const qty = Math.max(1, Math.min(99, Number(qtyInput.value) || 1));
    cart.add(p.id, selectedVariant, qty);
    refreshBadge();
    toast(`${p.name} añadido al carrito.`);
  });

  // Relacionados
  const related = await getRelated(p.id, 4);
  document.querySelector("[data-related]").innerHTML = related.map(relatedCard).join("");
  revealAll();
}

main();