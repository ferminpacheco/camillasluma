/* =============================================
   LUMA — Datos de /camillas-electricas/ (propuesta 2026-11)
   Apéndice C del pedido (Tarsán, 27/11/2026). Las preguntas NO viven acá:
   siguen en el front matter de camillas-electricas/index.njk (alimentan el
   schema FAQPage) y no cambian.
   Precio: el mismo número de prueba que las fichas (ver _data/fichas.js).
   ============================================= */
const fichas = require("./fichas.js");

const MODELOS = [
  { name: "LUMA Premium", dGuia: "3 motores, botonera de pie y LED en la base.", url: "/camillas-electricas/premium/", aud: "Medicina estética y dermatología", tag: "MÁS ELEGIDA", dHome: "Para estética y cosmetología", d: "3 motores, botonera de pie y LED en la base. El modelo insignia.", precio: fichas.premium.precio, img: "/images/luma-premium/luma-premium-blanca-7.webp", pos: "50% 60%", alt: "Camilla eléctrica LUMA Premium blanca en un consultorio" },
  { name: "LUMA Gold", dGuia: "Set dorado con silla y LUMA Cart Gold.", url: "/camillas-electricas/luma-gold/", aud: "Medicina estética y dermatología", tag: "SET COMPLETO", dHome: "Con silla y Cart Gold", d: "Set dorado: camilla, silla profesional y LUMA Cart Gold.", precio: fichas.gold.precio, img: "/images/luma-gold/portada-luma-gold.webp", pos: "50% 50%", alt: "Set LUMA Gold: camilla eléctrica de base dorada, silla profesional y carrito auxiliar" },
  { name: "LUMA One", dGuia: "La entrada a la línea LUMA.", url: "/camillas-electricas/one/", aud: "Centros de estética", tag: "ENTRADA", dHome: "La eléctrica de entrada", d: "3 motores. La entrada a la línea LUMA.", precio: fichas.one.precio, img: "/images/luma-one/luma-one-9.webp", pos: "38% 50%", alt: "Camilla eléctrica LUMA One de 3 motores" },
  { name: "LUMA Ginecológica", dGuia: "Botonera de pie y pierneras removibles.", url: "/camillas-electricas/ginecologica/", aud: "Ginecología y consultorio general", tag: "NUEVA", dHome: "Con botonera de pie", d: "Botonera de pie y pierneras removibles. Doble uso.", precio: fichas.ginecologica.precio, img: "/images/luma-ginecologica/luma-ginecologica-pie-14.webp", pos: "50% 50%", alt: "Camilla ginecológica eléctrica LUMA en un consultorio" },
];

const SI = "Sí";
const NO = "—";

module.exports = {
  modelos: MODELOS,

  // «¿Para quién es cada una?»: en escritorio, 3 tarjetas; en celular, 3
  // pestañas (`tab`) que arrancan en Medicina estética (`inicial`).
  guia: [
    { tab: "Ginecología", esp: "Ginecología y consultorio general", icon: "stethoscope", modelos: [MODELOS[3]] },
    { tab: "Medicina estética", esp: "Medicina estética y dermatología", icon: "user-doctor", modelos: [MODELOS[0], MODELOS[1]], inicial: true },
    { tab: "Centros estéticos", esp: "Centros de estética", icon: "spa", modelos: [MODELOS[2]] },
  ],

  // Comparador. Ginecológica: «Botonera de pie» Sí (modelo nuevo GINGAL 1,
  // confirmado por Micaela el 18/11 — docs/luma-ginecologica-ficha-tecnica.md).
  // En celular se comparan dos a la vez: `inicialA` y `inicialB` (índices).
  columnas: ["Premium", "Gold", "One", "Ginecológica"],
  inicialA: 0,
  inicialB: 3,
  filas: [
    { k: "Motores", v: ["3 independientes", "3 independientes", "3 independientes", "3 independientes"] },
    { k: "Control remoto manual", v: [SI, SI, SI, SI] },
    { k: "Botonera de pie", v: [SI, SI, SI, SI] },
    { k: "Colores", v: ["Blanco · Beige · Negro", "Dorado", "Blanco", "Blanco"] },
    { k: "Pierneras", v: [NO, NO, NO, "Ajustables y removibles"] },
    { k: "LED en la base", v: [SI, SI, SI, SI] },
    { k: "Silla profesional", v: [NO, "Incluida (dorada)", NO, NO] },
    { k: "Carrito auxiliar", v: [NO, "LUMA Cart Gold", NO, NO] },
  ],

  // Franja de 4 ítems (reemplaza a «Qué mirar» y a «Garantía y envíos»).
  franja: [
    { icon: "shield-alt", t: "12 meses de garantía", d: "Motores y sistema eléctrico incluidos" },
    { icon: "truck", t: "Envíos a todo el país", d: "Gratis a CABA y GBA" },
    { icon: "map-marker-alt", t: "Showrooms en CABA", d: "Palermo y Belgrano, con turno" },
    { icon: "whatsapp", t: "Asesoramiento directo", d: "Por WhatsApp, Lun a Vie 8 a 17 hs" },
  ],
};
