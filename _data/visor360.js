/* =============================================
   LUMA — Vista 360° de las camillas (/showroom/ y fichas)

   Cada camilla tiene 36 fotos (una cada 10°) en /images/360/<clave>/:
   000.webp … 350.webp de 1600 × 900 (escritorio) y 000-960.webp …
   350-960.webp de 960 × 540 (celular). Son renders con la camilla dentro de
   un consultorio de mármol, el mismo consultorio y la misma cámara en los 4
   modelos. Llegan hechos: no se retocan ni se generan acá.

   Al recibir fotos nuevas: `npm run visor360`. Genera las de 960, revisa
   que estén las 36 y guarda el encuadre de celular de cada modelo en
   _data/visor360Encuadre.json (ver _lib/visor360.js).

   La clave es el `codigo` de _data/fichas.js. Lo usan:
     - components/p-visor360.njk (el visor)
     - components/p-ficha.njk (botón «Ver en 360°» y sección #vista-360)
     - showroom/index.njk (las 4 juntas, con pestañas)
   Una camilla sin entrada acá no muestra el bloque.

   `inicio`: ángulo de la primera foto que se ve (antes de girar).
   `x`: encuadre de celular (object-position horizontal del recorte 4:3), o
   "16:9" si ese modelo va con la foto entera también en celular.
   `v`: huella de las 72 fotos del modelo. Va en la URL de cada cuadro
   (?v=…) para que, si se reemplazan, nadie vea las viejas de la caché de un
   año del servidor.
   ============================================= */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const RAIZ = path.join(__dirname, "..", "images", "360");
let encuadre = {};
try { encuadre = require("./visor360Encuadre.json"); } catch (e) {}

function huella(clave) {
  const dir = path.join(RAIZ, clave);
  if (!fs.existsSync(dir)) return "";
  const h = crypto.createHash("md5");
  for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".webp")).sort()) h.update(fs.readFileSync(path.join(dir, f)));
  return h.digest("hex").slice(0, 8);
}

const modelos = {
  premium: {
    nombre: "LUMA Premium",
    alt: "Camilla eléctrica LUMA Premium blanca en posición sillón, vista en 360°",
  },
  gold: {
    nombre: "LUMA Gold",
    alt: "Camilla eléctrica LUMA Gold con base dorada en posición sillón, vista en 360°",
  },
  one: {
    nombre: "LUMA One",
    alt: "Camilla eléctrica LUMA One blanca en posición sillón, vista en 360°",
  },
  ginecologica: {
    nombre: "LUMA Ginecológica",
    alt: "Camilla ginecológica eléctrica LUMA con pierneras, vista en 360°",
  },
};

const datos = { cuadros: 36, orden: ["premium", "gold", "one", "ginecologica"] };
for (const [clave, m] of Object.entries(modelos)) {
  datos[clave] = {
    ...m,
    dir: `/images/360/${clave}/`,
    inicio: 30,
    x: encuadre[clave] || "50%",
    v: huella(clave),
  };
}
module.exports = datos;
