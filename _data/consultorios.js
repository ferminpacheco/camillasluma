/* =============================================
   LUMA — Consultorios reales (propuesta 2026-11)

   Fotos de la carpeta Collab de LUMA (Drive) con nombre, ciudad e
   Instagram: /images/consultorios/ + _data/consultoriosNombres.json.

   ⚠️ SOLO BORRADOR: falta el OK de cada cliente para publicar su nombre e
   Instagram. Se muestran solo con `consultorios_con_nombre: true` en
   _data/site.json. Con el flag apagado (o antes de mergear a main sin el OK
   de LUMA) los bloques vuelven a las fotos de /images/galeria-clientes/,
   sin nombres.

   Salida:
     home            → «Así quedó LUMA en sus consultorios» (orden de LEEME)
     porModelo(m)    → «Consultorios reales» de cada ficha. Ginecológica:
                       primero Maite, después las de la Premium.
   ============================================= */
const site = require("./site.json");
const nombres = require("./consultoriosNombres.json");
const galeria = require("./galeriaClientes.json");

const ORDEN_HOME = ["bellanova", "carlash", "cerrolaza", "roldan", "yarros", "kiman", "monpelat", "pelatia", "stubrin"];
const ROTULO = { premium: "LUMA Premium", ginecologica: "LUMA Ginecológica · modelo anterior" };

const conNombre = nombres.map((c) => ({
  clave: c.foto.replace(/\.webp$/, ""),
  img: "/images/consultorios/" + c.foto,
  w: 600,
  h: 800,
  modelo: c.modelo,
  rotulo: ROTULO[c.modelo] || "LUMA",
  nombre: c.nombre,
  lugar: c.lugar,
  instagram: c.instagram || "",
  cita: c.cita || "",
  alt: (ROTULO[c.modelo] || "LUMA").replace(" · modelo anterior", "") + " en " + c.nombre,
}));

// Respaldo sin nombres: la galería que ya está publicada.
const sinNombre = galeria
  .filter((g) => g.publicar)
  .map((g) => ({
    clave: g.imagen,
    img: g.imagen,
    w: 480,
    h: 640,
    modelo: g.modelo,
    rotulo: g.modelo === "ginecologica" ? "LUMA Ginecológica" : g.modelo === "one" ? "LUMA One" : "LUMA Premium",
    nombre: "",
    lugar: "",
    instagram: "",
    cita: g.cita || "",
    alt: g.alt,
  }));

const activos = site.consultorios_con_nombre ? conNombre : sinNombre;

function porModelo(modelo) {
  if (!site.consultorios_con_nombre) {
    const propios = activos.filter((c) => c.modelo === modelo);
    const resto = activos.filter((c) => c.modelo !== modelo);
    return propios.concat(resto).slice(0, 12);
  }
  const premium = activos.filter((c) => c.modelo === "premium");
  if (modelo === "ginecologica") return activos.filter((c) => c.modelo === "ginecologica").concat(premium);
  return premium;
}

const home = site.consultorios_con_nombre
  ? ORDEN_HOME.map((k) => activos.find((c) => c.clave === k)).filter(Boolean)
  : activos.slice(0, 9);

module.exports = {
  conNombre: !!site.consultorios_con_nombre,
  home,
  premium: porModelo("premium"),
  gold: porModelo("premium"),
  one: porModelo("premium"),
  ginecologica: porModelo("ginecologica"),
};
