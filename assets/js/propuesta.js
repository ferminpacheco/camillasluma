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

  /* ── Ficha: galería ─────────────────────────────────────────────
     Flechas, puntos o miniaturas, deslizar (dedo, mouse o trackpad) y el
     visor grande al tocar la foto. Con colores (Premium) cada color tiene
     su grupo de fotos (data-p-grupo): las flechas recorren solo ese grupo
     y el contador cuenta solo esas. */
  var UMBRAL_GAL = 40;

  // Deslizar a los costados sobre `el`: dedo/mouse (pointer) y trackpad
  // (wheel horizontal). `paso(+1|-1)` pasa de foto. El scroll vertical
  // sigue funcionando (touch-action: pan-y en el CSS).
  function deslizable(el, paso) {
    var ini = null;
    var huboGesto = false;
    el.addEventListener('pointerdown', function (e) {
      if (e.button > 0 || e.target.closest('button:not([data-p-abrir]), a')) return;
      ini = { id: e.pointerId, x: e.clientX, y: e.clientY };
      huboGesto = false;
    });
    el.addEventListener('pointerup', function (e) {
      if (!ini || e.pointerId !== ini.id) return;
      var dx = e.clientX - ini.x;
      var dy = e.clientY - ini.y;
      ini = null;
      if (Math.abs(dx) >= UMBRAL_GAL && Math.abs(dx) > Math.abs(dy)) {
        huboGesto = true;
        paso(dx < 0 ? 1 : -1);
      }
    });
    el.addEventListener('pointercancel', function () { ini = null; });
    // Un deslizar no es un click (no abre el visor).
    el.addEventListener('click', function (e) {
      if (huboGesto) { e.stopPropagation(); e.preventDefault(); huboGesto = false; }
    }, true);
    el.addEventListener('dragstart', function (e) { e.preventDefault(); });
    var acum = 0, bloqueo = false, fin = 0;
    el.addEventListener('wheel', function (e) {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      clearTimeout(fin);
      fin = setTimeout(function () { acum = 0; bloqueo = false; }, 180);
      if (bloqueo) return;
      acum += e.deltaX;
      if (Math.abs(acum) >= UMBRAL_GAL) { bloqueo = true; paso(acum > 0 ? 1 : -1); acum = 0; }
    }, { passive: false });
  }

  // Visor: uno solo por página, se arma la primera vez que se abre.
  var visor = null;
  function abrirVisor(fotos, desde, alCambiar) {
    if (!visor) {
      visor = document.createElement('div');
      visor.className = 'p-visor';
      visor.setAttribute('role', 'dialog');
      visor.setAttribute('aria-modal', 'true');
      visor.setAttribute('aria-label', 'Fotos');
      visor.hidden = true;
      visor.innerHTML =
        '<div class="p-visor-escena" data-v-escena><img class="p-visor-img" alt="" data-v-img></div>' +
        '<button type="button" class="p-visor-cerrar" data-v-cerrar aria-label="Cerrar">' + icono('xmark') + '</button>' +
        '<button type="button" class="p-visor-flecha p-visor-flecha--ant" data-v-ant aria-label="Foto anterior">' + icono('chevron-left') + '</button>' +
        '<button type="button" class="p-visor-flecha p-visor-flecha--sig" data-v-sig aria-label="Foto siguiente">' + icono('chevron-right') + '</button>' +
        '<span class="p-visor-contador" aria-live="polite" data-v-num></span>';
      document.body.appendChild(visor);
    }
    var img = visor.querySelector('[data-v-img]');
    var num = visor.querySelector('[data-v-num]');
    var ant = visor.querySelector('[data-v-ant]');
    var sig = visor.querySelector('[data-v-sig]');
    var i = desde;
    var foco = document.activeElement;

    function mostrar(k) {
      i = (k + fotos.length) % fotos.length;
      var f = fotos[i];
      img.removeAttribute('srcset');
      img.src = f.src;
      if (f.srcset) { img.srcset = f.srcset; img.sizes = '100vw'; }
      img.alt = f.alt;
      num.textContent = (i + 1) + ' / ' + fotos.length;
      if (alCambiar) alCambiar(i);
    }
    var varias = fotos.length > 1;
    ant.hidden = sig.hidden = num.hidden = !varias;

    function cerrar() {
      visor.classList.remove('is-abierto');
      document.documentElement.classList.remove('p-visor-abierto');
      document.removeEventListener('keydown', teclas);
      visor.onclick = null;
      setTimeout(function () { if (!visor.classList.contains('is-abierto')) visor.hidden = true; }, sinMovimiento ? 0 : 220);
      if (foco && foco.focus) foco.focus({ preventScroll: true });
    }
    function teclas(e) {
      if (e.key === 'Escape') cerrar();
      else if (e.key === 'ArrowRight' && varias) mostrar(i + 1);
      else if (e.key === 'ArrowLeft' && varias) mostrar(i - 1);
      else if (e.key === 'Tab') {
        // El foco queda adentro del visor.
        var bs = [].filter.call(visor.querySelectorAll('button'), function (b) { return !b.hidden; });
        var p = bs.indexOf(document.activeElement);
        e.preventDefault();
        bs[(p + (e.shiftKey ? -1 : 1) + bs.length) % bs.length].focus();
      }
    }
    // Click afuera de la foto (en el fondo borroso) o en la cruz: cierra.
    visor.onclick = function (e) {
      if (e.target.closest('[data-v-cerrar]')) return cerrar();
      if (e.target.closest('[data-v-ant]')) return mostrar(i - 1);
      if (e.target.closest('[data-v-sig]')) return mostrar(i + 1);
      if (!e.target.closest('[data-v-img]')) cerrar();
    };
    if (!visor.dataset.deslizable) {
      visor.dataset.deslizable = '1';
      deslizable(visor.querySelector('[data-v-escena]'), function (d) { if (visor.pasar) visor.pasar(d); });
    }
    visor.pasar = function (d) { if (varias) mostrar(i + d); };

    mostrar(i);
    visor.hidden = false;
    document.documentElement.classList.add('p-visor-abierto');
    requestAnimationFrame(function () { visor.classList.add('is-abierto'); });
    document.addEventListener('keydown', teclas);
    visor.querySelector('[data-v-cerrar]').focus({ preventScroll: true });
  }

  // Íconos del visor: se copian de los que ya están en la página (el
  // shortcode {% icono %} los deja como <i class="icono fa-…">).
  function icono(nombre) {
    var i = document.querySelector('i.fa-' + nombre);
    if (i) {
      // Sin las clases del lugar de origen (la cruz del menú está oculta).
      var copia = i.cloneNode(true);
      copia.className = 'icono fa-' + nombre;
      return copia.outerHTML;
    }
    return nombre === 'xmark' ? '×' : (nombre === 'chevron-left' ? '‹' : '›');
  }

  document.querySelectorAll('[data-p-galeria]').forEach(function (gal) {
    var slides = [].slice.call(gal.querySelectorAll('[data-p-slide]'));
    var puntos = gal.querySelectorAll('[data-p-ir]');
    var colores = gal.querySelectorAll('[data-p-color]');
    var num = gal.querySelector('[data-p-num]');
    var total = gal.querySelector('[data-p-total]');
    var label = gal.querySelector('[data-p-label]');
    var ant = gal.querySelector('[data-p-ant]');
    var sig = gal.querySelector('[data-p-sig]');
    var foto = gal.querySelector('.p-ficha-foto');
    var actual = 0;
    var grupo = slides[0].dataset.pGrupo || null;

    // Índices de las fotos del grupo activo (o todas).
    function delGrupo() {
      return slides.map(function (s, k) { return k; }).filter(function (k) {
        return !grupo || slides[k].dataset.pGrupo === grupo;
      });
    }

    function ir(k) {
      actual = k;
      var lista = delGrupo();
      slides.forEach(function (s, n) {
        var on = n === actual;
        s.classList.toggle('is-activa', on);
        if (on) s.removeAttribute('aria-hidden'); else s.setAttribute('aria-hidden', 'true');
        if (on) { var im = s.querySelector('img'); if (im) im.loading = 'eager'; }
      });
      // La siguiente también se pide ya, así el cambio no espera la red.
      var proxima = slides[lista[(lista.indexOf(actual) + 1) % lista.length]];
      if (proxima) { var pi = proxima.querySelector('img'); if (pi) pi.loading = 'eager'; }
      puntos.forEach(function (b) {
        var on = Number(b.dataset.pIr) === actual;
        b.classList.toggle('is-activo', on);
        if (b.hasAttribute('aria-pressed')) b.setAttribute('aria-pressed', on ? 'true' : 'false');
        if (b.dataset.pGrupo) b.hidden = b.dataset.pGrupo !== grupo;
      });
      colores.forEach(function (b) {
        var on = b.dataset.pColor === grupo;
        b.classList.toggle('is-activo', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      if (label) label.textContent = slides[actual].dataset.label || '';
      if (num) num.textContent = lista.indexOf(actual) + 1;
      if (total) total.textContent = lista.length;
      if (ant) ant.hidden = sig.hidden = lista.length < 2;
    }

    function paso(d) {
      var lista = delGrupo();
      if (lista.length < 2) return;
      var p = lista.indexOf(actual);
      ir(lista[(p + d + lista.length) % lista.length]);
    }

    puntos.forEach(function (b) {
      b.addEventListener('click', function () { ir(Number(b.dataset.pIr)); });
    });
    colores.forEach(function (b) {
      b.addEventListener('click', function () {
        // La foto que se ve pasa a la misma posición en el color elegido.
        var pos = Math.max(0, delGrupo().indexOf(actual));
        grupo = b.dataset.pColor;
        var lista = delGrupo();
        ir(lista[Math.min(pos, lista.length - 1)]);
      });
    });
    if (ant) ant.addEventListener('click', function () { paso(-1); });
    if (sig) sig.addEventListener('click', function () { paso(1); });
    deslizable(foto, paso);

    // Tocar la foto la abre en el visor, con las fotos del grupo activo.
    var abrir = gal.querySelector('[data-p-abrir]');
    if (abrir) abrir.addEventListener('click', function () {
      var lista = delGrupo();
      var fotos = lista.map(function (k) {
        var im = slides[k].querySelector('img');
        return { src: im.getAttribute('src'), srcset: im.getAttribute('srcset'), alt: im.alt };
      });
      abrirVisor(fotos, lista.indexOf(actual), function (p) { ir(lista[p]); });
    });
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

  /* ── Banner con las 4 camillas (/camillas-electricas/) ──────────
     Desde el 02/12 la plantilla ya no lleva [data-p-banner-pista] ni
     [data-p-rota]: no cambia con el scroll vertical ni rota sola. Queda el
     código de esos modos por si se vuelven a pedir.
     ─────────────────────────────────────────────────────────────── */
  /* (Antes:)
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

    /* Render de mármol (bannerRender): las fotos de los modelos que no se
       ven arrancan sin src (data-src / data-srcset) y se piden después del
       load, o antes si la persona elige ese modelo. */
    function bCargar(s) {
      s.querySelectorAll('source[data-srcset]').forEach(function (f) { f.srcset = f.dataset.srcset; f.removeAttribute('data-srcset'); });
      s.querySelectorAll('img[data-srcset]').forEach(function (im) { im.srcset = im.dataset.srcset; im.removeAttribute('data-srcset'); });
      s.querySelectorAll('img[data-src]').forEach(function (im) { im.src = im.dataset.src; im.removeAttribute('data-src'); });
    }
    function bCargarTodas() { bslides.forEach(bCargar); }
    if (document.readyState === 'complete') setTimeout(bCargarTodas, 200);
    else window.addEventListener('load', function () { setTimeout(bCargarTodas, 200); });

    function bIr(i) {
      bActual = (i + bslides.length) % bslides.length;
      bCargar(bslides[bActual]);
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
      // Sin rotación automática (02/12, comentarios de Micaela): la camilla
      // cambia solo con las pestañas o deslizando a los costados.
      if (!banner.hasAttribute('data-p-rota')) return;
      if (porScroll || sinMovimiento || Object.keys(bPausas).length) return;
      bTimer = setInterval(function () { bIr(bActual + 1); }, 5000);
    }
    function bPausar(m) { bPausas[m] = 1; bProgramar(); }
    function bSeguir(m) { delete bPausas[m]; bProgramar(); }

    btabs.forEach(function (t) {
      t.addEventListener('click', function () { bElegir(Number(t.dataset.pBtab)); });
    });

    /* Celular: medir para que nada se superponga (ver .is-medido en el CSS).
       El bloque del nombre puede ocupar 2 o 3 renglones según el ancho, y en
       pantallas bajas (iPhone SE) la camilla tiene que achicarse. */
    var tabsCaja = banner.querySelector('.p-banner-tabs');
    var titCaja = banner.querySelector('.p-banner-tabs-titulo');
    var esEscritorio = window.matchMedia('(min-width: 900px)');
    function bMedir() {
      if (esEscritorio.matches) { banner.classList.remove('is-medido'); return; }
      var alto = 0;
      banner.querySelectorAll('.p-banner-info').forEach(function (i) { alto = Math.max(alto, i.offsetHeight); });
      banner.style.setProperty('--info-h', alto + 'px');
      banner.style.setProperty('--tabs-h', (tabsCaja ? tabsCaja.offsetHeight : 40) + 'px');
      banner.style.setProperty('--cam-h', '9999px');
      banner.classList.add('is-medido');
      var escena = banner.querySelector('.p-banner-slide.is-activa .p-banner-escena') || banner.querySelector('.p-banner-escena');
      if (!titCaja || !escena) return;
      // Render (07/12): la foto vertical cubre todo el banner y no se mide;
      // solo hace falta el alto de «Nuestros modelos:» para la tarjeta de
      // vidrio (.p-banner-vidrio).
      if (banner.classList.contains('p-banner--render')) {
        banner.style.setProperty('--tit-h', titCaja.offsetHeight + 'px');
        // La camilla ocupa del 32 % al 70 % del alto de la foto vertical:
        // se centra en el hueco entre el header y la tarjeta de vidrio, sin
        // que la foto deje de cubrir el banner (pantallas bajas: sube).
        var lienzo = banner.querySelector('.p-banner-lienzo');
        var vidrio = banner.querySelector('.p-banner-slide.is-activa .p-banner-vidrio') || banner.querySelector('.p-banner-vidrio');
        if (lienzo && vidrio) {
          banner.style.removeProperty('--ly');
          var L = lienzo.offsetHeight, H = banner.clientHeight;
          var arriba = banner.getBoundingClientRect().top;
          var hueco0 = parseFloat(getComputedStyle(banner).getPropertyValue('--p-hh')) || 56;
          var hueco1 = vidrio.getBoundingClientRect().top - arriba;
          var ly = (hueco0 + hueco1) / 2 - 0.51 * L;
          banner.style.setProperty('--ly', Math.round(Math.min(0, Math.max(H - L, ly))) + 'px');
        }
        return;
      }
      // Debajo de la camilla van el reflejo y la plataforma: 70 px de aire.
      var libre = titCaja.getBoundingClientRect().top - escena.getBoundingClientRect().top - 70;
      banner.style.setProperty('--cam-h', Math.max(110, Math.round(libre)) + 'px');
    }
    bMedir();
    window.addEventListener('resize', bMedir);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(bMedir);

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

    function camillaActual() { return bslides[bActual].querySelector('.p-banner-camilla, .p-banner-cuadro'); }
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

    /* Solo un gesto claramente horizontal cambia de camilla: si el dedo se
       mueve más en vertical que en horizontal es scroll de la página (el
       touch-action: pan-y del CSS se lo deja al navegador) y el carrusel no
       se mueve. Hay que pasar 40 px a los costados para cambiar. La foto es
       un link a la ficha: se puede arrastrar desde ella, y si hubo
       arrastre el toque no abre la ficha. */
    var recienArrastrado = false;
    banner.addEventListener('pointerdown', function (e) {
      if (e.button > 0 || e.target.closest('a:not([data-p-bfoto]), button')) return;
      pausarPorToque();
      arrastre = { id: e.pointerId, x0: e.clientX, y0: e.clientY, dx: 0, dy: 0, activo: false, el: camillaActual() };
    });
    banner.addEventListener('click', function (e) {
      if (recienArrastrado && e.target.closest('[data-p-bfoto]')) { e.preventDefault(); }
    }, true);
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
      arrastre.dy = dy;
      if (!sinMovimiento) mover(arrastre.el, dx, false);
    });
    function soltar(e) {
      if (!arrastre || (e && e.pointerId !== arrastre.id)) return;
      var a = arrastre;
      arrastre = null;
      banner.classList.remove('is-arrastrando');
      if (!a.activo) return;
      recienArrastrado = true;
      setTimeout(function () { recienArrastrado = false; }, 350);
      var destino = bActual + (a.dx < 0 ? 1 : -1);
      // Con la pista no da la vuelta: antes de la primera o después de la
      // última, la camilla vuelve a su lugar.
      if (porScroll && bLimitar(destino) === bActual) destino = null;
      if (Math.abs(a.dx) >= UMBRAL && Math.abs(a.dx) > Math.abs(a.dy) && e.type === 'pointerup' && destino !== null) {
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

  /* ── Footer: Camillas, Carritos y Luminarias desplegables en celular ──
     Arrancan cerrados (sin JS quedan abiertos). En escritorio el CSS los
     muestra siempre abiertos y el botón no hace nada. */
  document.querySelectorAll('[data-pf-desp]').forEach(function (col) {
    var boton = col.querySelector('.pf-desp-boton');
    if (!boton) return;
    function poner(abierto) {
      col.classList.toggle('is-cerrado', !abierto);
      boton.setAttribute('aria-expanded', abierto ? 'true' : 'false');
    }
    var esc = window.matchMedia('(min-width: 1024px)');
    poner(esc.matches);
    esc.addEventListener('change', function () { poner(esc.matches); });
    boton.addEventListener('click', function () { if (!esc.matches) poner(col.classList.contains('is-cerrado')); });
  });

  /* ── Medición: eventos propios del sitio por dataLayer (GTM) ───────
     GTM los toma con un activador de «Evento personalizado» y los manda a
     GA4. NO se mandan por acá whatsapp_click ni visita_showroom_click:
     esos dos ya los dispara GTM con sus activadores de clic (wa.me y
     #showrooms) y se contarían doble. En staging no hay GTM: el push queda
     en el arreglo y no sale a ningún lado. */
  function medir(evento, datos) {
    try {
      window.dataLayer = window.dataLayer || [];
      var e = { event: evento };
      for (var k in datos) if (Object.prototype.hasOwnProperty.call(datos, k)) e[k] = datos[k];
      window.dataLayer.push(e);
    } catch (err) {}
  }
  // Links con data-evento="nombre" (+ data-ubicacion, data-modelo).
  document.querySelectorAll('[data-evento]').forEach(function (a) {
    a.addEventListener('click', function () {
      var d = { ubicacion: a.dataset.ubicacion || '' };
      if (a.dataset.modelo) d.modelo = a.dataset.modelo;
      medir(a.dataset.evento, d);
    });
  });

  /* ── Visor 360° ───────────────────────────────────────────────
     [data-p-360]: 36 fotos (una cada 10°) en data-dir, en 1600 px o 960 px
     (el mismo tamaño que eligió el navegador para la primera: 960 en
     celular). Se piden recién cuando el visor se acerca a la pantalla, y
     solo el de la pestaña visible (un panel [hidden] no se cruza con la
     pantalla). Primero 12 cuadros (uno cada 30°) para poder girar enseguida;
     después el resto. Mientras falta un cuadro se muestra el más cercano
     que ya bajó. Girar = arrastrar a los costados (dedo o mouse) o flechas
     del teclado. No gira sola (07/12, pedido de Tomás: sin botón «Girar
     sola» ni vuelta de muestra). Selector «Posición» (08/12) en las camillas
     con más de un juego de fotos: cambia de carpeta y mantiene el ángulo
     (medición: visor360_posicion). Sin JS queda la foto fija. Medición: visor360_giro una vez por modelo y por visita. */
  var visores360 = [];
  document.querySelectorAll('[data-p-360]').forEach(function (caja) {
    var escena = caja.querySelector('[data-p-360-escena]');
    var img = caja.querySelector('[data-p-360-img]');
    if (!escena || !img) return;
    var N = Number(caja.dataset.cuadros) || 36;
    var paso = 360 / N;
    var dir = caja.dataset.dir;
    var ver = caja.dataset.v ? '?v=' + caja.dataset.v : '';
    var modelo = caja.dataset.modelo || '';
    var i = Math.round((Number(caja.dataset.inicio) || 0) / paso) % N;
    var fotos = null, cargadas = 0, lista = false, tanda = 0;
    var agarre = null;
    var selPos = caja.querySelector('[data-p-360-posicion]');

    // Tamaño: el que ya eligió el navegador para la primera foto (960 en
    // celular, por el <picture>). Si todavía no la eligió, por el ancho.
    function sufijo() {
      if (img.currentSrc) return /-960\.webp/.test(img.currentSrc) ? '-960' : '';
      return window.matchMedia('(max-width: 899px)').matches ? '-960' : '';
    }
    function ruta(k, suf) { return dir + ('00' + Math.round(k * paso)).slice(-3) + suf + '.webp' + ver; }

    function pintar(k) {
      k = ((k % N) + N) % N;
      i = k;
      if (fotos) {
        // El cuadro pedido o, si todavía no bajó, el más cercano que ya está.
        for (var d = 0; d <= N / 2; d++) {
          var a = fotos[(k + d) % N], b = fotos[(k - d + N) % N];
          if (a.pLista) { img.src = a.src; break; }
          if (b.pLista) { img.src = b.src; break; }
        }
      }
      escena.setAttribute('aria-valuenow', Math.round(i * paso));
      escena.setAttribute('aria-valuetext', Math.round(i * paso) + ' grados');
    }

    function cargar() {
      if (fotos) return;
      var suf = sufijo();
      var miTanda = ++tanda;          // al cambiar de posición, la tanda vieja deja de contar
      fotos = [];
      caja.classList.add('is-cargando');
      // Desde acá manda el src que pone pintar(). Antes de sacar el srcset se
      // fija el src en el mismo tamaño, así el celular no baja la de 1600.
      img.src = ruta(i, suf);
      var fuente = img.parentNode && img.parentNode.querySelector('source');
      if (fuente) fuente.parentNode.removeChild(fuente);
      img.removeAttribute('srcset');
      img.decoding = 'sync';          // cambiar ya decodificada: sin parpadeo
      function una(f, ok) {
        if (miTanda !== tanda) return;
        f.pLista = ok;
        cargadas++;
        caja.style.setProperty('--p-360-avance', (cargadas / N).toFixed(3));
        if (cargadas === N) {
          lista = true;
          caja.classList.remove('is-cargando');
        }
      }
      for (var k = 0; k < N; k++) fotos.push(new Image());
      // Orden: cada 30° primero, después el resto.
      var orden = [];
      for (var r = 0; r < 3; r++) for (var k2 = r; k2 < N; k2 += 3) orden.push(k2);
      orden.forEach(function (k) {
        var f = fotos[k];
        f.onload = function () {
          if (f.decode) f.decode().then(function () { una(f, true); }, function () { una(f, true); });
          else una(f, true);
        };
        f.onerror = function () { una(f, false); };
        f.src = ruta(k, suf);
      });
    }

    // La persona lo usó (arrastre o teclado): una vez por modelo y
    // por visita, aunque el mismo modelo esté en dos visores de la página.
    function usado() {
      caja.classList.add('is-usado');
      if (caja.dataset.pMedido) return;
      caja.dataset.pMedido = '1';
      var clave = 'luma_v360_' + modelo;
      try { if (sessionStorage.getItem(clave)) return; sessionStorage.setItem(clave, '1'); } catch (e) {}
      medir('visor360_giro', { modelo: modelo });
    }

    escena.addEventListener('pointerdown', function (e) {
      if (e.button > 0) return;
      cargar(); usado();
      agarre = { id: e.pointerId, x: e.clientX, i: i };
      escena.classList.add('is-agarrada');
      try { escena.setPointerCapture(e.pointerId); } catch (err) {}
    });
    escena.addEventListener('pointermove', function (e) {
      if (!agarre || e.pointerId !== agarre.id) return;
      // Un ancho de la escena ≈ una vuelta menos un sexto.
      var px = Math.max(6, escena.clientWidth / N * 1.2);
      var k = agarre.i - Math.round((e.clientX - agarre.x) / px);
      if (((k % N) + N) % N !== i) pintar(k);
    });
    function soltar() { agarre = null; escena.classList.remove('is-agarrada'); }
    escena.addEventListener('pointerup', soltar);
    escena.addEventListener('pointercancel', soltar);
    escena.addEventListener('dragstart', function (e) { e.preventDefault(); });
    escena.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      cargar(); usado();
      pintar(i + (e.key === 'ArrowRight' ? 1 : -1));
    });

    // Posición (08/12): otra carpeta con la misma numeración; se queda en el
    // ángulo en el que estaba. Al abrir el selector se precarga el cuadro de
    // ese ángulo en las otras posiciones, así el cambio es instantáneo.
    if (selPos) {
      var precargar = function () {
        var suf = sufijo(), c = ('00' + Math.round(i * paso)).slice(-3);
        [].forEach.call(selPos.options, function (o) {
          if (!o.selected) new Image().src = o.value + c + suf + '.webp?v=' + o.dataset.v;
        });
      };
      selPos.addEventListener('pointerdown', precargar);
      selPos.addEventListener('focus', precargar);
      selPos.addEventListener('change', function () {
        var o = selPos.options[selPos.selectedIndex];
        dir = o.value;
        ver = o.dataset.v ? '?v=' + o.dataset.v : '';
        if (o.dataset.alt) img.alt = o.dataset.alt;
        fotos = null; cargadas = 0; lista = false;
        caja.style.setProperty('--p-360-avance', '0');
        cargar();
        medir('visor360_posicion', { modelo: modelo, posicion: o.dataset.clave });
      });
    }

    if ('IntersectionObserver' in window) {
      // A 150 px de entrar en pantalla: bajar las fotos (no antes: en /showroom/
      // el visor queda justo debajo del banner).
      new IntersectionObserver(function (e, obs) {
        if (e[0].isIntersecting) { cargar(); obs.disconnect(); }
      }, { rootMargin: '0px 0px 150px 0px' }).observe(caja);
    } else {
      cargar();
    }
    visores360.push({ caja: caja });
  });

  /* ── Showroom: pestañas de modelos del visor ─────────────────────
     /showroom/#gold abre esa camilla y baja hasta el visor (links desde las
     fichas o los anuncios). Ojo: main.js redirige #premium y #ginecologica
     a las fichas, pero solo en la home. */
  document.querySelectorAll('[data-p-sv]').forEach(function (sv) {
    var tabs = [].slice.call(sv.querySelectorAll('[data-p-sv-tab]'));
    var paneles = [].slice.call(sv.querySelectorAll('[data-p-sv-panel]'));
    function elegir(clave, foco) {
      tabs.forEach(function (t) {
        var on = t.dataset.pSvTab === clave;
        t.classList.toggle('is-activo', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        if (on && foco) t.focus();
      });
      paneles.forEach(function (p) { p.hidden = p.dataset.pSvPanel !== clave; });
      try { history.replaceState(null, '', '#' + clave); } catch (e) {}
    }
    tabs.forEach(function (t, n) {
      t.addEventListener('click', function () { elegir(t.dataset.pSvTab); });
      t.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        e.preventDefault();
        var m = (n + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
        elegir(tabs[m].dataset.pSvTab, true);
      });
    });
    var pedido = (location.hash || '').slice(1);
    if (pedido && tabs.some(function (t) { return t.dataset.pSvTab === pedido; })) {
      elegir(pedido);
      sv.scrollIntoView({ block: 'start' });
    }
  });

  window.__pSinMovimiento = sinMovimiento;
})();
