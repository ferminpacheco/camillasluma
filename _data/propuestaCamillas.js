/* =============================================
   LUMA — Datos de /camillas-electricas/ (propuesta 2026-11)
   Apéndice C del pedido (Tarsán, 27/11/2026). Las preguntas NO viven acá:
   siguen en el front matter de camillas-electricas/index.njk (alimentan el
   schema FAQPage) y no cambian.
   Precio: el mismo número de prueba que las fichas (ver _data/fichas.js).
   ============================================= */
const fichas = require("./fichas.js");

const MODELOS = [
  { name: "LUMA Premium", url: "/camillas-electricas/premium/", aud: "Medicina estética y dermatología", tag: "MÁS ELEGIDA", dHome: "Para estética y cosmetología", d: "3 motores, botonera de pie y LED en la base. El modelo insignia.", precio: fichas.premium.precio, img: "/images/luma-premium/luma-premium-blanca-7.webp", pos: "50% 60%", alt: "Camilla eléctrica LUMA Premium blanca en un consultorio" },
  { name: "LUMA Gold", url: "/camillas-electricas/luma-gold/", aud: "Medicina estética y dermatología", tag: "SET COMPLETO", dHome: "Con silla y Cart Gold", d: "Set dorado: camilla, silla profesional y LUMA Cart Gold.", precio: fichas.gold.precio, img: "/images/luma-gold/portada-luma-gold.webp", pos: "50% 50%", alt: "Set LUMA Gold: camilla eléctrica de base dorada, silla profesional y carrito auxiliar" },
  { name: "LUMA One", url: "/camillas-electricas/one/", aud: "Centros de estética", tag: "ENTRADA", dHome: "La eléctrica de entrada", d: "3 motores. La entrada a la línea LUMA.", precio: fichas.one.precio, img: "/images/luma-one/luma-one-9.webp", pos: "38% 50%", alt: "Camilla eléctrica LUMA One de 3 motores" },
  { name: "LUMA Ginecológica", url: "/camillas-electricas/ginecologica/", aud: "Ginecología y consultorio general", tag: "NUEVA", dHome: "Con botonera de pie", d: "Botonera de pie y pierneras removibles. Doble uso.", precio: fichas.ginecologica.precio, img: "/images/luma-ginecologica/luma-ginecologica-pie-14.webp", pos: "50% 50%", alt: "Camilla ginecológica eléctrica LUMA en un consultorio" },
];

const CK = { ok: true, t: "" };
const NO = { ok: false, t: "—" };
const T = (t) => ({ ok: false, t });

module.exports = {
  modelos: MODELOS,

  guia: [
    { esp: "Ginecología y consultorio general", icon: "stethoscope", modelos: [MODELOS[3]] },
    { esp: "Medicina estética y dermatología", icon: "user-doctor", modelos: [MODELOS[0], MODELOS[1]] },
    { esp: "Centros de estética", icon: "spa", modelos: [MODELOS[2]] },
  ],

  pilares: [
    { icon: "sliders", t: "3 motores independientes", d: "Altura, respaldo y piernas se regulan por separado, sin mover al paciente." },
    { icon: "gem", t: "Diseño que eleva tu consultorio", d: "Líneas minimalistas y acabados premium que se notan desde la entrada." },
    { icon: "truck", t: "Disponible en Argentina", d: "Stock real y entrega rápida, sin los costos ni las demoras de importar." },
  ],

  // Comparador. Ginecológica: «Botonera de pie» ✓ (modelo nuevo GINGAL 1,
  // confirmado por Micaela el 18/11 — docs/luma-ginecologica-ficha-tecnica.md).
  columnas: ["Premium", "Gold", "One", "Ginecológica"],
  filas: [
    { k: "Motores", v: [T("3 independientes"), T("3 independientes"), T("3 independientes"), T("3 independientes")] },
    { k: "Control remoto manual", v: [CK, CK, CK, CK] },
    { k: "Botonera de pie", v: [CK, CK, CK, CK] },
    { k: "Colores", v: [T("Blanco · Beige · Negro"), T("Dorado"), T("Blanco"), T("Blanco")] },
    { k: "Pierneras", v: [NO, NO, NO, T("Ajustables y removibles")] },
    { k: "LED en base", v: [CK, CK, CK, CK] },
    { k: "Silla profesional", v: [NO, T("Incluida (dorada)"), NO, NO] },
    { k: "Carrito auxiliar", v: [NO, T("LUMA Cart Gold incluido"), NO, NO] },
    { k: "Para quién", v: [T("Medicina estética y dermatología"), T("Medicina estética y dermatología"), T("Centros de estética"), T("Ginecología y consultorio general")] },
  ],

  // «Servicio técnico» es el texto que ya está publicado hoy en esta página
  // (solo lo que dice /garantia/). No sumar detalles de postventa.
  mirar: [
    { icon: "sliders", t: "Cantidad de motores", d: "Con 3 motores regulás altura, respaldo y piernas por separado. Todas las LUMA los tienen." },
    { icon: "shield-alt", t: "Garantía", d: "Fijate cuánto dura y qué cubre. En LUMA: 12 meses, con motores y sistema eléctrico." },
    { icon: "screwdriver-wrench", t: "Servicio técnico", d: "Preguntá quién la repara y si tiene costo. En LUMA, durante la garantía, no tiene costo." },
    { icon: "box-open", t: "Qué trae incluido", d: "Compará el equipo completo. La Premium trae remoto, botonera y cobertor; la Gold suma silla y Cart." },
    { icon: "map-marker-alt", t: "Probala antes de comprar", d: "Nada reemplaza moverla vos. Showrooms en Palermo y Belgrano, con turno previo." },
  ],

  garantiaEnvios: [
    { icon: "shield-alt", t: "Garantía oficial de 12 meses.", d: "Incluye motores y sistema eléctrico." },
    { icon: "truck", t: "Envíos a todo el país.", d: "Gratis a CABA y GBA." },
    { icon: "chair", t: "Silla profesional incluida.", d: "En la línea LUMA Gold." },
    { icon: "map-marker-alt", t: "Showrooms en CABA.", d: "Para probar antes de comprar." },
  ],
};
