// Mock service — Pedidos. Simula /orders con localStorage.
const delay = (ms = 150) => new Promise((r) => setTimeout(r, ms));

const KEY = "fw:orders";

function read() {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
}
function write(orders) {
  localStorage.setItem(KEY, JSON.stringify(orders));
}

function seed() {
  const orders = read();
  if (!orders.length) {
    orders.push({
      id: "FW-2417", userId: "u-demo", createdAt: "2026-11-28T10:24:00.000Z", status: "entregado",
      items: [{ productId: "p01", name: "Menzita Seca Pollo & Arroz", variantLabel: "4 kg", qty: 1, unit: 41.4 }],
      subtotal: 41.4, shipping: 0, total: 41.4, method: "estandar"
    });
    write(orders);
  }
  return orders;
}

export async function create({ userId, items, subtotal, shippingCost, total, method }) {
  await delay(300);
  const orders = seed();
  const order = {
    id: `FW-${String(2418 + orders.length).slice(-4)}`,
    userId, createdAt: new Date().toISOString(), status: "confirmado",
    items, subtotal, shipping: shippingCost, total, method
  };
  orders.unshift(order);
  write(orders);
  return order;
}

export async function listFor(userId) {
  await delay();
  return seed().filter((o) => o.userId === userId);
}