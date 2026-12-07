/* =============================================
   LUMA — Preparar las fotos del visor 360° (npm run visor360)

   Correr cada vez que llegan o cambian los cuadros de images/360/<modelo>/
   (000.webp … 350.webp, 1600 × 900). Hace tres cosas:

   1. Revisa que estén los 36 cuadros de cada modelo y que midan 1600 × 900.
   2. Genera la versión de celular de cada cuadro (000-960.webp, 960 × 540,
      WebP calidad 78). No toca los originales de 1600.
   3. Mide dónde está la camilla en cada cuadro y calcula los dos encuadres
      de celular, que recortan los costados de la foto 16:9:
        - visor: recorte 4:3 del visor 360 (/showroom/ y fichas), que tiene
          que servir para los 36 ángulos;
        - banner: recorte 4:3 de la tarjeta del banner de la categoría
          (p-banner-modelos), solo para el cuadro fijo `inicio` (030).
      Para cada uno guarda en _data/visor360Encuadre.json el `x`
      (object-position horizontal, "50%" = centrado) y `corte`: 0 si la
      camilla entra entera con 1 % de aire, o el % del ancho de la camilla
      que queda afuera en el peor ángulo (se centra lo mejor posible). El
      tamaño del recorte es el mismo para los 4 modelos: no se cambia por
      modelo, así la caja no salta al cambiar de pestaña.

   Cómo encuentra la camilla con fondo de mármol: el consultorio y la cámara
   son los mismos en todos los cuadros, así que la mediana de los 36 cuadros
   es (casi) el consultorio vacío. Lo que se aparta de esa mediana en un
   cuadro es la camilla (más su reflejo en el piso, que suma margen: el
   cálculo queda del lado seguro).

   Al final imprime el peso por modelo (1600 y 960) para el informe.
   ============================================= */
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const RAIZ = path.join(__dirname, "..", "images", "360");
const SALIDA = path.join(__dirname, "..", "_data", "visor360Encuadre.json");
const MODELOS = ["premium", "gold", "one", "ginecologica"];
const CUADROS = Array.from({ length: 36 }, (_, k) => String(k * 10).padStart(3, "0"));
const INICIO = "030"; // el cuadro fijo del banner de la categoría (= `inicio` de _data/visor360.js)
const ANCHO_MEDIDA = 400; // se mide en chico: alcanza y es rápido
const UMBRAL = 90; // suma de |R|+|G|+|B|: toma la camilla y su reflejo, no la sombra suave
const MARGEN = 0.01; // 1 % de aire a cada lado (16 px en la foto de 1600)
// Ancho visible de cada recorte sobre la foto 16:9 (alto completo).
const RECORTES = { visor: (9 / 16) * (4 / 3), banner: (9 / 16) * (4 / 3) };

const kb = (n) => Math.round(n / 1024);

// Mejor borde izquierdo para un recorte de ancho `f` dados los extremos
// [x0, x1] de la camilla (fracciones de la foto).
function encuadrar(x0, x1, f) {
  const min = x1 + MARGEN - f; // izquierda mínima para que entre el borde derecho
  const max = x0 - MARGEN; // izquierda máxima para que entre el borde izquierdo
  let izq, corte = 0;
  if (min <= max) {
    izq = Math.min(Math.max((1 - f) / 2, min), max);
  } else {
    izq = Math.min(Math.max((x0 + x1 - f) / 2, 0), 1 - f); // centrado en la camilla
    corte = Math.round(((x1 - x0 + 2 * MARGEN - f) / (x1 - x0)) * 100);
  }
  return { x: `${Math.round((izq / (1 - f)) * 100)}%`, corte };
}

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
    const alDia = fs.existsSync(chico) && fs.statSync(chico).mtimeMs >= fs.statSync(archivo).mtimeMs;
    if (!alDia) await sharp(archivo).resize(960, 540).webp({ quality: 78, effort: 6 }).toFile(chico);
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

  // Extremos horizontales de la camilla en cada cuadro.
  const ext = {};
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
    if (a >= 0) ext[f.c] = [a / w, (b + 1) / w];
  }
  const todos = Object.values(ext);
  const x0 = Math.min(...todos.map((e) => e[0])), x1 = Math.max(...todos.map((e) => e[1]));
  const [b0, b1] = ext[INICIO] || [x0, x1];
  return {
    modelo,
    visor: encuadrar(x0, x1, RECORTES.visor),
    banner: encuadrar(b0, b1, RECORTES.banner),
    camilla: `${(x0 * 100).toFixed(0)}–${(x1 * 100).toFixed(0)} %`,
    peso1600, peso960, mayor,
  };
}

(async () => {
  const encuadre = {};
  console.log("Modelo        Visor 4:3 (36 ángulos)   Banner 4:3 (030)   Camilla     1600 px    960 px   más pesado");
  for (const m of MODELOS) {
    if (!fs.existsSync(path.join(RAIZ, m))) { console.log(`${m}: sin carpeta, se saltea`); continue; }
    const r = await medirModelo(m);
    encuadre[m] = { visor: r.visor, banner: r.banner };
    const t = (e) => `x ${e.x}${e.corte ? ` · corta ${e.corte} %` : " · entra"}`;
    console.log(`${m.padEnd(13)} ${t(r.visor).padEnd(24)} ${t(r.banner).padEnd(18)} ${r.camilla.padEnd(11)} ${String(kb(r.peso1600)).padStart(5)} KB ${String(kb(r.peso960)).padStart(6)} KB   ${kb(r.mayor)} KB`);
  }
  fs.writeFileSync(SALIDA, JSON.stringify(encuadre, null, 2) + "\n");
  console.log(`\nGuardado en ${path.relative(process.cwd(), SALIDA)}`);
})().catch((e) => { console.error(e.message); process.exit(1); });
