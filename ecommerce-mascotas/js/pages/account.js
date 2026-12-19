// Cuenta — auth simulada (login/registro/recuperar) + direcciones + pedidos.
import { initChrome, toast } from "../ui.js";
import { session, login, register, recover, logout, addAddress, removeAddress } from "../services/users.js";
import { listFor } from "../services/orders.js";

const $ = (sel) => document.querySelector(sel);

function showPane(name) {
  document.querySelectorAll("[data-pane]").forEach((p) => { p.hidden = p.dataset.pane !== name; });
  document.querySelectorAll("[data-tab]").forEach((b) => {
    const on = b.dataset.tab === name;
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-selected", on ? "true" : "false");
  });
}

function setErr(id, msg) {
  const el = $(`[data-error="${id}"]`);
  if (el) el.textContent = msg || "";
  const input = $(`#${id}`);
  if (input) input.setAttribute("aria-invalid", msg ? "true" : "false");
}

function renderAddresses(user) {
  const wrap = $("[data-addresses]");
  if (!user.addresses.length) {
    wrap.innerHTML = `<p style="color:var(--forest-soft)">Aún no hay direcciones guardadas.</p>`;
    return;
  }
  wrap.innerHTML = user.addresses.map((a) => `
    <div class="order-card">
      <div class="top">
        <span class="oid">${a.label}</span>
        <button class="btn btn--ghost" data-del-addr="${a.id}" style="padding:0.3rem 0.8rem;font-size:0.8rem">Eliminar</button>
      </div>
      <p>${a.street} · ${a.zip} ${a.city} · ${a.phone}</p>
    </div>`).join("");
}

async function renderOrders(user) {
  const wrap = $("[data-orders]");
  const orders = await listFor(user.id);
  if (!orders.length) {
    wrap.innerHTML = `<p style="color:var(--forest-soft)">Todavía no hay pedidos. ¡Haz tu primer pedido simulado!</p>`;
    return;
  }
  wrap.innerHTML = orders.map((o) => `
    <article class="order-card">
      <div class="top">
        <span class="oid">${o.id}</span>
        <span class="status-pill status-pill--${o.status}">${o.status}</span>
      </div>
      <ul>${o.items.map((it) => `<li>${it.qty} × ${it.name}${it.variantLabel ? ` (${it.variantLabel})` : ""}</li>`).join("")}</ul>
      <p><strong>${o.total.toFixed(2).replace(".", ",")} €</strong> · ${new Date(o.createdAt).toLocaleDateString("es-ES")}</p>
    </article>`).join("");
}

function showAccount(user) {
  $("[data-auth]").hidden = true;
  $("[data-account]").hidden = false;
  $("[data-user-name]").textContent = user.name;
  renderAddresses(user);
  renderOrders(user);
}

function showAuth() {
  $("[data-auth]").hidden = false;
  $("[data-account]").hidden = true;
}

function main() {
  initChrome();
  const user = session();
  if (user) showAccount(user);

  document.querySelectorAll("[data-tab]").forEach((btn) =>
    btn.addEventListener("click", () => showPane(btn.dataset.tab)));

  if (!user) {

  // Login
  $("[data-pane=login]")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = $("#lg-email").value.trim();
    const pass = $("#lg-pass").value;
    let ok = !setErr("lg-email", /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? "" : "Correo no válido.");
    ok = !setErr("lg-pass", pass ? "" : "Indica la contraseña.") && ok;
    if (!ok) return;
    try {
      const u = await login(email, pass);
      toast(`Bienvenida de vuelta, ${u.name}.`);
      showAccount(u);
    } catch (err) {
      setErr("lg-pass", err.message);
      toast(err.message, "error");
    }
  });

  // Registro
  $("[data-pane=register]")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = $("#rg-name").value.trim();
    const email = $("#rg-email").value.trim();
    const pass = $("#rg-pass").value;
    let ok = !setErr("rg-name", name.length >= 3 ? "" : "Nombre demasiado corto.");
    ok = !setErr("rg-email", /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? "" : "Correo no válido.") && ok;
    ok = !setErr("rg-pass", pass.length >= 6 ? "" : "Mínimo 6 caracteres.") && ok;
    if (!ok) return;
    try {
      const u = await register({ name, email, password: pass });
      toast(`Cuenta creada. ¡Hola, ${u.name}!`);
      showAccount(u);
    } catch (err) {
      setErr("rg-email", err.message);
      toast(err.message, "error");
    }
  });

  // Recuperar
  $("[data-pane=recover]")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = $("#rc-email").value.trim();
    if (!setErr("rc-email", /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? "" : "Correo no válido.")) return;
    const res = await recover(email);
    toast(`Si existe, enviamos un enlace a ${res.sentTo} (simulado).`);
    showPane("login");
  });
  } // fin si no hay usuario

  // Sesión activa: logout, direcciones, pedidos
  document.addEventListener("click", async (e) => {
    const del = e.target.closest("[data-del-addr]");
    if (del) {
      const u = session();
      if (!u) return;
      const rest = await removeAddress(del.dataset.delAddr);
      renderAddresses({ ...u, addresses: rest });
      toast("Dirección eliminada.");
    }
  });

  $("[data-logout]")?.addEventListener("click", () => {
    logout();
    toast("Sesión cerrada.");
    showAuth();
  });

  $("[data-add-address]")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const addr = {
      label: $("#ad-label").value.trim(),
      street: $("#ad-street").value.trim(),
      city: $("#ad-city").value.trim(),
      zip: $("#ad-zip").value.trim(),
      phone: $("#ad-phone").value.trim()
    };
    if (!addr.label || !addr.street || !addr.city || !/^\d{5}$/.test(addr.zip)) {
      toast("Revisa los datos de la dirección.", "error");
      return;
    }
    await addAddress(addr);
    e.target.reset();
    const u = session();
    renderAddresses(u);
    toast("Dirección añadida.");
  });
}

main();