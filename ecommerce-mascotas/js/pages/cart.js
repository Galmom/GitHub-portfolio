// Carrito — líneas con variantes, cantidades y resumen.
import { initChrome, money, refreshBadge, toast } from "../ui.js";
import * as cart from "../services/cart.js";

function lineHtml(l) {
  return `
    <article class="cart-line" data-id="${l.id}" data-qty="${l.qty}">
      <img src="${l.product.img}" alt="${l.product.name}" width="96" height="96">
      <div class="line-info">
        <h3><a href="producto.html?id=${l.product.id}">${l.product.name}</a></h3>
        ${l.variant ? `<p class="variant">${l.variant.label}</p>` : ""}
        <p class="unit">${money(l.unit)} / unidad</p>
      </div>
      <div class="line-controls">
        <button data-minus aria-label="Restar una unidad de ${l.product.name}">−</button>
        <span aria-label="Cantidad">${l.qty}</span>
        <button data-plus aria-label="Sumar una unidad de ${l.product.name}">+</button>
      </div>
      <p class="line-total">${money(l.total)}</p>
      <button class="line-remove" data-remove aria-label="Quitar ${l.product.name} del carrito">✕</button>
    </article>`;
}

function render() {
  const lines = cart.getLines();
  const layout = document.querySelector("[data-cart]");
  const empty = document.querySelector("[data-empty]");
  const linesWrap = document.querySelector("[data-lines]");

  if (!lines.length) {
    layout.hidden = true;
    empty.hidden = false;
    return;
  }
  layout.hidden = false;
  empty.hidden = true;

  linesWrap.innerHTML = lines.map(lineHtml).join("");
  const count = cart.count();
  document.querySelector("[data-sum-count]").textContent = count;
  document.querySelector("[data-sum-subtotal]").textContent = money(cart.subtotal());
}

function main() {
  initChrome();
  render();

  document.addEventListener("fw:cart-changed", render);

  const linesWrap = document.querySelector("[data-lines]");
  linesWrap.addEventListener("click", (e) => {
    const line = e.target.closest(".cart-line");
    if (!line) return;
    const id = line.dataset.id;
    const qty = Number(line.dataset.qty);
    if (e.target.closest("[data-minus]")) {
      cart.setQty(id, qty - 1);
    } else if (e.target.closest("[data-plus]")) {
      cart.setQty(id, qty + 1);
    } else if (e.target.closest("[data-remove]")) {
      cart.remove(id);
      toast("Producto eliminado del carrito.");
    }
  });

  document.querySelector("[data-clear]").addEventListener("click", () => {
    cart.clear();
    toast("Carrito vaciado.");
  });
}

main();