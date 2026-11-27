/* =============================================
   LUMA — Propuesta web 2026-11
   Comportamientos de las páginas rediseñadas. Cada bloque se fija si su
   elemento existe y, si no, no hace nada: el archivo carga en todo el sitio.
   Corre después de main.js (los dos con defer), así que los links a wa.me
   ya tienen su «Consulta #CODE».
   ============================================= */
(function () {
  'use strict';

  var sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var escritorio = window.matchMedia('(min-width: 900px)');
  var raiz = document.body;

  /* ── Ficha: galería con miniaturas, puntos o colores ──────────── */
  document.querySelectorAll('[data-p-galeria]').forEach(function (gal) {
    var slides = gal.querySelectorAll('[data-p-slide]');
    var botones = gal.querySelectorAll('[data-p-ir]');
    var num = gal.querySelector('[data-p-num]');
    var label = gal.querySelector('[data-p-label]');
    var total = slides.length;
    var actual = 0;
    if (total < 2) return;

    function ir(i) {
      actual = (i + total) % total;
      slides.forEach(function (s, k) {
        var on = k === actual;
        s.classList.toggle('is-activa', on);
        if (on) s.removeAttribute('aria-hidden'); else s.setAttribute('aria-hidden', 'true');
        // Las fotos que no se ven arrancan lazy: al mostrarlas se piden ya.
        if (on) { var img = s.querySelector('img'); if (img) img.loading = 'eager'; }
      });
      botones.forEach(function (b) {
        var on = Number(b.dataset.pIr) === actual;
        b.classList.toggle('is-activo', on);
        if (b.hasAttribute('aria-pressed')) b.setAttribute('aria-pressed', on ? 'true' : 'false');
        if (on && b.dataset.label && label) label.textContent = b.dataset.label;
      });
      if (num) num.textContent = actual + 1;
    }

    botones.forEach(function (b) {
      b.addEventListener('click', function () { ir(Number(b.dataset.pIr)); });
    });
    var ant = gal.querySelector('[data-p-ant]');
    var sig = gal.querySelector('[data-p-sig]');
    if (ant) ant.addEventListener('click', function () { ir(actual - 1); });
    if (sig) sig.addEventListener('click', function () { ir(actual + 1); });

    // Deslizar con el dedo sobre la foto.
    var foto = gal.querySelector('.p-ficha-foto');
    var x0 = null;
    foto.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    foto.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) ir(actual + (dx < 0 ? 1 : -1));
      x0 = null;
    }, { passive: true });
  });

  /* ── Ficha: barra fija ────────────────────────────────────────
     Aparece cuando «Pedí tu cotización» salió de la vista por arriba y se
     va cuando el footer entra en pantalla (así no tapa el footer). Mientras
     está visible la barra, o el mismo «Pedí tu cotización», se esconde el
     flotante de WhatsApp: es el mismo botón y taparía la primera pantalla. */
  var barra = document.querySelector('[data-p-barra]');
  var cotizar = document.querySelector('[data-p-cotizar]');
  if (barra && cotizar && 'IntersectionObserver' in window) {
    var botonFuera = false;
    var botonVisible = true;
    var footerVisible = false;
    var boton = barra.querySelector('a');

    function pintarBarra() {
      var ver = botonFuera && !footerVisible;
      barra.classList.toggle('is-visible', ver);
      barra.setAttribute('aria-hidden', ver ? 'false' : 'true');
      if (boton) boton.tabIndex = ver ? 0 : -1;
      raiz.classList.toggle('p-oculta-wa', ver || botonVisible);
    }

    new IntersectionObserver(function (e) {
      // Fuera de la vista y por arriba (ya lo pasó al scrollear).
      botonVisible = e[0].isIntersecting;
      botonFuera = !e[0].isIntersecting && e[0].boundingClientRect.top < 0;
      pintarBarra();
    }).observe(cotizar);

    var footer = document.querySelector('footer');
    if (footer) {
      new IntersectionObserver(function (e) {
        footerVisible = e[0].isIntersecting;
        pintarBarra();
      }).observe(footer);
    }
  }

  /* ── Ficha técnica: acordeón en celular, abierta en escritorio ── */
  var specs = document.querySelectorAll('[data-p-spec]');
  if (specs.length) {
    function abrirSpecs() {
      specs.forEach(function (d, i) {
        if (escritorio.matches) d.open = true;
        else d.open = i === 0;
      });
    }
    abrirSpecs();
    escritorio.addEventListener('change', abrirSpecs);
    specs.forEach(function (d) {
      d.querySelector('summary').addEventListener('click', function (e) {
        if (escritorio.matches) e.preventDefault();
      });
    });
  }

  window.__pSinMovimiento = sinMovimiento;
})();
