/* AURELE — signature move: el reloj muestra la hora real.
   El segundero avanza con el tiempo vivo (8 pasos/seg, como un calibre
   de 28.800 alt/h); agujas de hora y minuto se fijan una vez.
   Decorativo: aria-hidden en el SVG. Este sitio siempre anima (decisión de
   producto): el segundero nunca se detiene, sin manejo de reduced-motion. */
(function () {
  "use strict";
  var sec = document.getElementById("sec-hand");
  var hh = document.getElementById("hand-h");
  var hm = document.getElementById("hand-m");
  if (!sec || !hh || !hm) return;

  function angles(d) {
    var s = d.getSeconds() + d.getMilliseconds() / 1000;
    var m = d.getMinutes() + s / 60;
    var h = (d.getHours() % 12) + m / 60;
    return { s: (s / 60) * 360, m: (m / 60) * 360, h: (h / 12) * 360 };
  }

  function setHands(a) {
    hh.setAttribute("transform", "rotate(" + a.h + " 60 60)");
    hm.setAttribute("transform", "rotate(" + a.m + " 60 60)");
    sec.setAttribute("transform", "rotate(" + a.s + " 60 60)");
  }

  function tick() {
    var d = new Date();
    /* 8 pasos por segundo: 28.800 alt/h → 8 latidos/s → 45°/8 = 7,5° por paso */
    var steps = Math.floor((d.getSeconds() + d.getMilliseconds() / 1000) * 8) / 8;
    var a = angles(d);
    a.s = (steps / 60) * 360;
    setHands(a);
  }

  tick();
  setInterval(tick, 125);
})();

/* Acto 3 (rail de materiales): el wipe de la primera leyenda (reveal 0->0.16)
   corre con el rail quieto. El motor sigue escribiendo su transform inline;
   la compensación vive en el CSS (propiedad `translate` de .rail) y usa
   --rail-travel = (rail.scrollWidth - innerWidth) * (1 + data-sc-pan),
   medido aquí y recalculado en resize. */
(function () {
  "use strict";
  var rail = document.querySelector(".rail");
  if (!rail) return;
  function measure() {
    var extra = parseFloat(rail.getAttribute("data-sc-pan")) || 0;
    var travel = (rail.scrollWidth - window.innerWidth) * (1 + extra);
    if (travel < 0) travel = 0;
    rail.style.setProperty("--rail-travel", travel.toFixed(2) + "px");
  }
  measure();
  window.addEventListener("resize", measure);
})();