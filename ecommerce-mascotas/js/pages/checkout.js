// Checkout — 5 pasos + confirmación simulada.
import { initChrome, money, toast } from "../ui.js";
import * as cart from "../services/cart.js";
import * as shipping from "../services/shipping.js";
import * as payments from "../services/payments.js";
import * as orders from "../services/orders.js";
import { session } from "../services/users.js";

const state = {
  step: 0,
  contact: {},
  ship: {},
  method: null,
  card: {},
  subtotal: 0,
  shippingCost: null
};

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];

function setError(name, msg) {
  const el = $(`[data-error="${name}"]`);
  if (el) el.textContent = msg || "";
  const input = el?.closest(".field")?.querySelector("input");
  if (input) input.setAttribute("aria-invalid", msg ? "true" : "false");
  return !msg;
}

function validateStep(step) {
  if (step === 0) {
    const name = $("#co-name").value.trim();
    const email = $("#co-email").value.trim();
    state.contact = { name, email };
    let ok = setError("name", name.length >= 3 ? "" : "Indica tu nombre completo.");
    ok = setError("email", /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? "" : "Correo no válido.") && ok;
    return ok;
  }
  if (step === 1) {
    const street = $("#co-street").value.trim();
    const city = $("#co-city").value.trim();
    const zip = $("#co-zip").value.trim();
    const phone = $("#co-phone").value.trim();
    state.ship = { street, city, zip, phone };
    let ok = setError("street", street.length >= 5 ? "" : "Dirección demasiado corta.");
    ok = setError("city", city ? "" : "Indica la ciudad.") && ok;
    ok = setError("zip", /^\d{5}$/.test(zip) ? "" : "5 dígitos.") && ok;
    ok = setError("phone", phone.replace(/\D/g, "").length >= 7 ? "" : "Teléfono no válido.") && ok;
    return ok;
  }
  if (step === 2) {
    const checked = $('input[name="method"]:checked');
    if (!checked) { toast("Elige un método de envío.", "error"); return false; }
    state.method = checked.value;
    state.shippingCost = shipping.costFor(state.method, state.subtotal);
    return true;
  }
  if (step === 3) {
    const number = $("#co-card").value;
    const cardname = $("#co-cardname").value.trim();
    const expiry = $("#co-expiry").value.trim();
    const cvc = $("#co-cvc").value.trim();
    state.card = { number, cardname, expiry, cvc };
    const errs = payments.cardErrors({ number, name: cardname, expiry, cvc });
    let ok = setError("card", errs.number || "");
    ok = setError("cardname", errs.name || "") && ok;
    ok = setError("expiry", errs.expiry || "") && ok;
    ok = setError("cvc", errs.cvc || "") && ok;
    return ok;
  }
  return true;
}

function goTo(step) {
  state.step = step;
  $$("[data-panel]").forEach((p) => { p.hidden = p.dataset.panel !== String(step); });
  $$("[data-step-label]").forEach((li) => {
    const i = Number(li.dataset.stepLabel);
    li.classList.toggle("is-active", i === step);
    li.classList.toggle("is-done", i < step);
  });
  if (step === 2) renderMethods();
  if (step === 4) renderReview();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function renderMethods() {
  const wrap = $("[data-methods]");
  const methods = await shipping.listMethods();
  wrap.innerHTML = methods.map((m) => {
    const cost = shipping.costFor(m.id, state.subtotal);
    return `
      <label class="radio-card">
        <input type="radio" name="method" value="${m.id}" ${state.method === m.id ? "checked" : ""}>
        <span><strong>${m.label}</strong><br><small>${m.eta}</small></span>
        <span class="cost">${cost === 0 ? "Gratis" : money(cost)}</span>
      </label>`;
  }).join("");
  wrap.onchange = () => {
    const checked = $('input[name="method"]:checked');
    if (checked) {
      state.method = checked.value;
      state.shippingCost = shipping.costFor(state.method, state.subtotal);
      renderSummary();
    }
  };
}

function renderReview() {
  const lines = cart.getLines();
  const m = shipping.METHODS.find((x) => x.id === state.method);
  $("[data-review]").innerHTML = `
    <div class="order-card">
      <p class="oid">${state.contact.name} · ${state.contact.email}</p>
      <p>${state.ship.street}, ${state.ship.zip} ${state.ship.city} · ${state.ship.phone}</p>
      <p>Envío: ${m ? m.label : "—"}</p>
      <ul>${lines.map((l) => `<li>${l.qty} × ${l.product.name}${l.variant ? ` (${l.variant.label})` : ""} — ${money(l.total)}</li>`).join("")}</ul>
      <p class="oid">Total: ${money(state.subtotal + (state.shippingCost ?? 0))}</p>
    </div>`;
}

function renderSummary() {
  const lines = cart.getLines();
  state.subtotal = cart.subtotal();
  $("[data-sum-lines]").innerHTML = lines
    .map((l) => `<div class="row"><span>${l.qty} × ${l.product.name}</span><span>${money(l.total)}</span></div>`)
    .join("");
  $("[data-sum-subtotal]").textContent = money(state.subtotal);
  $("[data-sum-shipping]").textContent = state.shippingCost == null ? "—" : (state.shippingCost === 0 ? "Gratis" : money(state.shippingCost));
  $("[data-sum-total]").textContent = money(state.subtotal + (state.shippingCost ?? 0));
}

async function confirm() {
  const lines = cart.getLines();
  const payBox = $("[data-loading]");
  $("[data-checkout]").hidden = true;
  payBox.hidden = false;
  const result = await payments.charge({ number: state.card.number });
  const order = await orders.create({
    userId: session()?.id || null,
    items: lines.map((l) => ({ productId: l.product.id, name: l.product.name, variantLabel: l.variant?.label || null, qty: l.qty, unit: l.unit })),
    subtotal: state.subtotal,
    shippingCost: state.shippingCost ?? 0,
    total: state.subtotal + (state.shippingCost ?? 0),
    method: state.method
  });
  cart.clear();
  payBox.hidden = true;
  $$("[data-panel]").forEach((p) => { p.hidden = p.dataset.panel !== "done"; });
  $$("[data-step-label]").forEach((li) => { li.classList.remove("is-active"); li.classList.add("is-done"); });
  $("[data-order-id]").textContent = order.id;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function main() {
  initChrome();
  const lines = cart.getLines();
  if (!lines.length) {
    $("[data-empty]").hidden = false;
    return;
  }
  $("[data-checkout]").hidden = false;
  renderSummary();

  const user = session();
  if (user) {
    $("#co-name").value = user.name || "";
    $("#co-email").value = user.email || "";
    const addr = user.addresses?.[0];
    if (addr) {
      $("#co-street").value = addr.street || "";
      $("#co-city").value = addr.city || "";
      $("#co-zip").value = addr.zip || "";
      $("#co-phone").value = addr.phone || "";
    }
  }

  $$("form.step-panel").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const step = Number(form.dataset.panel);
      if (!validateStep(step)) return;
      goTo(step + 1);
    });
  });
  $$("[data-back]").forEach((btn) => btn.addEventListener("click", () => goTo(state.step - 1)));
  $("[data-confirm]").addEventListener("click", confirm);
}

main();