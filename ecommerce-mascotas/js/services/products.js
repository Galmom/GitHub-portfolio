// Mock service — Catálogo. Simula GET /products, /products/:id, /categories.
import { PRODUCTS, CATEGORIES } from "../data/products.js";

const delay = (ms = 120) => new Promise((r) => setTimeout(r, ms));

export async function listCategories() {
  await delay(40);
  return CATEGORIES;
}

export async function listProducts({ q = "", category = "all", sort = "relevance", min = null, max = null } = {}) {
  await delay();
  let out = PRODUCTS.slice();
  const term = q.trim().toLowerCase();
  if (term) {
    out = out.filter((p) =>
      p.name.toLowerCase().includes(term) ||
      p.description.toLowerCase().includes(term) ||
      p.tags.some((t) => t.includes(term))
    );
  }
  if (category !== "all") out = out.filter((p) => p.category === category);
  if (min != null && min !== "") out = out.filter((p) => p.price >= Number(min));
  if (max != null && max !== "") out = out.filter((p) => p.price <= Number(max));
  switch (sort) {
    case "price-asc": out.sort((a, b) => a.price - b.price); break;
    case "price-desc": out.sort((a, b) => b.price - a.price); break;
    case "rating": out.sort((a, b) => b.rating - a.rating); break;
    case "reviews": out.sort((a, b) => b.reviews - a.reviews); break;
    default: break; // relevance = orden de catálogo
  }
  return out;
}

export async function getProductById(id) {
  await delay(60);
  return PRODUCTS.find((p) => p.id === id) || null;
}

export async function getRelated(id, n = 4) {
  await delay(60);
  const base = PRODUCTS.find((p) => p.id === id);
  if (!base) return [];
  const same = PRODUCTS.filter((p) => p.id !== id && p.category === base.category);
  const fill = PRODUCTS.filter((p) => p.id !== id && p.category !== base.category);
  return same.concat(fill).slice(0, n);
}

export function priceFor(product, variantId) {
  if (!product.variants || !variantId) return product.price;
  const opt = product.variants.options.find((o) => o.id === variantId);
  return opt ? product.price + opt.delta : product.price;
}