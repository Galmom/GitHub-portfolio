// Mock service — Carrito. Simula /cart (GET/POST/PATCH/DELETE) con localStorage.
import { PRODUCTS } from "../data/products.js";

const KEY = "fw:cart";

function read() {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
}
function write(lines) {
  localStorage.setItem(KEY, JSON.stringify(lines));
  document.dispatchEvent(new CustomEvent("fw:cart-changed"));
}

export function getLines() {
  return read().map((l) => {
    const p = PRODUCTS.find((x) => x.id === l.productId);
    if (!p) return null;
    const v = p.variants ? p.variants.options.find((o) => o.id === l.variantId) : null;
    return { ...l, product: p, variant: v || null, unit: p.price + (v ? v.delta : 0), total: (p.price + (v ? v.delta : 0)) * l.qty };
  }).filter(Boolean);
}

export function add(productId, variantId = null, qty = 1) {
  const lines = read();
  const key = `${productId}|${variantId || "-"}`;
  const found = lines.find((l) => `${l.productId}|${l.variantId || "-"}` === key);
  if (found) found.qty = Math.min(99, found.qty + qty);
  else lines.push({ id: key, productId, variantId, qty });
  write(lines);
}

export function setQty(lineId, qty) {
  const lines = read();
  const l = lines.find((x) => x.id === lineId);
  if (!l) return;
  l.qty = Math.max(1, Math.min(99, qty));
  write(lines);
}

export function remove(lineId) {
  write(read().filter((l) => l.id !== lineId));
}

export function clear() {
  write([]);
}

export function count() {
  return read().reduce((n, l) => n + l.qty, 0);
}

export function subtotal() {
  return getLines().reduce((s, l) => s + l.total, 0);
}