/* =============================================
   IMÁGENES RESPONSIVE — versiones chicas para celular

   Uso:   npm run responsive

   Genera, al lado de cada original, versiones WebP más chicas:
     - Fotos del hero de las fichas (<section class="producto-hero">):
       <nombre>-480.webp y <nombre>-640.webp. El <img> las usa con srcset,
       así un celular baja ~40 KB en vez de la foto de 1024 px.
     - Fondos de hero de los hubs: <nombre>-800.webp (media query en CSS).

   NO se corre en cada build: se corre al cambiar una foto de hero y se
   commitea el resultado, igual que `npm run og`. Saltea lo que ya existe
   y es más nuevo que el original.
   ============================================= */

const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const RAIZ = path.join(__dirname, "..");
const FICHAS = [
  "camillas-electricas/premium/index.njk",
  "camillas-electricas/one/index.njk",
  "camillas-electricas/luma-gold/index.njk",
  "camillas-electricas/ginecologica/index.njk",
  "carritos-auxiliares/luma-cart/index.njk",
  "carritos-auxiliares/luma-tech/index.njk",
  "luminarias/index.njk",
];
const ANCHOS_HERO = [480, 640];
const DATOS_PROPUESTA = [
  "_data/fichas.js",
  "_data/propuestaHome.js",
  "_data/propuestaCamillas.js",
  "_data/consultorios.js",
];
const FONDOS_HUB = [
  ["images/banner-camillas-electricas.webp", 800],
  ["images/banner-home-one-premium.webp", 800],
  ["images/banner-home-escritorio.webp", 800],
  ["images/banner-home-4-camillas.webp", 800],
  ["images/banner-carritos-1.webp", 800],
  ["images/banner-carritos-cart-tech-1.webp", 800],
  ["images/banner-carritos-cart-tech-2.webp", 800],
];

async function generar(origen, ancho) {
  const destino = origen.replace(/\.webp$/, `-${ancho}.webp`);
  const absO = path.join(RAIZ, origen);
  const absD = path.join(RAIZ, destino);
  if (fs.existsSync(absD) && fs.statSync(absD).mtimeMs > fs.statSync(absO).mtimeMs) return;
  // Una foto que ya es igual o más chica que la variante no necesita copia.
  if ((await sharp(absO).metadata()).width <= ancho) return;
  const info = await sharp(absO)
    .resize({ width: ancho, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(absD);
  console.log(`✓  /${destino}  ${info.width}x${info.height}  ${Math.round(info.size / 1024)} KB`);
}

async function main() {
  const fotos = new Set();
  for (const ficha of FICHAS) {
    const html = fs.readFileSync(path.join(RAIZ, ficha), "utf8");
    const hero = html.match(/<section class="producto-hero">[\s\S]*?<\/section>/);
    if (!hero) continue;
    for (const m of hero[0].matchAll(/src="\/(images\/[^"]+\.webp)"/g)) fotos.add(m[1]);
  }
  /* Propuesta 2026-11: las páginas nuevas toman las fotos de los archivos
     de datos (fichas, home, listado), no del HTML. Toda ruta /images/*.webp
     que aparezca ahí también recibe sus versiones de 480 y 640. */
  for (const datos of DATOS_PROPUESTA) {
    const archivo = path.join(RAIZ, datos);
    if (!fs.existsSync(archivo)) continue;
    const texto = fs.readFileSync(archivo, "utf8");
    for (const m of texto.matchAll(/["'\/](images\/[^"'\s]+\.webp)/g)) {
      if (fs.existsSync(path.join(RAIZ, m[1]))) fotos.add(m[1]);
    }
  }
  for (const foto of fotos) for (const ancho of ANCHOS_HERO) await generar(foto, ancho);
  for (const [fondo, ancho] of FONDOS_HUB) await generar(fondo, ancho);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
