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
     paraFicha(c)    → la misma sección en cada ficha: TODAS las fotos, sin
                       importar el modelo (pedido de Tomy, 21/12). Primero
                       las del modelo de esa ficha, si hay; después el resto.
   ============================================= */
const site = require("./site.json");
const nombres = require("./consultoriosNombres.json");
const galeria = require("./galeriaClientes.json");

const ORDEN_HOME = ["bellanova", "carlash", "cerrolaza", "roldan", "yarros", "kiman", "monpelat", "pelatia", "stubrin"];
const ROTULO = {
  premium: "LUMA Premium",
  gold: "LUMA Gold",
  one: "LUMA One",
  ginecologica: "LUMA Ginecológica · modelo anterior",
};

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
  alt: (ROTULO[c.modelo] || "LUMA").replace(" · modelo anterior", "") +
    (c.nombre ? " en " + c.nombre : " en el consultorio de un cliente"),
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

// Fuera (LUMA, 30/11): la Ginecológica del modelo anterior (se reemplaza
// por la nueva en todos lados) y la One de tapizado beige (va blanca). Solo
// esa One: las One blancas de clientes (Gustavo Silva, Drive 4/12) sí van.
const ONE_BEIGE = "/images/galeria-clientes/02-one-cliente-01.webp";
const fueraDeLaWeb = (c) => c.modelo === "ginecologica" || c.img === ONE_BEIGE;

const activos = (site.consultorios_con_nombre ? conNombre : sinNombre).filter((c) => !fueraDeLaWeb(c));

// Cada ficha muestra todas las fotos que hay, de cualquier modelo (antes
// filtraba por modelo y, como casi todas son de la Premium, en las otras
// fichas parecía que solo existía la Premium). El rótulo de cada foto dice
// el modelo real, así no se presenta una Premium como si fuera la Gold.
// Orden: las del modelo de la ficha primero, después las de la home y al
// final las que no están en la home.
const ordenHome = (c) => {
  const i = ORDEN_HOME.indexOf(c.clave);
  return i === -1 ? ORDEN_HOME.length : i;
};
const todas = [...activos].sort((a, b) => ordenHome(a) - ordenHome(b));

function paraFicha(codigo) {
  return [
    ...todas.filter((c) => c.modelo === codigo),
    ...todas.filter((c) => c.modelo !== codigo),
  ];
}

const home = site.consultorios_con_nombre
  ? ORDEN_HOME.map((k) => activos.find((c) => c.clave === k)).filter(Boolean)
  : activos.slice(0, 9);

module.exports = {
  conNombre: !!site.consultorios_con_nombre,
  home,
  todas,
  paraFicha,
};
