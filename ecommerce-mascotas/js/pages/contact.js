// Contacto — formulario simulado con validación.
import { initChrome, toast } from "../ui.js";

const $ = (sel) => document.querySelector(sel);

function setErr(id, msg) {
  const el = $(`[data-error="${id}"]`);
  if (el) el.textContent = msg || "";
  const input = $(`#${id}`);
  if (input) input.setAttribute("aria-invalid", msg ? "true" : "false");
  return !msg;
}

function main() {
  initChrome();

  $("[data-contact]").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#ct-name").value.trim();
    const email = $("#ct-email").value.trim();
    const msg = $("#ct-msg").value.trim();
    let ok = setErr("ct-name", name.length >= 2 ? "" : "Indica tu nombre.");
    ok = setErr("ct-email", /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? "" : "Correo no válido.") && ok;
    ok = setErr("ct-msg", msg.length >= 10 ? "" : "Cuéntanos un poco más (mín. 10 caracteres).") && ok;
    if (!ok) return;
    toast("Mensaje enviado (simulado). Te responderíamos en 24-48 h.");
    e.target.reset();
  });
}

main();