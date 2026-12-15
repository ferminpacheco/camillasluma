/* =============================================
   LUMA — Medidas y srcset de las imágenes (propuesta 2026-11)

   Mapa "/images/ruta/foto.webp" → { w, h, srcset }. Lo usa la macro
   `pimg` (components/p-macros.njk) para que cada <img> salga con su
   width/height reales y con el srcset de las variantes que ya existen
   (-480, -640, -800 al lado del original; las genera `npm run responsive`).
   Así nadie escribe medidas a mano: si mienten, vuelve el salto de layout.
   Lee solo el encabezado de cada archivo (sharp.metadata), es rápido.

   Caché: el servidor manda las imágenes con caché de un año. Para que una
   foto reemplazada con el mismo nombre se vea al toque (y no la vieja que
   el navegador guardó), cada URL sale con ?v=<huella del archivo> (md5,
   8 caracteres): si el archivo cambia, cambia la URL. `src` es la URL con
   la huella; las claves del mapa siguen siendo las rutas sin huella.
   ============================================= */
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");
const crypto = require("crypto");

const huella = (archivo) =>
  crypto.createHash("md5").update(fs.readFileSync(archivo)).digest("hex").slice(0, 8);

const RAIZ = path.join(__dirname, "..", "images");
const VARIANTE = /-(480|640|800)\.webp$/;

function listar(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return listar(p);
    return e.name.endsWith(".webp") ? [p] : [];
  });
}

module.exports = async function () {
  const archivos = listar(RAIZ);
  const todos = new Set(archivos);
  const info = {};
  await Promise.all(
    archivos
      .filter((f) => !VARIANTE.test(f))
      .map(async (f) => {
        const { width, height } = await sharp(f).metadata();
        const url = "/images/" + path.relative(RAIZ, f).split(path.sep).join("/");
        const partes = [];
        for (const v of [480, 640, 800]) {
          const varArchivo = f.replace(/\.webp$/, `-${v}.webp`);
          if (v < width && todos.has(varArchivo)) partes.push(`${url.replace(/\.webp$/, `-${v}.webp`)}?v=${huella(varArchivo)} ${v}w`);
        }
        const src = `${url}?v=${huella(f)}`;
        if (partes.length) partes.push(`${src} ${width}w`);
        info[url] = { w: width, h: height, src, srcset: partes.join(", ") };
      })
  );
  return info;
};
