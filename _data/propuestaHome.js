/* =============================================
   LUMA — Datos de la home (propuesta 2026-11)
   Apéndice B del pedido (Tarsán, 27/11/2026).

   Banner (desde el 30/11 en /camillas-electricas/, components/
   p-banner-modelos.njk): recortes de /images/home/recorte-*.webp (rembg
   isnet-general-use, alfa < 25 a 0, 800 px de ancho). Premium:
   recorte-premium-base-real (02/12, comentarios de Micaela: columna
   redondeada, luz cálida en la base y botonera, como la real). Gold: camilla-luma-gold-1. One: luma-one-blanca-sillon
   (01/12). Ginecológica: luma-ginecologica-marmol (01/12).
   `spots`: x / y en % de la caja de la foto. Los 2 primeros se ven en
   celular; el tercero (`soloEscritorio`) solo en escritorio.
   La camilla se desliza para pasar a la otra, pero NO gira: queda pendiente hasta tener fotos en
   360° o un modelo 3D.
   ============================================= */
const camillas = require("./propuestaCamillas.js");

module.exports = {
  /* Banner de la categoría con el render de mármol de cada modelo (04/12):
     un cuadro fijo por modelo, el mismo ángulo en los 4 (`inicio` de
     _data/visor360.js, hoy 030). Con `false` vuelve a los recortes de
     arriba (img / spots). `cajaRender`: dónde está la camilla en el cuadro 030
     [x0, x1, y0, y1] en fracciones de la foto (medido a ojo con margen),
     para encuadrarla entera. Los puntos del render (`spotsRender`) van en % de
     la foto entera 16:9 (1600 × 900), no de la caja: así sirven igual en
     escritorio (foto a pantalla completa) y en celular (tarjeta 4:3).
     Puntos ubicados sobre los renders de mármol definitivos (07/12). Si
     cambian los renders o el cuadro `inicio`, hay que revisarlos. */
  bannerRender: true,

  banner: [
    {
      tab: "PREMIUM", mark: "PREMIUM", name: "LUMA Premium", d: "Medicina estética y dermatología",
      url: "/camillas-electricas/premium/",
      img: "/images/home/recorte-premium-base-real.webp", alt: "Camilla eléctrica LUMA Premium blanca con luz cálida en la base", w: 325,
      codigo: "premium", cajaRender: [0.26, 0.76, 0.17, 0.89], altRender: "Camilla eléctrica LUMA Premium blanca con luz cálida en la base, en un consultorio de mármol",
      spotsRender: [
        { x: 50, y: 77, t: "Botonera de pie", side: "right" },
        { x: 33, y: 26, t: "Respaldo 0°–90°", tEsc: "Respaldo y piernas 0°–90°", side: "right" },
        { x: 44, y: 71, t: "Luz LED en la base", side: "left", soloEscritorio: true },
      ],
      spots: [
        { x: 46, y: 88, t: "Botonera de pie", side: "right" },
        { x: 14, y: 12, t: "Respaldo 0°–90°", tEsc: "Respaldo y piernas 0°–90°", side: "right" },
        { x: 70, y: 82, t: "Luz LED en la base", side: "right", soloEscritorio: true },
      ],
    },
    {
      tab: "GOLD", mark: "GOLD", name: "LUMA Gold", d: "Camilla dorada, con silla y carrito auxiliar Gold",
      url: "/camillas-electricas/luma-gold/",
      img: "/images/home/recorte-gold-base.webp", alt: "Camilla eléctrica LUMA Gold con base dorada", w: 310,
      codigo: "gold", cajaRender: [0.26, 0.76, 0.17, 0.91], altRender: "Camilla eléctrica LUMA Gold con base dorada, en un consultorio de mármol",
      spotsRender: [
        { x: 39, y: 77, t: "Base dorada", side: "right" },
        { x: 52, y: 64, t: "Control remoto", side: "right" },
        { x: 33, y: 26, t: "Respaldo y piernas 0°–90°", side: "right", soloEscritorio: true },
      ],
      spots: [
        { x: 72, y: 86, t: "Base dorada", side: "left" },
        { x: 35, y: 58, t: "Control remoto", side: "right" },
        { x: 16, y: 10, t: "Respaldo y piernas 0°–90°", side: "right", soloEscritorio: true },
      ],
    },
    {
      tab: "ONE", mark: "ONE", name: "LUMA One", d: "Medicina estética y centros de estética",
      url: "/camillas-electricas/one/",
      img: "/images/home/recorte-one-sillon.webp", alt: "Camilla eléctrica LUMA One blanca de 3 motores en posición sillón", w: 300,
      codigo: "one", cajaRender: [0.30, 0.83, 0.06, 0.88], altRender: "Camilla eléctrica LUMA One blanca en posición sillón, en un consultorio de mármol",
      spotsRender: [
        { x: 35, y: 37, t: "Reposabrazos removibles", side: "right" },
        { x: 48, y: 77, t: "Botonera de pie", side: "right" },
        { x: 76, y: 54, t: "Apoyapiernas partido", side: "left", soloEscritorio: true },
      ],
      spots: [
        { x: 50, y: 37, t: "Reposabrazos removibles", side: "left" },
        { x: 50, y: 95, t: "Botonera de pie", side: "right" },
        // En celular la etiqueta taparía el apoyapiernas: solo escritorio.
        { x: 10, y: 52, t: "Apoyapiernas partido", side: "right", soloEscritorio: true },
      ],
    },
    {
      tab: "GINECOLÓGICA", mark: "GINECO", name: "LUMA Ginecológica", d: "Con botonera de pie",
      url: "/camillas-electricas/ginecologica/",
      img: "/images/home/recorte-ginecologica-marmol.webp", alt: "Camilla ginecológica eléctrica LUMA con pierneras", w: 262,
      codigo: "ginecologica", cajaRender: [0.30, 0.74, 0.03, 0.88], altRender: "Camilla ginecológica eléctrica LUMA con pierneras, en un consultorio de mármol",
      spotsRender: [
        { x: 70, y: 42, t: "Pierneras removibles", side: "left" },
        { x: 50, y: 75, t: "Botonera de pie", side: "right" },
        { x: 44, y: 68, t: "LED en la base", side: "left", soloEscritorio: true },
      ],
      spots: [
        { x: 86, y: 44, t: "Pierneras removibles", side: "left" },
        { x: 24, y: 93, t: "Botonera de pie", side: "right" },
        { x: 33, y: 81, t: "LED en la base", side: "right", soloEscritorio: true },
      ],
    },
  ],

  // «Elegí tu camilla»: la primera foto del listado, la etiqueta de arriba
  // y la etiqueta de público (la misma guía del listado).
  modelos: camillas.modelos,

  lineas: [
    { name: "Camillas eléctricas", d: "Premium · Gold · One · Ginecológica. Tres motores, diseño minimalista y garantía oficial.", cta: "Ver modelos →", url: "/camillas-electricas/", img: "/images/luma-premium/luma-premium-blanca-2.webp", alt: "Camilla eléctrica LUMA Premium en un consultorio" },
    { name: "Carritos auxiliares", d: "Cart · Tech. Diseño curvo, movilidad y funcionalidad para tu cabina.", cta: "Ver modelos →", url: "/carritos-auxiliares/", img: "/images/luma-cart/image-6.webp", alt: "Carrito auxiliar LUMA Cart" },
    { name: "Luminarias", d: "Luz profesional de precisión. Tres colores de luz y aro que gira 360°, en blanco y negro.", cta: "Ver luminaria →", url: "/luminarias/", img: "/images/luma-luminarias/luminaria-blanca-1.webp", alt: "Luminaria LED LUMA blanca en un consultorio" },
  ],

  // Congresos: especialidad y nombre de _data/congresos.js; foto de portada
  // del pedido y, donde el pedido la acorta, su descripción (`d`).
  congresosFoto: {
    radla: { img: "/images/radla/13-stand-completo-frente.webp", alt: "Stand de LUMA en RADLA" },
    baas: { img: "/images/baas/03-stand-camilla-premium-carros.webp", alt: "Stand de LUMA en el BAAS International Congress" },
    masterhub: { img: "/images/masterhub/01-stand-camillas-high-y-premium.webp", alt: "Stand de LUMA en Masterhub", d: "Congreso de referencia en rejuvenecimiento facial no quirúrgico de Latinoamérica, dirigido por el Dr. Fernando Felice." },
    "global-plastic-surgery-congress": { img: "/images/the-global-plastic-surgery/00-stand-camilla-premium-mostrador-atencion.webp", alt: "Stand de LUMA en The Global Plastic Surgery Congress", d: "Organizado por la ASPS en alianza con SACPER. Fue el primer congreso que la ASPS realizó fuera de Estados Unidos." },
  },
};
