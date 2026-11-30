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

  /* ── Home: banner con las 4 camillas ──────────────────────────
     Scrollear hacia abajo pasa por las 4 camillas y recién después sigue
     la página: el banner queda pegado arriba (sticky) dentro de
     [data-p-banner-pista], que mide una pantalla más 3,5 tramos de scroll.
     Las pestañas y el deslizar a los costados llevan el scroll al tramo de
     esa camilla, así scroll y camilla nunca se desincronizan. Por eso ya
     no rota sola. Sin la pista (o sin JS) queda el banner de antes, que
     rota cada 5 s. El flotante de WhatsApp aparece recién cuando el banner
     sale de la vista. */
  var banner = document.querySelector('[data-p-banner]');
  if (banner) {
    var bslides = banner.querySelectorAll('[data-p-bslide]');
    var btabs = banner.querySelectorAll('[data-p-btab]');
    var bActual = 0;
    var bTimer = 0;
    var bPausas = {};
    var pista = banner.closest('[data-p-banner-pista]');
    var porScroll = !!pista;
    if (porScroll) pista.classList.add('is-scroll');

    // Alto de scroll que le toca a cada camilla y dónde arranca la pista.
    function bTramo() { return (pista.offsetHeight - window.innerHeight) / (bslides.length - 0.5); }
    function bInicio() { return pista.getBoundingClientRect().top + window.scrollY; }
    function bLimitar(i) { return Math.max(0, Math.min(bslides.length - 1, i)); }

    // Camilla i: con la pista, se mueve el scroll a su tramo (sin animar,
    // para no pasar por las del medio); sin pista, se cambia directo.
    function bElegir(i) {
      if (!porScroll) { bIr(i); bProgramar(); return; }
      i = bLimitar(i);
      var html = document.documentElement;
      var antes = html.style.scrollBehavior;
      html.style.scrollBehavior = 'auto';
      window.scrollTo(0, Math.round(bInicio() + i * bTramo()));
      html.style.scrollBehavior = antes;
      bIr(i);
    }

    function bIr(i) {
      bActual = (i + bslides.length) % bslides.length;
      bslides.forEach(function (s, k) {
        var on = k === bActual;
        s.classList.toggle('is-activa', on);
        if (on) s.removeAttribute('aria-hidden'); else s.setAttribute('aria-hidden', 'true');
        s.querySelectorAll('a').forEach(function (a) { a.tabIndex = on ? 0 : -1; });
      });
      btabs.forEach(function (t, k) {
        t.classList.toggle('is-activa', k === bActual);
        t.setAttribute('aria-selected', k === bActual ? 'true' : 'false');
      });
    }

    function bProgramar() {
      clearInterval(bTimer);
      if (porScroll || sinMovimiento || Object.keys(bPausas).length) return;
      bTimer = setInterval(function () { bIr(bActual + 1); }, 5000);
    }
    function bPausar(m) { bPausas[m] = 1; bProgramar(); }
    function bSeguir(m) { delete bPausas[m]; bProgramar(); }

    btabs.forEach(function (t) {
      t.addEventListener('click', function () { bElegir(Number(t.dataset.pBtab)); });
    });

    if (porScroll) {
      var bPendiente = false;
      function bAlScroll() {
        bPendiente = false;
        var i = bLimitar(Math.floor((window.scrollY - bInicio()) / bTramo() + 0.5));
        if (i !== bActual) bIr(i);
      }
      window.addEventListener('scroll', function () {
        if (bPendiente) return;
        bPendiente = true;
        requestAnimationFrame(bAlScroll);
      }, { passive: true });
      bAlScroll();
    }

    /* Deslizar (dedo, mouse o trackpad) pasa a la camilla siguiente o a la
       anterior. La camilla acompaña el arrastre y vuelve a su lugar si no
       llega a 40 px. Tocarlo pausa la rotación 8 s. El scroll vertical sigue
       andando por el touch-action: pan-y del CSS. */
    var UMBRAL = 40;
    var arrastre = null;
    var toqueTimer = 0;

    function camillaActual() { return bslides[bActual].querySelector('.p-banner-camilla'); }
    function mover(el, dx, animar) {
      if (!el) return;
      el.style.transition = animar && !sinMovimiento ? 'transform 260ms cubic-bezier(0.23, 1, 0.32, 1)' : 'none';
      el.style.transform = dx ? 'translateX(' + dx + 'px)' : '';
    }
    function pausarPorToque() {
      bPausar('toque');
      clearTimeout(toqueTimer);
      toqueTimer = setTimeout(function () { bSeguir('toque'); }, 8000);
    }

    banner.addEventListener('pointerdown', function (e) {
      if (e.button > 0 || e.target.closest('a, button')) return;
      pausarPorToque();
      arrastre = { id: e.pointerId, x0: e.clientX, y0: e.clientY, dx: 0, activo: false, el: camillaActual() };
    });
    banner.addEventListener('pointermove', function (e) {
      if (!arrastre || e.pointerId !== arrastre.id) return;
      var dx = e.clientX - arrastre.x0;
      var dy = e.clientY - arrastre.y0;
      if (!arrastre.activo) {
        if (Math.abs(dx) < 6) return;
        // Gesto vertical con el mouse: no es un deslizar.
        if (Math.abs(dy) > Math.abs(dx)) { arrastre = null; return; }
        arrastre.activo = true;
        try { banner.setPointerCapture(e.pointerId); } catch (err) {}
        banner.classList.add('is-arrastrando');
      }
      arrastre.dx = dx;
      if (!sinMovimiento) mover(arrastre.el, dx, false);
    });
    function soltar(e) {
      if (!arrastre || (e && e.pointerId !== arrastre.id)) return;
      var a = arrastre;
      arrastre = null;
      banner.classList.remove('is-arrastrando');
      if (!a.activo) return;
      var destino = bActual + (a.dx < 0 ? 1 : -1);
      // Con la pista no da la vuelta: antes de la primera o después de la
      // última, la camilla vuelve a su lugar.
      if (porScroll && bLimitar(destino) === bActual) destino = null;
      if (Math.abs(a.dx) >= UMBRAL && e.type === 'pointerup' && destino !== null) {
        bElegir(destino);
        // La anterior se desvanece donde quedó y después vuelve a su lugar.
        setTimeout(function () { mover(a.el, 0, false); }, sinMovimiento ? 0 : 620);
      } else {
        mover(a.el, 0, true);
      }
      pausarPorToque();
    }
    banner.addEventListener('pointerup', soltar);
    banner.addEventListener('pointercancel', soltar);
    // Las fotos no se arrastran como archivo.
    banner.addEventListener('dragstart', function (e) { e.preventDefault(); });

    // Trackpad: deslizar con dos dedos hacia los costados.
    var ruedaAcum = 0;
    var ruedaFin = 0;
    var ruedaBloqueo = false;
    banner.addEventListener('wheel', function (e) {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      pausarPorToque();
      clearTimeout(ruedaFin);
      ruedaFin = setTimeout(function () { ruedaAcum = 0; ruedaBloqueo = false; }, 180);
      if (ruedaBloqueo) return;
      ruedaAcum += e.deltaX;
      if (Math.abs(ruedaAcum) >= UMBRAL) {
        ruedaBloqueo = true;
        bElegir(bActual + (ruedaAcum > 0 ? 1 : -1));
        ruedaAcum = 0;
      }
    }, { passive: false });
    banner.addEventListener('mouseenter', function () { bPausar('hover'); });
    banner.addEventListener('mouseleave', function () { bSeguir('hover'); });
    banner.addEventListener('focusin', function () { bPausar('foco'); });
    banner.addEventListener('focusout', function (e) { if (!banner.contains(e.relatedTarget)) bSeguir('foco'); });
    document.addEventListener('visibilitychange', function () { document.hidden ? bPausar('oculta') : bSeguir('oculta'); });

    if ('IntersectionObserver' in window) {
      raiz.classList.add('p-oculta-wa');
      new IntersectionObserver(function (e) {
        var visible = e[0].isIntersecting;
        visible ? bSeguir('fuera') : bPausar('fuera');
        raiz.classList.toggle('p-oculta-wa', visible);
      }, { threshold: 0.15 }).observe(banner);
    }
    bProgramar();
  }

  /* ── Home: «Leer más» de ¿Por qué LUMA? ───────────────────────
     Los dos párrafos ya están en el HTML; el botón solo los muestra en
     lugar de la oración corta. */
  document.querySelectorAll('[data-p-leer]').forEach(function (caja) {
    var boton = caja.querySelector('[data-p-leer-boton]');
    var texto = caja.querySelector('[data-p-leer-texto]');
    if (!boton) return;
    boton.addEventListener('click', function () {
      var abrir = boton.getAttribute('aria-expanded') !== 'true';
      caja.classList.toggle('is-abierto', abrir);
      boton.setAttribute('aria-expanded', abrir ? 'true' : 'false');
      if (texto) texto.textContent = abrir ? 'Leer menos' : 'Leer más';
    });
  });

  /* ── Flotante de WhatsApp oculto hasta pasar un bloque ─────────
     Una página marca con [data-p-wa-despues] el punto desde el que el
     flotante puede aparecer (en /camillas-electricas/, después de la guía
     «¿Para quién es cada una?», que en celular quedaba tapada). El botón se
     muestra recién cuando esa marca salió por arriba de la pantalla, o sea
     cuando la guía ya quedó atrás. */
  var waDespues = document.querySelector('[data-p-wa-despues]');
  if (waDespues && 'IntersectionObserver' in window) {
    raiz.classList.add('p-oculta-wa');
    new IntersectionObserver(function (e) {
      var guiaAtras = !e[0].isIntersecting && e[0].boundingClientRect.top < 0;
      raiz.classList.toggle('p-oculta-wa', !guiaAtras);
    }).observe(waDespues);
  }

  /* ── Todas las camillas: pestañas de «¿Para quién es cada una?» ──
     En celular y tablet se ve una sola tarjeta; en escritorio, las tres
     (CSS). */
  document.querySelectorAll('[data-p-para]').forEach(function (caja) {
    var tabs = caja.querySelectorAll('[data-p-para-tab]');
    var cards = caja.querySelectorAll('[data-p-para-card]');
    function elegir(i) {
      tabs.forEach(function (t, k) {
        t.classList.toggle('is-activa', k === i);
        t.setAttribute('aria-selected', k === i ? 'true' : 'false');
        t.tabIndex = k === i ? 0 : -1;
      });
      cards.forEach(function (c, k) { c.classList.toggle('is-activa', k === i); });
    }
    tabs.forEach(function (t, k) {
      t.addEventListener('click', function () { elegir(k); });
      t.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        var n = (k + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
        elegir(n); tabs[n].focus();
      });
    });
  });

  /* ── Todas las camillas: comparador de dos en celular ───────────── */
  document.querySelectorAll('[data-p-comp]').forEach(function (caja) {
    caja.querySelectorAll('[data-p-comp-lado]').forEach(function (sel) {
      sel.addEventListener('change', function () {
        var lado = sel.dataset.pCompLado;
        var i = Number(sel.value);
        caja.querySelectorAll('[data-p-comp-valor="' + lado + '"]').forEach(function (dd) {
          dd.textContent = dd.dataset.valores.split('|')[i];
        });
      });
    });
  });

  /* ── Flotante de WhatsApp oculto mientras se ve un banner ───────
     [data-p-wa-tapa] (banners de /nosotros/, /camillas-electricas/ y
     /carritos-auxiliares/): ahí ya está «Pedí tu cotización» y el flotante
     taparía los botones en celular. */
  var waTapa = document.querySelector('[data-p-wa-tapa]');
  if (waTapa && 'IntersectionObserver' in window) {
    raiz.classList.add('p-oculta-wa');
    new IntersectionObserver(function (e) {
      raiz.classList.toggle('p-oculta-wa', e[0].isIntersecting);
    }, { threshold: 0.15 }).observe(waTapa);
  }

  window.__pSinMovimiento = sinMovimiento;
})();
