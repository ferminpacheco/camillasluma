/* =============================================
   LUMA — Preparar las fotos del visor 360° (npm run visor360)

   Correr cada vez que llegan o cambian los cuadros de images/360/<modelo>/
   (000.webp … 350.webp, 1600 × 900). Hace tres cosas:

   1. Revisa que estén los 36 cuadros de cada modelo y que midan 1600 × 900.
   2. Genera la versión de celular de cada cuadro (000-960.webp, 960 × 540,
      WebP calidad 78). No toca los originales de 1600.
   3. Mide dónde está la camilla en cada cuadro y calcula el encuadre de
      celular (4:3 recortado de una foto 16:9). Lo guarda en
      _data/visor360Encuadre.json, que lee _data/visor360.js:
        - "x": object-position horizontal ("50%" = centrado) que deja la
          camilla entera en los 36 ángulos, con un margen de 1 %;
        - "x": "16:9" si en algún ángulo no entra: ese modelo se ve con la
          foto entera también en celular.

   Cómo encuentra la camilla con fondo de mármol: el consultorio y la cámara
   son los mismos en todos los cuadros, así que la mediana de los 36 cuadros
   es (casi) el consultorio vacío. Lo que se aparta de esa mediana en un
   cuadro es la camilla (más su sombra y su reflejo en el piso, que suman
   margen: el cálculo queda del lado seguro).

   Al final imprime el peso por modelo (1600 y 960) para el informe.
   ============================================= */
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const RAIZ = path.join(__dirname, "..", "images", "360");
const SALIDA = path.join(__dirname, "..", "_data", "visor360Encuadre.json");
const MODELOS = ["premium", "gold", "one", "ginecologica"];
const CUADROS = Array.from({ length: 36 }, (_, k) => String(k * 10).padStart(3, "0"));
const ANCHO_MEDIDA = 400; // se mide en chico: alcanza y es rápido
const UMBRAL = 90; // suma de |R|+|G|+|B|: toma la camilla y su reflejo, no la sombra suave
const RECORTE = (9 / 16) * (4 / 3); // ancho visible del 4:3 sobre la foto 16:9 = 0,75
const MARGEN = 0.01; // 1 % de aire a cada lado (16 px en la foto de 1600)

const kb = (n) => Math.round(n / 1024);

async function medirModelo(modelo) {
  const dir = path.join(RAIZ, modelo);
  const fotos = [];
  let peso1600 = 0, peso960 = 0, mayor = 0;
  for (const c of CUADROS) {
    const archivo = path.join(dir, `${c}.webp`);
    if (!fs.existsSync(archivo)) throw new Error(`Falta ${modelo}/${c}.webp`);
    const { width, height } = await sharp(archivo).metadata();
    if (width !== 1600 || height !== 900) throw new Error(`${modelo}/${c}.webp mide ${width}×${height}, no 1600×900`);
    const chico = path.join(dir, `${c}-960.webp`);
    const viejo = fs.existsSync(chico) && fs.statSync(chico).mtimeMs >= fs.statSync(archivo).mtimeMs;
    if (!viejo) await sharp(archivo).resize(960, 540).webp({ quality: 78, effort: 6 }).toFile(chico);
    const p = fs.statSync(archivo).size;
    peso1600 += p; mayor = Math.max(mayor, p);
    peso960 += fs.statSync(chico).size;
    const { data, info } = await sharp(archivo).resize(ANCHO_MEDIDA).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    fotos.push({ c, data, w: info.width, h: info.height });
  }

  // Mediana por píxel de los 36 cuadros = el consultorio sin la camilla.
  const { w, h } = fotos[0];
  const n = w * h * 3;
  const mediana = new Uint8Array(n);
  const col = new Uint8Array(fotos.length);
  for (let i = 0; i < n; i++) {
    for (let k = 0; k < fotos.length; k++) col[k] = fotos[k].data[i];
    col.sort();
    mediana[i] = col[fotos.length >> 1];
  }

  let x0 = 1, x1 = 0;
  const porCuadro = [];
  for (const f of fotos) {
    const cuenta = new Uint16Array(w);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 3;
        const d = Math.abs(f.data[i] - mediana[i]) + Math.abs(f.data[i + 1] - mediana[i + 1]) + Math.abs(f.data[i + 2] - mediana[i + 2]);
        if (d > UMBRAL) cuenta[x]++;
      }
    }
    let a = -1, b = -1;
    for (let x = 0; x < w; x++) if (cuenta[x] > 2) { if (a < 0) a = x; b = x; }
    if (a < 0) continue; // cuadro igual a la mediana: no aporta
    const fa = a / w, fb = (b + 1) / w;
    porCuadro.push(`${f.c}: ${(fa * 100).toFixed(0)}–${(fb * 100).toFixed(0)} %`);
    x0 = Math.min(x0, fa); x1 = Math.max(x1, fb);
  }

  // Borde izquierdo del recorte (fracción de la foto): entre min y max.
  const min = x1 + MARGEN - RECORTE;
  const max = x0 - MARGEN;
  let x;
  if (min <= max) {
    const centrado = (1 - RECORTE) / 2;
    const izq = Math.min(Math.max(centrado, min), max);
    x = `${Math.round((izq / (1 - RECORTE)) * 100)}%`;
  } else {
    x = "16:9";
  }
  return { modelo, x, camilla: `${(x0 * 100).toFixed(1)}–${(x1 * 100).toFixed(1)} %`, peso1600, peso960, mayor };
}

(async () => {
  const encuadre = {};
  console.log("Modelo        Encuadre cel.  Camilla (ancho)   1600 px    960 px   cuadro más pesado");
  for (const m of MODELOS) {
    if (!fs.existsSync(path.join(RAIZ, m))) { console.log(`${m}: sin carpeta, se saltea`); continue; }
    const r = await medirModelo(m);
    encuadre[m] = r.x;
    console.log(`${m.padEnd(13)} ${r.x.padEnd(14)} ${r.camilla.padEnd(17)} ${String(kb(r.peso1600)).padStart(5)} KB ${String(kb(r.peso960)).padStart(6)} KB   ${kb(r.mayor)} KB`);
  }
  fs.writeFileSync(SALIDA, JSON.stringify(encuadre, null, 2) + "\n");
  console.log(`\nGuardado en ${path.relative(process.cwd(), SALIDA)}`);
})().catch((e) => { console.error(e.message); process.exit(1); });
