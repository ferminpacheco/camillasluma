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
  window.__pSinMovimiento = sinMovimiento;
})();
