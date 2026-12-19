// Mock service — Pagos. Simula POST /payments con latencia y validación de tarjeta.

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

export function cardErrors({ number, name, expiry, cvc }) {
  const errors = {};
  const digits = (number || "").replace(/\s+/g, "");
  if (!/^\d{16}$/.test(digits)) errors.number = "Introduce los 16 dígitos de la tarjeta.";
  if (!name || name.trim().length < 5) errors.name = "Indica el nombre tal y como figura en la tarjeta.";
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry || "")) errors.expiry = "Formato MM/AA.";
  else {
    const [mm, yy] = expiry.split("/").map(Number);
    const now = new Date();
    const exp = new Date(2000 + yy, mm, 0);
    if (exp < now) errors.expiry = "La tarjeta está caducada.";
  }
  if (!/^\d{3,4}$/.test(cvc || "")) errors.cvc = "3 o 4 dígitos.";
  return errors;
}

// Cobro simulado: nunca se envía ningún dato real.
export async function charge({ number }) {
  await delay(1400);
  const last4 = (number || "").replace(/\s+/g, "").slice(-4);
  return { ok: true, token: `pay_sim_${Date.now()}`, last4 };
}