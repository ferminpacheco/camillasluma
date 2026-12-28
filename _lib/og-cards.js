/* =============================================
   OG CARDS — genera las imágenes de compartir (Open Graph / Twitter).

   Uso:   npm run og

   Escribe /images/og/*.jpg. NO se corre en cada build: las tarjetas se
   versionan como cualquier otra imagen. Correlo solo cuando cambia una
   foto de origen o se suma una página, y commiteá el resultado.

   ── POR QUÉ JPEG Y NO WEBP ──────────────────────────────────────────
   Excepción deliberada a la convención de "todo WebP" del proyecto, de
   la misma clase que el favicon PNG (ver la nota en base.njk).

   El canal de venta de LUMA es WhatsApp. El crawler que arma la preview
   de un link en WhatsApp es poco confiable con WebP: en varios clientes
   la tarjeta sale sin imagen. Facebook y LinkedIn sí lo soportan, pero
   no vale la pena arriesgar justo el canal que más importa por ahorrar
   unos KB en una imagen que el visitante nunca descarga navegando.
   NO convertir esta carpeta a WebP.

   ── LOS DOS TRATAMIENTOS ────────────────────────────────────────────
   1. "foto"   — recorte a sangre de una foto apaisada.
      Se usa cuando la carpeta tiene una imagen 16:9 (ar ~1.79): recortarla
      a 1200x630 (ar 1.905) cuesta 6% del alto, o sea nada. Es el caso de
      los 7 productos y los 2 hubs.
      ⚠️ NO alimentar este tratamiento con una imagen cuadrada: recortar
      1024x1024 a 1200x630 se come el 48% del alto y parte el producto al
      medio. Si mañana falta la apaisada, usar "lienzo", no la cuadrada.

   2. "lienzo" — foto sangrada a la derecha sobre fondo de marca + logo.
      Rescata las fuentes que no se pueden recortar (verticales) y las
      páginas que no tienen foto de producto. Es el caso de /nosotros/
      (las fotos de RADLA son todas verticales) y /garantia/.
   ============================================= */

const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const RAIZ = path.join(__dirname, "..");
const SALIDA = path.join(RAIZ, "images", "og");

const W = 1200;
const H = 630;

/* --fondo del design system (tokens.css). Si se confirma {{HEX_OFICIALES}}
   y cambia, actualizar acá también: esto no lee el CSS. */
const FONDO = { r: 237, g: 232, b: 228, alpha: 1 };

/* Calidad alta a propósito: la imagen se ve una sola vez, grande, en la
   preview de un chat. No es un asset de navegación, no compite por LCP. */
const JPEG = { quality: 86, chromaSubsampling: "4:4:4", mozjpeg: true };

/* ── Mapa de páginas ──────────────────────────────────────────────────
   `src` es siempre la imagen MÁS APAISADA de la carpeta del producto.
   El número entre paréntesis es la relación de aspecto del origen. */
const PAGINAS = [
  {
    /* La home comparte fuente con el hub de camillas a propósito: las dos
       comunican la línea completa, no un modelo. Antes usaba la foto de la
       Premium y quedaba idéntica a /camillas-electricas/premium/, que es
       la URL que sí tiene que apropiarse de esa imagen.
       Desde dic-2026 la home NO usa esta tarjeta: comparte
       /images/og/home-2026-12.jpg, que es un archivo fijo. home.jpg se
       sigue generando y no se borra. */
    salida: "home.jpg",
    tratamiento: "foto",
    src: "images/banner-home-one-premium.webp", // 1.58 · sin la Ginecológica vieja
    alt: "Línea de camillas eléctricas LUMA en un consultorio de estética.",
  },
  {
    salida: "camillas-electricas.jpg",
    tratamiento: "foto",
    src: "images/banner-home-one-premium.webp", // 1.58 · sin la Ginecológica vieja
    alt: "Línea de camillas eléctricas LUMA.",
  },
  {
    salida: "premium.jpg",
    tratamiento: "foto",
    src: "images/luma-premium/luma-premium-blanca-7.webp", // 1.77
    alt: "Camilla eléctrica LUMA Premium de 3 motores, blanca, en un consultorio.",
  },
  {
    salida: "luma-gold.jpg",
    tratamiento: "foto",
    src: "images/luma-gold/banner-luma-gold-2.webp", // 1.79
    alt: "Set LUMA Gold en un consultorio: camilla eléctrica de base dorada, silla profesional y carrito LUMA Cart Gold.",
  },
  {
    salida: "one.jpg",
    /* Tapizado blanco (LUMA, 30/11): la One en el showroom, en lienzo. */
    tratamiento: "lienzo",
    src: "images/luma-one/luma-one-marmol-sillon.webp", // 1.00
    alt: "Camilla eléctrica LUMA One de 3 motores en un consultorio de estética.",
  },
  {
    salida: "ginecologica.jpg",
    /* Modelo nuevo con botonera de pie (nov-2026): el proveedor solo
       mandó fotos cuadradas, así que va en lienzo, no en foto. */
    tratamiento: "lienzo",
    src: "images/luma-ginecologica/luma-ginecologica-pie-01.webp", // 1.00
    alt: "Camilla ginecológica eléctrica LUMA con pierneras ajustables.",
  },
  {
    salida: "carritos-auxiliares.jpg",
    tratamiento: "foto",
    src: "images/banner-carritos-cart-tech-1.webp", // 1.67 · sin el Cart Gold
    alt: "Carritos auxiliares LUMA para cabinas de estética.",
  },
  {
    salida: "luma-cart.jpg",
    tratamiento: "foto",
    src: "images/luma-cart/luma-cart-6.webp", // 1.79
    alt: "LUMA Cart, carrito auxiliar blanco de diseño curvo para estética.",
  },
  {
    salida: "luma-tech.jpg",
    tratamiento: "foto",
    src: "images/luma-tech/luma-tech-8.webp", // 1.79
    alt: "LUMA Tech, carrito reforzado para aparatología estética.",
  },
  {
    salida: "luminarias.jpg",
    tratamiento: "foto",
    src: "images/luma-luminarias/hf_20260814_234902_10a5b3ee-af42-4349-a93c-af481c88e31a.webp", // 1.79 — plano cerrado del arco LED
    alt: "Luminaria LED LUMA para consultorio de estética.",
  },
  {
    /* Post del blog "precio de una camilla eléctrica". Base con botonera de
       pie, control remoto y LED: muestra justo lo que el artículo explica.
       Es 2.33, así que `cover` recorta ~18% a los costados; el detalle
       queda centrado. No reutiliza la OG de ninguna ficha. */
    salida: "precio-camilla-electrica.jpg",
    tratamiento: "foto",
    src: "images/luma-one/luma-one-10.webp", // 2.33
    alt: "Base de una camilla eléctrica LUMA con botonera de pie y control remoto en un consultorio.",
  },
  {
    /* Post del blog "cómo elegir una camilla para medicina estética".
       Camilla en posición semirreclinada: es la posición que el artículo
       explica. Es 2.33, así que `cover` recorta ~18% a los costados.
       No reutiliza la OG de ninguna ficha. */
    salida: "camilla-medicina-estetica.jpg",
    tratamiento: "foto",
    src: "images/luma-one/luma-one-8.webp", // 2.33
    alt: "Camilla eléctrica LUMA en posición semirreclinada en un centro de medicina estética.",
  },
  {
    /* Post del blog "cómo elegir una camilla ginecológica". Escena IA
       (Higgsfield, desde fotos reales) del consultorio completo, elegida por
       Tomy el 10-12-2026. 4:3 (1.33): en foto perdería 30% del alto, va en lienzo. */
    salida: "como-elegir-camilla-ginecologica.jpg",
    tratamiento: "lienzo",
    src: "images/luma-ginecologica/luma-ginecologica-consultorio-completo.webp", // 1.33
    alt: "Camilla ginecológica eléctrica LUMA en un consultorio ginecológico con carrito auxiliar, lámpara de examen y escritorio.",
  },
  {
    /* Post del blog "cómo elegir una camilla dermatológica". Premium blanca
       en posición plana, la del examen de piel de cuerpo entero. Es
       cuadrada (1.00): en "foto" el recorte se come la base y la botonera,
       así que va en lienzo. No reutiliza la OG de ninguna ficha. */
    salida: "como-elegir-camilla-dermatologica.jpg",
    tratamiento: "lienzo",
    src: "images/luma-premium/luma-premium-blanca-5.webp", // 1.00
    alt: "Camilla eléctrica LUMA Premium blanca en posición plana en un consultorio.",
  },
  {
    /* Post del blog "cómo elegir una camilla para consultorio médico".
       La One dentro de un consultorio. Cuadrada (1.00) como la de la
       dermatológica, así que va en lienzo por el mismo motivo: en "foto"
       el recorte se come la base. La ficha One usa la -9, el post de
       estética la -8 y el de precio la -10, así que no se repite ninguna. */
    salida: "como-elegir-camilla-consultorio-medico.jpg",
    tratamiento: "lienzo",
    src: "images/luma-one/luma-one-5.webp", // 1.00
    alt: "Camilla eléctrica LUMA One en un consultorio médico.",
  },
  {
    /* Post del blog "cómo elegir un carrito auxiliar para estética". El
       LUMA Tech en un consultorio con aparatología. Es apaisada (1.79), así
       que va en "foto": el recorte a 1200x630 cuesta ~6% del alto. La OG
       de la ficha Tech usa la -8, así que no se repite. */
    salida: "como-elegir-carrito-auxiliar-estetica.jpg",
    tratamiento: "foto",
    src: "images/luma-tech/luma-tech-10.webp", // 1.79
    alt: "Carrito auxiliar LUMA Tech junto a equipos de aparatología en un consultorio de estética.",
  },
  {
    /* Post del blog "camilla fija, hidráulica o eléctrica". La Premium
       blanca semirreclinada, con la luz LED de la base encendida: el post
       habla también de diseño e iluminación. Cuadrada (1.00), va en lienzo.
       En la ficha Premium es foto de contenido, no OG (la OG es la -7). */
    salida: "camilla-fija-hidraulica-o-electrica.jpg",
    tratamiento: "lienzo",
    src: "images/luma-premium/luma-premium-blanca-1.webp", // 1.00
    alt: "Camilla eléctrica LUMA Premium blanca con iluminación LED en la base, en un gabinete de estética.",
  },
  {
    /* Post del blog "cómo elegir una lámpara para consultorio estético".
       La Luminaria LED LUMA blanca junto a una camilla en un gabinete de
       estética. Cuadrada (1.00), va en lienzo. En la ficha de luminarias
       es el fondo del CTA de cierre, no la OG (la OG es la del arco LED). */
    salida: "como-elegir-lampara-consultorio-estetico.jpg",
    tratamiento: "lienzo",
    src: "images/luma-luminarias/hf_20260814_234841_f9447d71-9773-424a-87bc-beea4a9f98d3.webp", // 1.00
    alt: "Lámpara para consultorio estético junto a una camilla eléctrica LUMA.",
  },
  {
    /* Post del blog "medidas de una camilla". Foto real del showroom de
       Belgrano: Premium blanca, arco LED y logo LUMA. Apaisada (1.78), va en
       foto. Antes era la premium-blanca-2, que repetía la del post del 13-11. */
    salida: "medidas-de-una-camilla.jpg",
    tratamiento: "foto",
    src: "images/showroom-belgrano.webp", // 1.78
    alt: "Camilla eléctrica LUMA Premium blanca con arco de luz LED en el showroom de LUMA en Belgrano.",
  },
  {
    /* Post del blog "partes de una camilla ginecológica". Escena IA
       (Higgsfield, desde fotos reales) en consultorio con luz natural,
       elegida por Tomy el 10-12-2026. 4:3 (1.33): en foto perdería 30% del alto, va en lienzo. */
    salida: "partes-camilla-ginecologica.jpg",
    tratamiento: "lienzo",
    src: "images/luma-ginecologica/luma-ginecologica-consultorio-dia.webp", // 1.33
    alt: "Camilla ginecológica LUMA con pierneras, reposabrazos y luz LED en la base, en un consultorio con luz natural.",
  },
  {
    /* Post del blog "tipos de camilla". La One sobre mármol
       (recorte 4:3 de la imagen de su ficha). Apaisada (1.33), va en foto. */
    salida: "tipos-de-camilla.jpg",
    tratamiento: "foto",
    src: "images/tipos-de-camilla-luma.webp", // 1.33
    alt: "Camilla eléctrica LUMA One blanca con reposabrazos y luz LED en la base, en un consultorio con piso de mármol.",
  },
  {
    /* Las fotos de stand son verticales (ar 0.55-0.75). Recortarlas se
       comería el 61% del alto, así que van en lienzo.
       La foto vive en /images/the-global-plastic-surgery/ desde el
       25-08-2026 (se movió de /images/radla/), pero sigue siendo la del
       stand de RADLA: por eso el alt la nombra. */
    salida: "nosotros.jpg",
    tratamiento: "lienzo",
    src: "images/the-global-plastic-surgery/00-stand-camilla-premium-mostrador-atencion.webp",
    alt: "Stand de LUMA en el congreso RADLA con una camilla eléctrica Premium.",
  },
  {
    /* No hay foto de producto que represente la garantía sin ser
       arbitraria: tarjeta de marca, solo el logo. */
    salida: "garantia.jpg",
    tratamiento: "marca",
    alt: "LUMA — Camillas eléctricas y equipamiento médico estético.",
  },
  {
    /* Fallback: lo usa cualquier página que no declare `ogImage`.
       Es la red de seguridad para que no vuelva a pasar lo de H-02. */
    salida: "default.jpg",
    tratamiento: "marca",
    alt: "LUMA — Camillas eléctricas y equipamiento médico estético.",
  },
];

/* ── Tratamientos ─────────────────────────────────────────────────── */

/* Recorte a sangre, centrado. `cover` recorta el excedente por el lado
   largo; con un origen 16:9 eso son unos pocos píxeles arriba y abajo. */
async function foto(src) {
  return sharp(path.join(RAIZ, src))
    .resize({ width: W, height: H, fit: "cover", position: "centre" })
    .png()
    .toBuffer();
}

/* Foto sangrada a la derecha, fundida con el lienzo por un degradado, y
   el logo a la izquierda. El degradado evita el borde duro que delata el
   recorte pegado; como las fotos de producto tienen fondo claro, la
   costura no se ve. */
async function lienzo(src) {
  /* Ancho fijo del panel. Sin esto, una fuente muy vertical (RADLA es
     852x1551) escalada solo por alto da un panel de 346px — el 29% de la
     tarjeta — y la foto queda como una tirita al costado del logo. */
  const PANEL = 620;

  const img = await sharp(path.join(RAIZ, src))
    .resize({ width: PANEL, height: H, fit: "cover", position: "centre" })
    .toBuffer();
  const im = await sharp(img).metadata();

  const degradado = Buffer.from(
    `<svg width="${im.width}" height="${H}">
       <defs><linearGradient id="g" x1="0" x2="1">
         <stop offset="0" stop-color="rgb(237,232,228)" stop-opacity="1"/>
         <stop offset="0.3" stop-color="rgb(237,232,228)" stop-opacity="0"/>
       </linearGradient></defs>
       <rect width="${im.width}" height="${H}" fill="url(#g)"/>
     </svg>`
  );
  const fundida = await sharp(img).composite([{ input: degradado }]).toBuffer();

  const logo = await sharp(path.join(RAIZ, "images/logo_luma_2.webp"))
    .resize({ width: 330, fit: "inside" })
    .toBuffer();
  const lm = await sharp(logo).metadata();

  return sharp({ create: { width: W, height: H, channels: 4, background: FONDO } })
    .composite([
      { input: fundida, left: W - im.width, top: 0 },
      { input: logo, left: 78, top: Math.round((H - lm.height) / 2) },
    ])
    .png()
    .toBuffer();
}

/* Solo el logo, centrado sobre el fondo de marca. */
async function marca() {
  const logo = await sharp(path.join(RAIZ, "images/logo_luma_2.webp"))
    .resize({ width: 460, fit: "inside" })
    .toBuffer();
  const lm = await sharp(logo).metadata();

  return sharp({ create: { width: W, height: H, channels: 4, background: FONDO } })
    .composite([
      { input: logo, left: Math.round((W - lm.width) / 2), top: Math.round((H - lm.height) / 2) },
    ])
    .png()
    .toBuffer();
}

/* ── Generación ───────────────────────────────────────────────────── */

const TRATAMIENTOS = { foto, lienzo, marca };

module.exports = async function generar() {
  fs.mkdirSync(SALIDA, { recursive: true });

  const hechas = [];
  for (const p of PAGINAS) {
    if (p.src && !fs.existsSync(path.join(RAIZ, p.src))) {
      throw new Error(`Falta la imagen de origen de ${p.salida}: ${p.src}`);
    }

    const buf = await TRATAMIENTOS[p.tratamiento](p.src);
    const destino = path.join(SALIDA, p.salida);
    await sharp(buf).jpeg(JPEG).toFile(destino);

    hechas.push({
      archivo: p.salida,
      tratamiento: p.tratamiento,
      kb: Math.round(fs.statSync(destino).size / 1024),
    });
  }
  return hechas;
};

/* Ejecutable directo: node _lib/og-cards.js */
if (require.main === module) {
  module.exports()
    .then((hechas) => {
      for (const h of hechas) {
        console.log(h.archivo.padEnd(26) + h.tratamiento.padEnd(9) + h.kb + " KB");
      }
      console.log(`\n${hechas.length} tarjetas en /images/og/`);
    })
    .catch((e) => {
      console.error("ERROR:", e.message);
      process.exit(1);
    });
}
