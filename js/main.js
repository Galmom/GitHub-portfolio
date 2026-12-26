// Navegación móvil
const toggle = document.getElementById("navToggle");
const menu = document.getElementById("navMenu");

toggle.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
});

// Cerrar el menú al navegar
menu.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }
});

// Barra de progreso de scroll
const bar = document.getElementById("progressBar");
function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
  bar.style.width = pct + "%";
}
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

// Animaciones de entrada
const reveals = document.querySelectorAll(".reveal");

{
  // Escalón: hermanos que entran juntos se revelan con leve retardo
  const groups = new Map();
  reveals.forEach((el) => {
    const parent = el.parentElement;
    if (!groups.has(parent)) groups.set(parent, 0);
    const i = groups.get(parent);
    el.style.setProperty("--d", (i * 0.1).toFixed(2) + "s");
    groups.set(parent, i + 1);
  });

  // Barrido por scroll: cualquier elemento que haya entrado en pantalla
  // (o quedado por encima tras un salto ancla / scroll rápido) se revela.
  // Más robusto que IntersectionObserver solo: este no dispara cuando
  // un elemento salta de "abajo" a "arriba" sin cambiar su intersección.
  let ticking = false;
  function sweep() {
    ticking = false;
    const limit = window.innerHeight * 0.92;
    reveals.forEach((el) => {
      if (!el.classList.contains("visible") &&
          el.getBoundingClientRect().top < limit) {
        el.classList.add("visible");
      }
    });
  }
  function requestSweep() {
    if (!ticking) { ticking = true; requestAnimationFrame(sweep); }
  }
  window.addEventListener("scroll", requestSweep, { passive: true });
  window.addEventListener("resize", requestSweep);
  sweep();
}

// Año dinámico del footer
document.getElementById("year").textContent = new Date().getFullYear();

// Reloj circular del disco del hero (fecha y hora, gira en sentido horario)
(function () {
  const path = document.getElementById("discClockPath");
  if (!path) return;
  const textEl = path.parentElement; // el <text> que envuelve al textPath
  const CIRC = 2 * Math.PI * 76; // radio del textPath en unidades del viewBox
  const SIZE = 26; // tamaño base en px (debe coincidir con .disc-clock text)
  let last = "";
  function update() {
    const now = new Date();
    const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
    const dia = cap(now.toLocaleDateString("es-AR", { weekday: "long" })) + ", " +
      now.toLocaleDateString("es-AR", { day: "2-digit" }) + " de " +
      cap(now.toLocaleDateString("es-AR", { month: "long" })) +
      " de " + now.getFullYear();
    const h24 = now.getHours();
    const h12 = (h24 % 12) || 12;
    const mm = String(now.getMinutes()).padStart(2, "0");
    const hora = h12 + ":" + mm + " " + (h24 >= 12 ? "PM" : "AM") + ".";
    const base = dia + " - " + hora + " - ";
    if (base === last) return;
    last = base;
    // Una sola copia: si no entra en la circunferencia, se achica la fuente
    // proporcionalmente para que cierre exacto y sin solaparse en la costura.
    path.textContent = base;
    let size = SIZE;
    if (typeof path.getComputedTextLength === "function") {
      const len = path.getComputedTextLength();
      if (len > CIRC) {
        size = SIZE * CIRC / len;
        textEl.style.fontSize = size.toFixed(1) + "px";
      }
    }
  }
  update();
  setInterval(update, 1000);
})();

// Ticker infinito: duplicar el contenido hasta cubrir el viewport
// (con una sola copia angosta quedaba espacio en blanco al llegar el final)
(function () {
  const track = document.querySelector(".ticker-track");
  if (!track) return;
  function fill() {
    const min = window.innerWidth * 2.2;
    let guard = 0;
    while (track.scrollWidth < min && guard++ < 24) {
      track.appendChild(track.firstElementChild.cloneNode(true));
    }
    // cantidad par de copias para que translateX(-50%) sea exacto
    if (track.children.length % 2) {
      track.appendChild(track.firstElementChild.cloneNode(true));
    }
  }
  fill();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fill);
})();