/* =============================================
   LUMA — Datos de la home (propuesta 2026-11)
   Apéndice B del pedido (Tarsán, 27/11/2026).

   Banner: recortes de /images/home/recorte-<modelo>.webp (rembg
   isnet-general-use, umbral 60 y alfa < 25 a 0, 800 px de ancho).
   `spots`: x / y en % de la caja de la foto. Los 2 primeros se ven en
   celular; el tercero (`soloEscritorio`) solo en escritorio.
   La camilla se desliza para pasar a la otra, pero NO gira: queda pendiente hasta tener fotos en
   360° o un modelo 3D.
   ============================================= */
const camillas = require("./propuestaCamillas.js");

module.exports = {
  banner: [
    {
      tab: "PREMIUM", mark: "PREMIUM", name: "LUMA Premium", d: "Medicina estética y dermatología",
      url: "/camillas-electricas/premium/",
      img: "/images/home/recorte-premium.webp", alt: "Camilla eléctrica LUMA Premium blanca", w: 325,
      spots: [
        { x: 40, y: 88, t: "Botonera de pie", side: "right" },
        { x: 15, y: 9, t: "Respaldo 0°–90°", tEsc: "Respaldo y piernas 0°–90°", side: "right" },
        { x: 72, y: 72, t: "Luz LED en la base", side: "right", soloEscritorio: true },
      ],
    },
    {
      tab: "GOLD", mark: "GOLD", name: "LUMA Gold", d: "Dorada, con silla y Cart Gold",
      url: "/camillas-electricas/luma-gold/",
      img: "/images/home/recorte-gold.webp", alt: "Camilla eléctrica LUMA Gold con base dorada", w: 310,
      spots: [
        { x: 52, y: 74, t: "Base dorada", side: "left" },
        { x: 32, y: 58, t: "Control remoto", side: "right" },
        { x: 20, y: 12, t: "Respaldo y piernas 0°–90°", side: "right", soloEscritorio: true },
      ],
    },
    {
      tab: "ONE", mark: "ONE", name: "LUMA One", d: "La eléctrica de entrada",
      url: "/camillas-electricas/one/",
      img: "/images/home/recorte-one.webp", alt: "Camilla eléctrica LUMA One de 3 motores", w: 300,
      spots: [
        { x: 84, y: 58, t: "Apoyapiernas partido", side: "left" },
        { x: 27, y: 81, t: "Botonera de pie", side: "right" },
        { x: 30, y: 20, t: "Reposabrazos removibles", side: "right", soloEscritorio: true },
      ],
    },
    {
      tab: "GINECOLÓGICA", mark: "GINECO", name: "LUMA Ginecológica", d: "Con botonera de pie",
      url: "/camillas-electricas/ginecologica/",
      img: "/images/home/recorte-ginecologica.webp", alt: "Camilla ginecológica eléctrica LUMA con pierneras", w: 262,
      spots: [
        { x: 88, y: 42, t: "Pierneras removibles", side: "left" },
        { x: 50, y: 93, t: "Botonera de pie", side: "left" },
        { x: 52, y: 80, t: "LED en la base", side: "right", soloEscritorio: true },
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

  datos: [
    { n: 3, t: "motores" },
    { n: 200, t: "kg de carga" },
    { n: 12, t: "meses de garantía" },
  ],
};
