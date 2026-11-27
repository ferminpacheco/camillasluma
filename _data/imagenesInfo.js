/* =============================================
   LUMA — Medidas y srcset de las imágenes (propuesta 2026-11)

   Mapa "/images/ruta/foto.webp" → { w, h, srcset }. Lo usa la macro
   `pimg` (components/p-macros.njk) para que cada <img> salga con su
   width/height reales y con el srcset de las variantes que ya existen
   (-480, -640, -800 al lado del original; las genera `npm run responsive`).
   Así nadie escribe medidas a mano: si mienten, vuelve el salto de layout.
   Lee solo el encabezado de cada archivo (sharp.metadata), es rápido.
   ============================================= */
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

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
          if (v < width && todos.has(varArchivo)) partes.push(`${url.replace(/\.webp$/, `-${v}.webp`)} ${v}w`);
        }
        if (partes.length) partes.push(`${url} ${width}w`);
        info[url] = { w: width, h: height, srcset: partes.join(", ") };
      })
  );
  return info;
};
