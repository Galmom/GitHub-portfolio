/* Solaria — interacciones: render de propiedades, filtros, navegación y formulario */
(function () {
  'use strict';

  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));

  /* ---------- Render de tarjetas ---------- */

  function cardHTML(p) {
    const opLabel = p.operacion === 'venta' ? 'Venta' : 'Alquiler';
    const caracteres = p.caracteres.map(c => `<li>${c}</li>`).join('');
    return `
      <article class="prop-card" data-id="${p.id}">
        <div class="prop-media">
          <img src="${p.img}" alt="${p.alt}" width="900" height="600" loading="lazy" decoding="async">
          <span class="prop-op prop-op-${p.operacion}">${opLabel}</span>
        </div>
        <div class="prop-body">
          <h3 class="prop-title">${p.titulo}</h3>
          <p class="prop-price">${p.precio}</p>
          <p class="prop-loc">${p.ubicacion} · Buenos Aires</p>
          <ul class="prop-feats">${caracteres}</ul>
          <a class="prop-link" href="#contacto">Consultar por esta propiedad</a>
        </div>
      </article>`;
  }

  function renderFeatured() {
    const grid = $('#featured-grid');
    grid.innerHTML = PROPIEDADES.filter(p => p.destacada).map(cardHTML).join('');
  }

  /* ---------- Filtros del catálogo ---------- */

  const state = { operacion: '', tipo: '', ubicacion: '' };

  function filtered() {
    return PROPIEDADES.filter(p =>
      (!state.operacion || p.operacion === state.operacion) &&
      (!state.tipo || p.tipo === state.tipo) &&
      (!state.ubicacion || p.ubicacion === state.ubicacion)
    );
  }

  function renderCatalog() {
    const list = filtered();
    const grid = $('#catalog-grid');
    const empty = $('#empty-state');
    const count = $('#results-count');

    grid.innerHTML = list.map(cardHTML).join('');
    empty.hidden = list.length > 0;
    grid.hidden = list.length === 0;

    const n = list.length;
    count.textContent = n === 0
      ? 'Sin resultados'
      : `${n} propiedad${n === 1 ? '' : 'es'} disponible${n === 1 ? '' : 's'}`;
  }

  function syncSelects() {
    ['operacion', 'tipo', 'ubicacion'].forEach(key => {
      $('#f-' + key).value = state[key];
    });
  }

  function applyFilters() {
    renderCatalog();
  }

  function fillUbicaciones() {
    const options = UBICACIONES.map(u => `<option value="${u}">${u}</option>`).join('');
    $('#f-ubicacion').insertAdjacentHTML('beforeend', options);
    $('#hs-ubicacion').insertAdjacentHTML('beforeend', options);
  }

  function bindFilters() {
    $('#filters').addEventListener('change', () => {
      state.operacion = $('#f-operacion').value;
      state.tipo = $('#f-tipo').value;
      state.ubicacion = $('#f-ubicacion').value;
      applyFilters();
    });
    $('#filters').addEventListener('reset', () => {
      state.operacion = state.tipo = state.ubicacion = '';
      requestAnimationFrame(applyFilters);
    });
    $('#empty-reset').addEventListener('click', () => {
      state.operacion = state.tipo = state.ubicacion = '';
      syncSelects();
      applyFilters();
    });
  }

  /* ---------- Buscador del hero ---------- */

  function bindHeroSearch() {
    $('#hero-search').addEventListener('submit', (e) => {
      e.preventDefault();
      state.operacion = $('#hs-operacion').value;
      state.tipo = $('#hs-tipo').value;
      state.ubicacion = $('#hs-ubicacion').value;
      syncSelects();
      applyFilters();
      $('#catalogo').scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth' });
    });
  }

  /* ---------- Formulario de contacto (demo) ---------- */

  function bindContactForm() {
    const form = $('#contact-form');
    const success = $('#form-success');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      success.hidden = false;
      form.reset();
    });
  }

  /* ---------- Navegación móvil ---------- */

  function bindNav() {
    const toggle = $('.nav-toggle');
    const list = $('#nav-list');
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      list.classList.toggle('is-open', !open);
    });
    list.addEventListener('click', (e) => {
      if (e.target.tagName === 'A') {
        toggle.setAttribute('aria-expanded', 'false');
        list.classList.remove('is-open');
      }
    });
  }

  /* ---------- Animaciones de aparición (sutiles, con prefers-reduced-motion) ---------- */

  function prefersReduced() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function bindReveal() {
    if (prefersReduced() || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    $$('.prop-card, .section-head, .about-media, .about-copy, .contact-form, .contact-info')
      .forEach(el => { el.classList.add('reveal'); io.observe(el); });
  }

  /* ---------- Init ---------- */

  document.addEventListener('DOMContentLoaded', () => {
    fillUbicaciones();
    renderFeatured();
    renderCatalog();
    bindFilters();
    bindHeroSearch();
    bindContactForm();
    bindNav();
    bindReveal();
    $('#year').textContent = new Date().getFullYear();
  });
})();