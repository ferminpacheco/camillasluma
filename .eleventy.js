const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { linkWhatsapp } = require("./_lib/whatsapp.js");
const { galeriaFiltrar } = require("./_lib/galeria.js");

module.exports = function (eleventyConfig) {
  /* ── Recarga de los archivos de datos JS en modo watch ──────────────
     Node cachea los módulos que se cargan con require(), y Eleventy no
     invalida esa caché entre rebuilds. Resultado: en `npm run serve` los
     cambios en .njk se ven al instante, pero los de _data/*.js y
     _lib/*.js NO — el proceso sigue usando la versión que leyó al
     arrancar, para siempre.

     Eso costó una sesión entera de debugging: al cambiar la forma de
     `link` en _data/congresos.js (de objeto a string) el servidor tomó el
     template nuevo con el dato viejo y renderizó href="[object Object]".
     El único remedio era cortar y volver a levantar el server.

     Este hook corre antes de cada rebuild del watcher y borra de la caché
     todo lo que viva en _data/ y _lib/, así se releen de disco. No afecta
     al build de producción: `eleventy.beforeWatch` solo se dispara en
     --watch / --serve. */
  const DIRS_A_RECARGAR = [
    path.join(__dirname, "_data"),
    path.join(__dirname, "_lib"),
  ];

  eleventyConfig.on("eleventy.beforeWatch", () => {
    for (const id of Object.keys(require.cache)) {
      if (DIRS_A_RECARGAR.some((dir) => id.startsWith(dir))) {
        delete require.cache[id];
      }
    }
  });

  /* Servidor de `npm run serve`: escucha en todas las interfaces de la
     compu (no fija host), así que desde un celular en la misma wifi se
     entra con http://<IP-de-la-compu>:8080. `showAllHosts` solo hace que
     al arrancar imprima también esa dirección con la IP, para copiarla. */
  eleventyConfig.setServerOptions({ showAllHosts: true });

  // Passthrough: assets, imágenes y archivos estáticos de raíz
  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addPassthroughCopy("images");
  /* Sitio de prueba (SITE_ENV=staging, ver _data/entorno.js): robots.txt
     con «Disallow: /», sin sitemap ni clave de IndexNow, y el .htaccess
     con X-Robots-Tag noindex también para imágenes y PDF. */
  const STAGING = process.env.SITE_ENV === "staging";
  if (STAGING) {
    eleventyConfig.addPassthroughCopy({ "_staging/robots.txt": "robots.txt" });
    eleventyConfig.ignores.add("sitemap.njk");
    eleventyConfig.on("eleventy.after", () => {
      const fs = require("fs");
      const ruta = require("path").join(__dirname, "_site", ".htaccess");
      if (!fs.existsSync(ruta)) return;
      const actual = fs.readFileSync(ruta, "utf8");
      if (actual.includes("X-Robots-Tag")) return;
      fs.writeFileSync(ruta, actual + '\n# Sitio de prueba: nada se indexa.\n<IfModule mod_headers.c>\n  Header set X-Robots-Tag "noindex, nofollow"\n</IfModule>\n');
    });
  } else {
    eleventyConfig.addPassthroughCopy("robots.txt");
  }

  /* Clave de verificacion de IndexNow. Bing/Yandex piden este archivo en la
     raiz del dominio y comparan su contenido con el nombre; si no devuelve
     200 con el hash exacto, rechazan los pings de la API.
     Va como passthrough porque Eleventy solo procesa njk/html/md: sin esta
     linea el .txt queda en el repo pero nunca se publica en _site. */
  if (!STAGING) eleventyConfig.addPassthroughCopy("66680b841a2b4510b405236b73559125.txt");
  eleventyConfig.addPassthroughCopy({ "Garantia.pdf": "assets/pdf/garantia-luma.pdf" });

  /* Favicon en la raíz (ver la nota en base.njk). Va ahí y no en /images/
     porque Googlebot y varios clientes piden /favicon.ico y
     /apple-touch-icon.png directo a la raíz, aunque el <head> no los
     declare; antes eso devolvía la página 404 de 11 KB. */
  eleventyConfig.addPassthroughCopy("favicon.ico");
  eleventyConfig.addPassthroughCopy("favicon-*.png");
  eleventyConfig.addPassthroughCopy("apple-touch-icon.png");
  eleventyConfig.addPassthroughCopy("site.webmanifest");

  /* Configuración del servidor (Hostinger): caché, redirects, 404 y https.
     Tiene que quedar en la raíz de la carpeta publicada (_site/.htaccess)
     para que el servidor la lea. Reemplaza a los _headers y _redirects
     que se usaban con Netlify. */
  eleventyConfig.addPassthroughCopy(".htaccess");

  // WhatsApp: link con mensaje precargado para un botón puntual.
  // El caso normal es `whatsappLink` (mensaje por página, ver
  // _data/eleventyComputed.js). Este filtro es para los botones que dentro
  // de una misma página necesitan su propio mensaje.
  eleventyConfig.addFilter("waLink", (mensaje) => linkWhatsapp(mensaje));

  // Galería de clientes: filtra y enriquece _data/galeriaClientes.json
  // (publicar, placeholders, modelo, width/height). Ver _lib/galeria.js.
  eleventyConfig.addFilter("galeriaFiltrar", galeriaFiltrar);

  /* ── Código de página para WhatsApp ──────────────────────────────
     Sale en <body data-wa-codigo="ONE"> y lo usa main.js para armar el
     "Consulta #ONE-G4" del mensaje. Mapa en _data/codigosWa.json. */
  const codigosWa = require("./_data/codigosWa.json");
  eleventyConfig.addFilter("codigoWa", (url = "") => {
    if (codigosWa[url]) return codigosWa[url];
    if (url.startsWith("/blog/")) return "BLG";
    return "WEB";
  });

  /* ── FAQ: una sola fuente para el acordeón y el schema ────────────
     Cada página declara `faqs:` en el front matter (q + a en HTML). El
     componente components/faq.njk dibuja el acordeón y product.njk /
     hub.njk arman el FAQPage con ESTA MISMA lista: lo que Google lee es
     exactamente lo que ve el visitante (antes eran dos textos distintos).

     Campos opcionales de cada pregunta:
       si: "mostrar_podologia"   → solo sale si site.json tiene ese flag en true
       confirmar: "..."          → nota para el cliente; sale como comentario HTML

     Tokens que se completan con _data/site.json (el front matter no pasa
     por Nunjucks): [GARANTIA_MESES] y [GARANTIA_URL]. */
  const site = require("./_data/site.json");
  eleventyConfig.addFilter("faqsVisibles", (faqs) =>
    (Array.isArray(faqs) ? faqs : [])
      .filter((f) => !f.si || site[f.si] === true)
      .map((f) => ({
        ...f,
        a: String(f.a || "")
          .replaceAll("[GARANTIA_MESES]", site.garantia_meses)
          .replaceAll("[GARANTIA_URL]", site.garantia_url)
          .trim(),
      }))
  );

  // Texto plano para el schema: sin etiquetas y con espacios normalizados.
  eleventyConfig.addFilter("textoPlano", (html) =>
    String(html || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim()
  );

  /* ── Íconos SVG inline ───────────────────────────────────────────
     Reemplazan a Font Awesome por CDN (84 KB de CSS + 225 KB de fuentes,
     bloqueantes, para usar 46 íconos). Cada ícono es un SVG de
     _lib/iconos/<nombre>.svg, copiado de Font Awesome Free 6.0.0-beta3
     (íconos bajo licencia CC BY 4.0 — https://fontawesome.com/license/free).

     Uso:  {% icono "check-circle" %}
           {% icono "chevron-down", "arrow-down" %}     clase extra
           {% icono "check", "", "Sí" %}                 con texto accesible

     Sale un <i> (no un <svg> suelto) con la clase fa-<nombre> a propósito:
     así siguen funcionando los selectores CSS que ya existían
     (.features-list i, .comparador-tabla .fa-check, etc.). El tamaño lo
     da el font-size del contexto, igual que con la fuente de íconos.

     Un nombre que no existe corta el build: mejor eso que un hueco. */
  const cacheIconos = new Map();
  eleventyConfig.addShortcode("icono", (nombre, clase = "", etiqueta = "") => {
    if (!cacheIconos.has(nombre)) {
      const archivo = path.join(__dirname, "_lib", "iconos", `${nombre}.svg`);
      if (!fs.existsSync(archivo)) {
        throw new Error(`[icono] No existe _lib/iconos/${nombre}.svg`);
      }
      const svg = fs.readFileSync(archivo, "utf8").trim()
        .replace("<svg ", '<svg focusable="false" ');
      cacheIconos.set(nombre, svg);
    }
    const clases = ["icono", `fa-${nombre}`, clase].filter(Boolean).join(" ");
    const a11y = etiqueta
      ? `role="img" aria-label="${etiqueta}"`
      : 'aria-hidden="true"';
    return `<i class="${clases}" ${a11y}>${cacheIconos.get(nombre)}</i>`;
  });

  /* ── Cache busting de assets ────────────────────────────────────────
     Uso:  <link rel="stylesheet" href="{{ '/assets/css/main.css' | asset }}">
     Sale: /assets/css/main.css?v=a3f9c1d2

     El sufijo es el hash del contenido del archivo. Sirve para que
     .htaccess pueda cachear el CSS y el JS un año como `immutable`: si el
     archivo cambia, cambia el hash, cambia la URL y el navegador se lo
     baja de nuevo. Sin esto habría que elegir entre caché larga (y que un
     cambio de estilos no le llegue nunca a quien ya visitó) o revalidar
     en cada carga.

     El query string no cambia el archivo servido: el servidor entrega el
     mismo /assets/css/main.css, la query es solo la clave de caché.

     Se cachea por (ruta + mtime) para no releer y hashear el archivo una
     vez por página en cada build. Si el archivo no existe devuelve la
     ruta tal cual en vez de romper el build. */
  const hashesAssets = new Map();

  eleventyConfig.addFilter("asset", (rutaPublica) => {
    const archivo = path.join(__dirname, rutaPublica);
    try {
      const clave = `${rutaPublica}:${fs.statSync(archivo).mtimeMs}`;
      if (!hashesAssets.has(clave)) {
        const hash = crypto
          .createHash("md5")
          .update(fs.readFileSync(archivo))
          .digest("hex")
          .slice(0, 8);
        hashesAssets.set(clave, hash);
      }
      return `${rutaPublica}?v=${hashesAssets.get(clave)}`;
    } catch {
      return rutaPublica;
    }
  });

  /* ── lastmod del sitemap ───────────────────────────────────────────
     Fecha de última modificación real de cada página, para <lastmod>.
     Nada hardcodeado. Orden de prioridad:
       1. `updated` o `date` del front matter, si la página los declara
          (los posts del blog).
       2. Fecha del último commit que tocó el archivo fuente (git log).
          Hostinger no corre el build: se construye en local, donde git
          siempre está, así que este es el caso normal.
       3. mtime del archivo, si git no está o el archivo tiene cambios
          sin commitear (un cambio local es más nuevo que el último commit).
     Se cachea por ruta: el sitemap lo pide una vez por página. */
  const { execSync } = require("child_process");
  const cacheLastmod = new Map();

  function fechaGit(inputPath) {
    try {
      const sucio = execSync(`git status --porcelain -- "${inputPath}"`, {
        cwd: __dirname, stdio: ["ignore", "pipe", "ignore"],
      }).toString().trim();
      if (sucio) return null;
      const iso = execSync(`git log -1 --format=%cI -- "${inputPath}"`, {
        cwd: __dirname, stdio: ["ignore", "pipe", "ignore"],
      }).toString().trim();
      return iso || null;
    } catch {
      return null;
    }
  }

  eleventyConfig.addFilter("lastmod", (page, data = {}) => {
    const explicita = data.updated || data.date;
    if (explicita) return new Date(explicita).toISOString().split("T")[0];

    const ruta = page && page.inputPath;
    if (!ruta) return "";
    if (!cacheLastmod.has(ruta)) {
      let iso = fechaGit(ruta);
      if (!iso) {
        try {
          iso = fs.statSync(path.join(__dirname, ruta)).mtime.toISOString();
        } catch {
          iso = new Date().toISOString();
        }
      }
      cacheLastmod.set(ruta, iso.split("T")[0]);
    }
    return cacheLastmod.get(ruta);
  });

  // Filtros de fecha para el blog
  eleventyConfig.addFilter("htmlDateString", (dateObj) => {
    if (!dateObj) return "";
    return new Date(dateObj).toISOString().split("T")[0];
  });

  eleventyConfig.addFilter("readableDate", (dateObj) => {
    if (!dateObj) return "";
    return new Date(dateObj).toLocaleDateString("es-AR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  });

  // Instagram: convierte el permalink de un reel/post en su URL embebible.
  // https://www.instagram.com/reel/CODIGO/  ->  .../reel/CODIGO/embed/
  // Descarta el query string: los parametros de tracking (utm_*, igsi) no
  // hacen falta y algunos rompen el embed.
  eleventyConfig.addFilter("igEmbed", (url) => {
    if (!url) return "";
    const limpia = String(url).split("?")[0].replace(/\/+$/, "");
    return `${limpia}/embed/`;
  });

  /* Colección de posts del blog, ordenados por fecha descendente.
     Se arma por el tag `post` del front matter y no por extensión: el glob
     anterior (glob de archivos .md en blog/) dejaba afuera a los posts escritos en .njk,
     que es lo que usa el sitio, y /blog/ quedaba vacío aunque hubiera
     artículos publicados. Un post nuevo solo necesita `tags: post`. */
  eleventyConfig.addCollection("posts", function (collectionApi) {
    return collectionApi
      .getFilteredByTag("post")
      .sort((a, b) => b.date - a.date);
  });

  /* ── Preload de la imagen del hero ───────────────────────────────
     La foto que es el LCP de cada ficha lleva fetchpriority="high" en el
     HTML. Esta transformación busca esa <img> y agrega en el <head> su
     <link rel="preload"> con el mismo srcset/sizes, así el navegador la
     pide en paralelo con el CSS. Una sola fuente de verdad: el <img>. */
  eleventyConfig.addTransform("preload-hero", function (html) {
    if (!(this.page.outputPath || "").endsWith(".html")) return html;
    const img = html.match(/<img\b[^>]*fetchpriority="high"[^>]*>/);
    if (!img || html.includes('rel="preload" as="image"')) return html;
    const attr = (n) => (img[0].match(new RegExp(`\\s${n}="([^"]*)"`)) || [])[1];
    const partes = ['<link rel="preload" as="image"', `href="${attr("src")}"`];
    if (attr("srcset")) partes.push(`imagesrcset="${attr("srcset")}"`, `imagesizes="${attr("sizes")}"`);
    /* Con <picture>: un <source data-preload="<media del img>"> lleva la foto
       de celular. Cada una se precarga solo en su pantalla. */
    const fuente = html.match(/<source\b[^>]*\sdata-preload="[^"]*"[^>]*>/);
    if (fuente) {
      const fAttr = (n) => (fuente[0].match(new RegExp(`\\s${n}="([^"]*)"`)) || [])[1];
      partes.push(`media="${fAttr("data-preload")}"`);
      const cel = ['<link rel="preload" as="image"', `href="${fAttr("srcset")}"`, `media="${fAttr("media")}"`, 'fetchpriority="high">'];
      partes.push('fetchpriority="high">');
      return html.replace("</head>", `  ${partes.join(" ")}\n  ${cel.join(" ")}\n</head>`);
    }
    partes.push('fetchpriority="high">');
    return html.replace("</head>", `  ${partes.join(" ")}\n</head>`);
  });

  /* ── CSS minificado en el build ────────────────────────────────
     main.css tiene muchos comentarios de documentación (y así tiene que
     seguir, es la única doc del sitio); al navegador le llegan 109 KB.
     Después de cada build se minifica la copia de _site/ con lightningcss:
     el archivo fuente no se toca. El hash de cache busting (`asset`) sale
     del fuente, así que un cambio en el CSS sigue cambiando la URL. */
  eleventyConfig.on("eleventy.after", ({ dir }) => {
    const { transform } = require("lightningcss");
    const carpeta = path.join(dir.output, "assets", "css");
    if (!fs.existsSync(carpeta)) return;
    for (const nombre of fs.readdirSync(carpeta).filter((f) => f.endsWith(".css"))) {
      const archivo = path.join(carpeta, nombre);
      const { code } = transform({
        filename: nombre,
        code: fs.readFileSync(archivo),
        minify: true,
      });
      fs.writeFileSync(archivo, code);
    }
  });

  return {
    dir: {
      input: ".",
      output: "_site",
      includes: "_includes",
      data: "_data",
      layouts: "_includes/layouts",
    },
    templateFormats: ["njk", "html", "md"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
};
