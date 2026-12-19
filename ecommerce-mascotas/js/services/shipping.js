// Mock service — Envíos. Simula GET /shipping-methods + cálculo de coste.
const delay = (ms = 80) => new Promise((r) => setTimeout(r, ms));

export const METHODS = [
  { id: "estandar", label: "Estándar", eta: "3–5 días laborables", cost: 5.9, freeFrom: 60 },
  { id: "express", label: "Exprés 24 h", eta: "24 h · península", cost: 9.9, freeFrom: null },
  { id: "recogida", label: "Recogida en store", eta: "Hoy · C/ Salvia 12, Madrid", cost: 0, freeFrom: null }
];

export async function listMethods() {
  await delay();
  return METHODS;
}

export function costFor(methodId, subtotal) {
  const m = METHODS.find((x) => x.id === methodId) || METHODS[0];
  if (m.freeFrom != null && subtotal >= m.freeFrom) return 0;
  return m.cost;
}