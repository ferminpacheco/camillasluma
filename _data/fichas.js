/* =============================================
   LUMA — Datos de las 4 fichas de camillas (propuesta 2026-11)

   UNA sola fuente para el template components/p-ficha.njk. Cada ficha
   (camillas-electricas/<modelo>/index.njk) declara `ficha: "<clave>"` y el
   template saca de acá todo lo que se ve. Lo que NO vive acá: title,
   description, canonical, schemaProduct y `faqs` (siguen en el front
   matter de cada página, que es de donde salen el <head> y el schema).

   Textos del apéndice A del pedido (Tarsán, 27/11/2026).
   Nada de notas internas a la vista («a confirmar», corchetes): la
   propuesta se muestra al cliente con todos los textos listos.

   PRECIOS: `precio` es un NÚMERO DE PRUEBA para la demo del 30/11 (pedido
   de Tomy). Antes de publicar va el precio real confirmado por LUMA, o se
   apaga `mostrar_precios` en site.json y vuelve «Precio a consultar».
   El precio NO va al schema Product hasta que LUMA lo confirme.

   STOCK: «Stock real en Argentina» sale solo con `mostrarStock: true`.
   Apagado hasta que LUMA confirme que se puede comunicar.
   ============================================= */

const PRECIO_PRUEBA = "USD 0.000";

const R = {
  premium: { name: "LUMA Premium", d: "Para estética", img: "/images/luma-premium/portada-luma-premium-blanca.webp", url: "/camillas-electricas/premium/", alt: "Camilla eléctrica LUMA Premium blanca" },
  gold: { name: "LUMA Gold", d: "Con silla y Cart Gold", img: "/images/luma-gold/portada-luma-gold.webp", url: "/camillas-electricas/luma-gold/", alt: "Set LUMA Gold: camilla dorada, silla y LUMA Cart Gold" },
  one: { name: "LUMA One", d: "Para estética", img: "/images/luma-one/luma-one-marmol-sillon.webp", url: "/camillas-electricas/one/", alt: "Camilla eléctrica LUMA One" },
  gine: { name: "LUMA Ginecológica", d: "Con botonera de pie", img: "/images/luma-ginecologica/luma-ginecologica-marmol.webp", url: "/camillas-electricas/ginecologica/", alt: "Camilla ginecológica eléctrica LUMA" },
  lum: { name: "Luminaria LED", d: "Aro que gira 360°", img: "/images/luma-luminarias/portada-luminaria-blanca.webp", url: "/luminarias/", alt: "Luminaria LED LUMA blanca" },
  cart: { name: "LUMA Cart", d: "Carrito auxiliar", img: "/images/luma-cart/image-6.webp", url: "/carritos-auxiliares/luma-cart/", alt: "Carrito auxiliar LUMA Cart" },
  tech: { name: "LUMA Tech", d: "Carrito para aparatología", img: "/images/luma-tech/luma-tech-1.webp", url: "/carritos-auxiliares/luma-tech/", alt: "Carrito para aparatología LUMA Tech" },
};

const sistemaPremium = [
  { k: "Motores", v: "3 (altura, respaldo, apoyapiernas)" },
  { k: "Empuje del motor", v: "6000 N, certificados CE" },
  { k: "Control", v: "Remoto manual y botonera de pie" },
  { k: "Carga máxima", v: "200 kg (sección central)" },
  { k: "Respaldo y apoyapiernas", v: "0° a 90°" },
  { k: "Recorrido de elevación", v: "12 cm" },
  { k: "Alimentación", v: "AC 100–245 V · 50/65 Hz" },
  { k: "Potencia máxima", v: "300 W" },
];
const dimPremium = [
  { k: "Largo total", v: "190 cm" },
  { k: "Ancho (camilla plana)", v: "71 cm" },
  { k: "Rango de altura", v: "60 – 76 cm" },
  { k: "Base (largo × ancho × alto)", v: "120 × 50 × 8 cm" },
  { k: "Almohada", v: "44 × 31 cm" },
  { k: "Cabecera / respaldo", v: "44 cm / 70 cm" },
];
const matPremium = [
  { k: "Estructura interna", v: "Multilaminado, espuma y herrajes metálicos" },
  { k: "Elevación", v: "Marco metálico" },
  { k: "Tapizado", v: "Cuero PVC resistente a manchas" },
  { k: "Relleno", v: "Espuma 4D de alta resiliencia" },
  { k: "Colchón", v: "15 cm" },
  { k: "Iluminación", v: "LED ambiental en la base" },
];
const numsPremium = [
  { big: "3", small: "motores independientes" },
  { big: "200 kg", small: "carga máxima" },
  { big: "0°–90°", small: "respaldo y piernas" },
  { big: "60–76", small: "cm de altura" },
  { big: "190 × 71", small: "cm en posición plana" },
  { big: "15 cm", small: "colchón espuma 4D" },
];

module.exports = {
  premium: {
    codigo: "premium",
    entregaInmediata: true,
    // «Ver más»: lo que tenía la ficha anterior y se acortó (desplegables
    // cerrados, sin perder información).
    verMas: [
      { t: "¿Para quién es la LUMA Premium?", html: "<p>La LUMA Premium es la camilla eléctrica pensada para <strong>centros de estética, cosmetólogas y cosmiatras</strong>, y para profesionales de la dermatología, la cirugía plástica y la medicina estética que exigen el máximo en diseño y funcionalidad. Su estructura elegante y su sistema de 3 motores independientes la convierten en el equipamiento central de cualquier cabina de alta gama.</p>" },
      { t: "Para qué tratamientos sirve", html: "<ul><li><strong>Estética facial.</strong> Posición sillón o semirreclinada y altura eléctrica para trabajar el rostro con la espalda recta: limpiezas faciales, peelings y aparatología facial.</li><li><strong>Estética corporal.</strong> Camilla plana de 190 cm para masajes, drenaje linfático y aparatología corporal. Los 3 motores ajustan la altura a cada tratamiento.</li><li><strong>Depilación.</strong> Respaldo y apoyapiernas reclinables de 0° a 90° para llegar a cada zona sin mover a la paciente, con un tapizado que se limpia rápido entre sesiones.</li><li><strong>Cosmiatría.</strong> Tratamientos de piel largos con la paciente cómoda: colchón de 15 cm con espuma 4D y posición semirreclinada para cada etapa.</li></ul>" },
      { t: "Características principales", html: "<ul><li>3 motores independientes: altura general, respaldo y apoyapiernas</li><li>Motores certificados CE, con 6000 N de empuje</li><li>Control remoto manual y botonera de pie</li><li>Respaldo y apoyapiernas reclinables de 0° a 90°</li><li>Carga máxima de 200 kg (sección central)</li><li>3 modos de uso: sillón, semirreclinado y camilla plana</li><li>Tapizado en cuero PVC resistente, relleno de espuma 4D (colchón de 15 cm)</li><li>Iluminación LED ambiental en la base</li><li>Cobertor de cristal incluido</li></ul>" },
      { t: "¿Por qué LUMA Premium?", html: "<p>En el mercado argentino conviven dos extremos: las camillas italianas importadas (precio muy alto, tiempos de entrega largos) y las fábricas nacionales masivas (calidad y diseño que no acompañan la imagen de un consultorio premium). LUMA ocupa el lugar del medio con intención: diseño minimalista y acabados premium de nivel importado, con stock en Argentina.</p><ul><li>Diseño minimalista y elegante que eleva la imagen de tu espacio</li><li>Acabados premium: tapizado de alta densidad, estructura robusta</li><li>Stock en Argentina, entrega sin demoras de importación</li></ul>" },
    ],
    name: "LUMA Premium",
    cat: "Camilla eléctrica de 3 motores para estética",
    precio: PRECIO_PRUEBA,
    precioNota: "+ IVA · o en pesos al oficial del día",
    // Primera foto: la del showroom de mármol (regla de todas las fichas).
    // Sin fotos con silla: solo la Gold viene con silla y carrito (LUMA,
    // 30/11). Las portadas de los 3 colores son las mismas fotos de antes, sin
    // la silla (01/12). Cada color tiene la galería completa (8 fotos, mismo
    // orden): al cambiar de color se queda en la misma posición.
    colores: [
      { label: "Blanco", hex: "#FFFFFF" },
      { label: "Beige", hex: "#D8C7AE" },
      { label: "Negro", hex: "#1A1A1A" },
    ],
    galeria: [
      { color: "Blanco", label: "Blanco", img: "/images/luma-premium/portada-luma-premium-blanca.webp", alt: "Camilla eléctrica LUMA Premium blanca en el showroom" },
      { color: "Blanco", label: "Blanco", img: "/images/luma-premium/luma-premium-blanca-2.webp", alt: "Camilla eléctrica LUMA Premium blanca, vista lateral" },
      { color: "Blanco", label: "Blanco", img: "/images/luma-premium/luma-premium-blanca-1.webp", alt: "Camilla eléctrica LUMA Premium blanca en posición semirreclinada" },
      { color: "Blanco", label: "Blanco", img: "/images/luma-premium/luma-premium-blanca-4.webp", alt: "Camilla eléctrica LUMA Premium blanca en un consultorio" },
      { color: "Blanco", label: "Blanco", img: "/images/luma-premium/luma-premium-blanca-5.webp", alt: "Camilla eléctrica LUMA Premium blanca en posición plana" },
      { color: "Blanco", label: "Blanco", img: "/images/luma-premium/luma-premium-blanca-3.webp", alt: "Base de la camilla LUMA Premium con botonera de pie y luz LED" },
      { color: "Blanco", label: "Blanco", img: "/images/luma-premium/luma-premium-blanca-6.webp", alt: "Detalle de la base de la LUMA Premium con luz LED" },
      { color: "Blanco", label: "Blanco", img: "/images/luma-premium/luma-premium-blanca-7.webp", alt: "Camilla eléctrica LUMA Premium blanca en una cabina" },
      { color: "Beige", label: "Beige", img: "/images/luma-premium/portada-luma-premium-beige.webp", alt: "Camilla eléctrica LUMA Premium beige en el showroom" },
      { color: "Beige", label: "Beige", img: "/images/luma-premium/luma-premium-beige-2.webp", alt: "Camilla eléctrica LUMA Premium beige, vista lateral" },
      { color: "Beige", label: "Beige", img: "/images/luma-premium/luma-premium-beige-1.webp", alt: "Camilla eléctrica LUMA Premium beige, en posición semirreclinada" },
      { color: "Beige", label: "Beige", img: "/images/luma-premium/luma-premium-beige-4.webp", alt: "Camilla eléctrica LUMA Premium beige, en un consultorio" },
      { color: "Beige", label: "Beige", img: "/images/luma-premium/luma-premium-beige-5.webp", alt: "Camilla eléctrica LUMA Premium beige, en posición plana" },
      { color: "Beige", label: "Beige", img: "/images/luma-premium/luma-premium-beige-3.webp", alt: "Camilla eléctrica LUMA Premium beige, base con botonera de pie y luz LED" },
      { color: "Beige", label: "Beige", img: "/images/luma-premium/luma-premium-beige-6.webp", alt: "Camilla eléctrica LUMA Premium beige, detalle de la base con luz LED" },
      { color: "Beige", label: "Beige", img: "/images/luma-premium/luma-premium-beige-7.webp", alt: "Camilla eléctrica LUMA Premium beige, en una cabina" },
      { color: "Negro", label: "Negro", img: "/images/luma-premium/portada-luma-premium-black.webp", alt: "Camilla eléctrica LUMA Premium negra en el showroom" },
      { color: "Negro", label: "Negro", img: "/images/luma-premium/luma-premium-negra-2.webp", alt: "Camilla eléctrica LUMA Premium negra, vista lateral" },
      { color: "Negro", label: "Negro", img: "/images/luma-premium/luma-premium-negra-1.webp", alt: "Camilla eléctrica LUMA Premium negra, en posición semirreclinada" },
      { color: "Negro", label: "Negro", img: "/images/luma-premium/luma-premium-negra-4.webp", alt: "Camilla eléctrica LUMA Premium negra, en un consultorio" },
      { color: "Negro", label: "Negro", img: "/images/luma-premium/luma-premium-negra-5.webp", alt: "Camilla eléctrica LUMA Premium negra, en posición plana" },
      { color: "Negro", label: "Negro", img: "/images/luma-premium/luma-premium-negra-3.webp", alt: "Camilla eléctrica LUMA Premium negra, base con botonera de pie y luz LED" },
      { color: "Negro", label: "Negro", img: "/images/luma-premium/luma-premium-negra-6.webp", alt: "Camilla eléctrica LUMA Premium negra, detalle de la base con luz LED" },
      { color: "Negro", label: "Negro", img: "/images/luma-premium/luma-premium-negra-7.webp", alt: "Camilla eléctrica LUMA Premium negra, en una cabina" },
    ],
    beneficios: [
      { icon: "bolt", t: "3 motores independientes" },
      { icon: "shoe-prints", t: "Botonera de pie y control remoto" },
      { icon: "sliders", t: "Sillón, semirreclinada o plana" },
    ],
    cruce: { img: "/images/luma-gold/portada-luma-gold.webp", alt: "Set LUMA Gold", title: "¿Buscás la versión dorada?", text: "Conocé la LUMA Gold, con silla y Cart Gold incluidos.", cta: "Ver la LUMA Gold", url: "/camillas-electricas/luma-gold/" },
    usosSub: "Medicina estética, dermatología y cirugía plástica.",
    usos: [
      { icon: "spa", t: "Estética facial", d: "Sillón o semirreclinada para limpiezas, peelings y aparatología." },
      { icon: "person", t: "Estética corporal", d: "Camilla plana de 190 cm para masajes y drenaje." },
      { icon: "user-doctor", t: "Medicina estética y dermatología", d: "Sillón, semirreclinada o plana para procedimientos y controles de piel." },
      { icon: "flask", t: "Cosmiatría", d: "Colchón de 15 cm con espuma 4D para sesiones largas." },
    ],
    incluye: [
      { icon: "couch", t: "Camilla LUMA Premium", d: "3 motores, en blanco, beige o negro." },
      { icon: "shoe-prints", t: "Botonera de pie", d: "Para moverla sin usar las manos." },
      { icon: "hand-holding-droplet", t: "Control remoto manual", d: "Altura, respaldo y piernas desde la mano." },
      { icon: "gem", t: "Cobertor de cristal", d: "Protege el tapizado entre paciente y paciente." },
    ],
    numerosImg: "/images/luma-premium/luma-premium-blanca-3.webp",
    numerosAlt: "Base de la LUMA Premium con luz LED y botonera de pie",
    numeros: numsPremium,
    numerosNota: "Motores certificados CE de 6000 N · luz LED ambiental en la base · cobertor de cristal incluido.",
    specs: [
      { title: "Sistema eléctrico y capacidad", rows: sistemaPremium },
      { title: "Dimensiones", rows: dimPremium },
      { title: "Materiales y construcción", rows: matPremium.concat([{ k: "Incluye", v: "Cobertor de cristal" }]) },
    ],
    consultoriosFiltro: "premium",
    relacionados: [R.gold, R.lum, R.cart],
  },

  gold: {
    codigo: "gold",
    entregaInmediata: true,
    verMas: [
      { t: "Qué incluye la LUMA Gold", html: "<p>La LUMA Gold no es un color más de la línea: es un set pensado como conjunto. Las tres piezas comparten el mismo acabado dorado, de modo que el consultorio queda armado de una sola vez, sin combinar equipamiento de distintas líneas.</p><ul><li><strong>Camilla eléctrica dorada.</strong> 3 motores independientes, reclinación de 0° a 90° y 3 modos de uso: sillón, semirreclinado y camilla plana.</li><li><strong>Silla profesional dorada.</strong> La silla del profesional, en el mismo acabado que la camilla. Incluida en el set, no es un adicional.</li><li><strong>LUMA Cart Gold.</strong> Carrito auxiliar de tres niveles con cajón central y estructura de tubo en dorado pulido.</li></ul>" },
      { t: "¿Para quién es la LUMA Gold?", html: "<p>Para el consultorio donde el equipamiento también comunica. Dermatología, cirugía plástica, medicina estética y estética avanzada: la LUMA Gold entrega la misma tecnología de 3 motores que la línea Premium, pero resuelta como un conjunto dorado que se lee como una decisión de diseño y no como una suma de partes.</p><p>Si buscás la misma camilla en blanco, beige o negro, el modelo es la <a href=\"/camillas-electricas/premium/\">LUMA Premium</a>.</p>" },
      { t: "Características principales", html: "<ul><li>3 motores independientes: altura general, respaldo y apoyapiernas</li><li>Motores certificados CE, con 6000 N de empuje</li><li>Control remoto manual y botonera de pie</li><li>Respaldo y apoyapiernas reclinables de 0° a 90°</li><li>Carga máxima de 200 kg (sección central)</li><li>3 modos de uso: sillón, semirreclinado y camilla plana</li><li>Tapizado en cuero PVC resistente, relleno de espuma 4D (colchón de 15 cm)</li><li>Iluminación LED ambiental en la base</li><li>Cobertor de cristal incluido</li><li>Silla profesional dorada y LUMA Cart Gold incluidos</li></ul>" },
      { t: "¿Por qué LUMA Gold?", html: "<p>En el mercado argentino conviven dos extremos: las camillas italianas importadas (precio muy alto, tiempos de entrega largos) y las fábricas nacionales masivas (calidad y diseño que no acompañan la imagen de un consultorio premium). LUMA ocupa el lugar del medio con intención, y la línea Gold lleva esa idea al límite: el set completo resuelto en una sola estética, con stock en Argentina.</p><ul><li>Camilla, silla y carrito con el mismo acabado dorado</li><li>Misma tecnología de 3 motores certificados CE de la línea Premium</li><li>Stock en Argentina, entrega sin demoras de importación</li></ul>" },
    ],
    name: "LUMA Gold",
    cat: "Camilla eléctrica dorada de 3 motores",
    precio: PRECIO_PRUEBA,
    precioNota: "+ IVA · o en pesos al oficial del día",
    colores: false,
    galeria: [
      { label: "Set completo", img: "/images/luma-gold/portada-luma-gold.webp", alt: "Set LUMA Gold: camilla eléctrica de base dorada, silla profesional y carrito LUMA Cart Gold" },
      { label: "Camilla", img: "/images/luma-gold/camilla-luma-gold-1.webp", alt: "Camilla eléctrica LUMA Gold con base dorada" },
      { label: "Silla dorada", img: "/images/luma-gold/luma-silla-gold.webp", alt: "Silla profesional dorada del set LUMA Gold" },
      { label: "Camilla plana", img: "/images/luma-gold/camilla-luma-gold-4.webp", alt: "Camilla eléctrica LUMA Gold en posición plana" },
      { label: "Respaldo", img: "/images/luma-gold/camilla-luma-gold-3.webp", alt: "Camilla eléctrica LUMA Gold con el respaldo elevado" },
      { label: "Base dorada", img: "/images/luma-gold/camilla-luma-gold-2.webp", alt: "Base dorada con botonera de la camilla LUMA Gold" },
      { label: "Cart Gold", img: "/images/luma-cart-gold/luma-cart-gold-1.webp", alt: "Carrito auxiliar LUMA Cart Gold" },
      { label: "Cart Gold", img: "/images/luma-cart-gold/luma-cart-gold-7.webp", alt: "Carrito auxiliar LUMA Cart Gold con productos" },
    ],
    beneficios: [
      { icon: "gem", t: "Incluye silla y LUMA Cart Gold" },
      { icon: "shoe-prints", t: "Botonera de pie y control remoto" },
      { icon: "sliders", t: "Sillón, semirreclinada o plana" },
    ],
    cruce: null,
    usosSub: "Medicina estética, dermatología y cirugía plástica, para quien busca un consultorio con identidad propia.",
    usos: [
      { icon: "user-doctor", t: "Medicina estética", d: "Sillón o semirreclinada para rellenos, toxina y aparatología." },
      { icon: "flask", t: "Dermatología", d: "Camilla plana para procedimientos y controles de piel." },
      { icon: "stethoscope", t: "Cirugía plástica", d: "Consultas y controles con la altura justa para trabajar." },
      { icon: "gem", t: "Consultorios de alta gama", d: "El set dorado completo marca la diferencia desde la entrada." },
    ],
    incluye: [
      { icon: "couch", t: "Camilla dorada", d: "3 motores, 3 modos de uso y cobertor de cristal." },
      { icon: "chair", t: "Silla profesional dorada", d: "En el mismo acabado. No es un adicional." },
      { icon: "dolly", t: "LUMA Cart Gold", d: "Carrito de tres niveles con cajón central." },
      { icon: "shoe-prints", t: "Botonera de pie y control remoto", d: "Para moverla sin usar las manos." },
    ],
    numerosImg: "/images/luma-gold/camilla-luma-gold-2.webp",
    numerosAlt: "Base dorada de la camilla LUMA Gold con botonera",
    numeros: numsPremium,
    numerosNota: "Misma camilla que la Premium: motores certificados CE de 6000 N, luz LED en la base y cobertor de cristal.",
    specs: [
      { title: "Sistema eléctrico y capacidad", rows: sistemaPremium },
      { title: "Dimensiones", rows: dimPremium },
      { title: "Materiales y construcción", rows: matPremium.concat([{ k: "Incluye", v: "Silla dorada, Cart Gold y cobertor" }]) },
    ],
    consultoriosFiltro: "todas",
    relacionados: [R.premium, R.lum, R.tech],
  },

  one: {
    codigo: "one",
    entregaInmediata: true,
    verMas: [
      { t: "Características principales", html: "<ul><li>3 motores: altura general, respaldo y apoyapiernas</li><li>Control remoto manual y botonera de pie</li><li>Respaldo y apoyapiernas reclinables de 0° a 90°</li><li>Carga máxima de 200 kg</li><li>Cabezal y reposabrazos removibles</li><li>Apoyapiernas extensible</li><li>Cobertor de cristal incluido</li><li>Soporte de acero inoxidable, base de ABS</li><li>Diseño minimalista línea LUMA</li></ul>" },
      { t: "Cuidado y mantenimiento", html: "<ul><li><strong>Lejos de la luz solar.</strong> No exponer a luz solar directa: la exposición prolongada puede oxidar y deteriorar el material.</li><li><strong>Ambiente seco.</strong> Mantener en ambiente seco, evitando humedad excesiva y limpiadores alcalinos.</li><li><strong>Limpieza habitual.</strong> Limpiar con un paño húmedo después de cada uso.</li><li><strong>Superficie estable.</strong> Colocar sobre una superficie plana y estable.</li><li><strong>Ante derrames.</strong> Absorber el líquido de inmediato con papel.</li></ul>" },
    ],
    name: "LUMA One",
    cat: "Camilla eléctrica de 3 motores",
    precio: PRECIO_PRUEBA,
    precioNota: "+ IVA · o en pesos al oficial del día",
    colores: false,
    // Mármol primero (01/12). Solo tapizado blanco: nada de luma-one-1 a 10
    // (beige) ni del recorte luma-one-blanca-ambiente.
    galeria: [
      { label: "En el showroom", img: "/images/luma-one/luma-one-marmol-sillon.webp", alt: "Camilla eléctrica LUMA One blanca en posición sillón, en el showroom" },
      { label: "Camilla plana", img: "/images/luma-one/luma-one-marmol-camilla.webp", alt: "Camilla eléctrica LUMA One blanca en posición plana, en el showroom" },
      { label: "Posición sillón", img: "/images/luma-one/luma-one-blanca-sillon.webp", alt: "Camilla eléctrica LUMA One blanca en posición sillón" },
      { label: "Vista 3/4", img: "/images/luma-one/luma-one-blanca-34.webp", alt: "Camilla eléctrica LUMA One blanca, vista tres cuartos con la botonera de la base" },
      { label: "Camilla plana", img: "/images/luma-one/luma-one-blanca-camilla.webp", alt: "Camilla eléctrica LUMA One blanca en posición plana, vista lateral" },
      { label: "De frente", img: "/images/luma-one/luma-one-blanca-frente.webp", alt: "Camilla eléctrica LUMA One blanca de frente" },
    ],
    beneficios: [
      { icon: "bolt", t: "3 motores con botonera de pie" },
      { icon: "sliders", t: "Apoyapiernas partido y extensible" },
      { icon: "lightbulb", t: "Base con luz LED" },
    ],
    cruce: null,
    usosSub: "Centros de estética y cosmetólogas que pasan de una camilla fija a una eléctrica.",
    usos: [
      { icon: "spa", t: "Cosmetología facial", d: "Sillón o semirreclinada, con la altura justa para tu espalda." },
      { icon: "wand-magic-sparkles", t: "Pestañas y cejas", d: "Cabezal y reposabrazos removibles para trabajar cerca." },
      { icon: "gem", t: "Aparatología y faciales premium", d: "Altura y respaldo eléctricos para trabajar cómoda con cada equipo." },
      { icon: "hand-holding-droplet", t: "Corporales", d: "Camilla plana de 185 cm para masajes y aparatología." },
    ],
    incluye: [
      { icon: "couch", t: "Camilla LUMA One", d: "3 motores y luz LED en la base." },
      { icon: "shoe-prints", t: "Botonera de pie y control remoto", d: "Para moverla sin usar las manos." },
      { icon: "up-down", t: "Cabezal y reposabrazos", d: "Removibles, para trabajar más cerca." },
      { icon: "gem", t: "Cobertor de cristal", d: "Protege el tapizado entre paciente y paciente." },
    ],
    numerosImg: "/images/luma-one/luma-one-blanca-34.webp",
    numerosAlt: "Camilla eléctrica LUMA One blanca con la botonera y la luz LED de la base",
    numeros: [
      { big: "3", small: "motores" },
      { big: "200 kg", small: "carga máxima" },
      { big: "0°–90°", small: "respaldo y piernas" },
      { big: "60–80", small: "cm de altura" },
      { big: "185 × 55", small: "cm extendida" },
      { big: "222 cm", small: "con cabezal" },
    ],
    numerosNota: "Cabezal y reposabrazos removibles · apoyapiernas extensible · cobertor de cristal incluido.",
    specs: [
      { title: "Sistema eléctrico y regulación", rows: [
        { k: "Motores", v: "3 (altura, respaldo, apoyapiernas)" },
        { k: "Control", v: "Remoto manual y botonera de pie" },
        { k: "Respaldo y apoyapiernas", v: "0° a 90°" },
        { k: "Alimentación", v: "AC 100–130 V / 220–240 V" },
        { k: "Potencia máxima", v: "300 W" },
      ] },
      { title: "Medidas y capacidad", rows: [
        { k: "Carga máxima", v: "200 kg" },
        { k: "Altura de la base", v: "60 – 80 cm" },
        { k: "Largo extendida", v: "185 cm" },
        { k: "Largo con cabezal y apoyapiernas", v: "222 cm" },
        { k: "Ancho / con reposabrazos", v: "55 cm / 82 cm" },
        { k: "Cabezal / apoyapiernas", v: "49 cm / 34 cm" },
        { k: "Altura en posición sillón / con cabezal", v: "154 cm / 166 cm" },
      ] },
      { title: "Materiales y construcción", rows: [
        { k: "Estructura interna", v: "Multilaminado, espuma y herrajes metálicos" },
        { k: "Soporte / brazo", v: "Acero inoxidable" },
        { k: "Base", v: "Carcasa de ABS" },
      ] },
    ],
    consultoriosFiltro: "todas",
    relacionados: [R.premium, R.cart, R.lum],
  },

  ginecologica: {
    codigo: "ginecologica",
    // Sin «Entrega inmediata» ni «sin stock»: llega stock a principios de
    // enero y se siguen recibiendo consultas (LUMA, 30/11).
    entregaInmediata: false,
    verMas: [
      { t: "¿Para quién es la LUMA Ginecológica?", html: "<p>Pensada para ginecólogos, tocoginecólogos, urólogos y profesionales de la medicina estética íntima. Sus pierneras ajustables y removibles permiten usar la misma camilla en posición ginecológica o como camilla estándar, maximizando la versatilidad del consultorio sin invertir en dos equipos.</p>" },
      { t: "Para qué consultas sirve", html: "<ul><li><strong>Controles ginecológicos.</strong> Examen ginecológico, toma de PAP y controles de rutina con las pierneras colocadas y la paciente bien posicionada.</li><li><strong>Colposcopía y procedimientos.</strong> Con la botonera de pie ajustás la altura sin soltar el instrumental. Para la zona de trabajo, se complementa con una <a href=\"/luminarias/\">luminaria LED</a>.</li><li><strong>Estética íntima.</strong> Tratamientos de medicina estética íntima con la paciente cómoda y la altura justa para trabajar con la espalda recta.</li><li><strong>Consultas generales.</strong> Sin las pierneras funciona como camilla de consultorio de 3 motores: un solo equipo para todo tipo de consulta.</li></ul>" },
      { t: "Botonera de pie: regulás la camilla sin usar las manos", html: "<p>Es la gran diferencia de la LUMA Ginecológica. La botonera está integrada en la base y se acciona con el pie: cambiás la altura o la posición de la paciente en pleno examen, con los guantes puestos y el instrumental en la mano. No tenés que soltar nada ni tocar el control, así cuidás la higiene del procedimiento y no cortás la consulta.</p><ul><li>Manos libres: ajustás la camilla sin soltar el instrumental</li><li>Guantes limpios: no tocás el control durante el procedimiento</li><li>Sin cortes: reposicionás a la paciente sin moverte de tu lugar</li><li>Control de mano incluido, para acomodar a la paciente antes de empezar</li></ul>" },
      { t: "Características principales", html: "<ul><li>3 motores independientes: altura, respaldo y apoyapiernas</li><li>Botonera de pie integrada en la base y control de mano</li><li>Pierneras (también llamadas estribos) ajustables en ángulo y altura, y removibles: doble uso</li><li>Altura regulable de 60 a 83 cm</li><li>Carga máxima de 200 kg</li><li>Bandeja extraíble incorporada</li><li>Reposabrazos removibles</li><li>Iluminación LED integrada en la base</li><li>Tapizado de grado médico, fácil de higienizar, con colchón de 11 cm</li></ul>" },
      { t: "Cuidado y mantenimiento", html: "<ul><li><strong>Lejos de la luz solar.</strong> No la expongas a luz solar directa: con el tiempo oxida y deteriora el material. Si está cerca de una ventana, usá cortinas.</li><li><strong>Ambiente seco.</strong> Evitá la humedad excesiva y las temperaturas muy altas, que corroen las partes metálicas.</li><li><strong>Limpieza habitual.</strong> Pasale un paño apenas humedecido en agua limpia y secala con un paño seco. Sin productos alcalinos ni corrosivos.</li><li><strong>Nunca con agua directa.</strong> No la enjuagues con agua. Mientras esté enchufada, mantenela seca.</li><li><strong>Ante derrames.</strong> Absorbé el líquido de inmediato con papel y secá con un paño suave.</li><li><strong>Superficie estable.</strong> Apoyala sobre un piso plano y nivelado.</li></ul>" },
      { t: "¿Por qué LUMA Ginecológica?", html: "<p>Las camillas y sillas ginecológicas tradicionales cumplen una sola función y se regulan a mano o con un control que obliga a soltar lo que tenés en la mano. La LUMA Ginecológica resuelve las dos cosas: se maneja con el pie durante el examen y, al remover las pierneras, se convierte en camilla estándar en segundos. Con los estribos puestos trabaja como silla ginecológica; sin ellos, como camilla de consultorio.</p><ul><li>Botonera de pie: manos libres durante todo el examen</li><li>Doble función: silla ginecológica y camilla estándar</li><li>LED en base: visibilidad sin iluminación externa adicional</li><li>Tapizado de grado médico: higienización rápida entre pacientes</li><li>Diseño minimalista acorde al estándar visual LUMA</li></ul>" },
    ],
    name: "LUMA Ginecológica",
    cat: "Camilla ginecológica eléctrica de 3 motores",
    precio: PRECIO_PRUEBA,
    precioNota: "+ IVA · o en pesos al oficial del día",
    colores: false,
    // Orden de LUMA (01/12): mármol primero. Sin repetidas (02, 04, 10, 11,
    // 14, 15), sin piernas hacia arriba ni flechas (06, 09, 16 a 19).
    galeria: [
      { label: "En el showroom", img: "/images/luma-ginecologica/luma-ginecologica-marmol.webp", alt: "Camilla ginecológica eléctrica LUMA con pierneras, en el showroom" },
      { label: "Con pierneras", img: "/images/luma-ginecologica/luma-ginecologica-pie-01.webp", alt: "Camilla ginecológica eléctrica LUMA con pierneras y botonera de pie" },
      { label: "De frente", img: "/images/luma-ginecologica/luma-ginecologica-pie-03.webp", alt: "Camilla ginecológica eléctrica LUMA de frente" },
      { label: "Sillón", img: "/images/luma-ginecologica/luma-ginecologica-pie-05.webp", alt: "Camilla ginecológica LUMA en posición sillón" },
      { label: "Semirreclinada", img: "/images/luma-ginecologica/luma-ginecologica-pie-07.webp", alt: "Camilla ginecológica LUMA semirreclinada" },
      { label: "Botonera de pie", img: "/images/luma-ginecologica/luma-ginecologica-pie-08.webp", alt: "Botonera de pie integrada en la base de la camilla ginecológica LUMA" },
      { label: "Cabezal", img: "/images/luma-ginecologica/luma-ginecologica-pie-12.webp", alt: "Cabezal de la camilla ginecológica LUMA" },
      { label: "Control de mano", img: "/images/luma-ginecologica/luma-ginecologica-pie-13.webp", alt: "Control de mano de la camilla ginecológica LUMA" },
    ],
    beneficios: [
      { icon: "shoe-prints", t: "Botonera de pie: manos libres" },
      { icon: "up-down", t: "Pierneras removibles: doble uso" },
      { icon: "lightbulb", t: "Luz LED integrada en la base" },
    ],
    cruce: null,
    usosSub: "Ginecología, urología y estética íntima. Con las pierneras fuera, funciona como camilla de consultorio médico general.",
    usos: [
      { icon: "stethoscope", t: "Controles ginecológicos", d: "Examen, PAP y controles de rutina con pierneras." },
      { icon: "shoe-prints", t: "Colposcopía", d: "Ajustás la altura con el pie sin soltar el instrumental." },
      { icon: "spa", t: "Estética íntima", d: "La paciente cómoda y la altura justa para trabajar." },
      { icon: "user-doctor", t: "Consultas generales", d: "Sin pierneras funciona como camilla de 3 motores." },
    ],
    incluye: [
      { icon: "couch", t: "Camilla LUMA Ginecológica", d: "3 motores y luz LED en la base." },
      { icon: "up-down", t: "Pierneras", d: "Ajustables y removibles: doble uso." },
      { icon: "shoe-prints", t: "Botonera de pie y control de mano", d: "Para moverla sin soltar el instrumental." },
      { icon: "clipboard-check", t: "Bandeja y reposabrazos", d: "Bandeja extraíble y reposabrazos removibles." },
    ],
    numerosImg: "/images/luma-ginecologica/luma-ginecologica-pie-08.webp",
    numerosAlt: "Botonera de pie de la LUMA Ginecológica",
    numeros: [
      { big: "3", small: "motores" },
      { big: "200 kg", small: "carga máxima" },
      { big: "60–83", small: "cm de altura" },
      { big: "189 × 60", small: "cm de largo y ancho" },
      { big: "11 cm", small: "colchón" },
      { big: "2 en 1", small: "ginecológica y estándar" },
    ],
    numerosNota: "Bandeja extraíble · reposabrazos removibles · control de mano incluido · tapizado de grado médico.",
    specs: [
      { title: "Sistema eléctrico y capacidad", rows: [
        { k: "Motores", v: "3 (altura, respaldo, apoyapiernas)" },
        { k: "Control", v: "Botonera de pie y control de mano" },
        { k: "Carga máxima", v: "200 kg" },
        { k: "Altura regulable", v: "60 – 83 cm" },
        { k: "Pierneras", v: "Ajustables y removibles" },
        { k: "Bandeja", v: "Extraíble" },
        { k: "Reposabrazos", v: "Removibles" },
        { k: "Iluminación", v: "LED integrada en la base" },
      ] },
      { title: "Dimensiones", rows: [
        { k: "Largo total", v: "189 cm" },
        { k: "Ancho", v: "60 cm" },
        { k: "Colchón", v: "11 cm" },
        { k: "Cabezal", v: "47 × 28 cm" },
        { k: "Reposabrazos", v: "58 × 11 cm" },
        { k: "Base", v: "97 × 53 cm" },
      ] },
    ],
    consultoriosFiltro: "ginecologica",
    relacionados: [R.one, R.tech, R.lum],
  },

  // Luminaria: mismo template que las camillas. Textos sacados de la ficha
  // anterior (/luminarias/ y sus preguntas frecuentes), sin datos nuevos.
  // Sin precio (venta a consultar, como antes), sin «Qué incluye» y sin la
  // mención de motores en la garantía (`sinMotores`).
  luminaria: {
    codigo: "luminaria",
    entregaInmediata: true,
    name: "Luminaria LED LUMA",
    reelsNombre: "Luminaria LED",
    reelsBajada: "Mirá la luminaria en uso en consultorios reales, en nuestro Instagram.",
    cat: "Lámpara LED de 3 colores de luz",
    precio: null,
    sinMotores: true,
    colores: [
      { label: "Blanco", hex: "#FFFFFF" },
      { label: "Negro", hex: "#1A1A1A" },
    ],
    galeria: [
      { color: "Blanco", label: "Blanco", img: "/images/luma-luminarias/portada-luminaria-blanca.webp", alt: "Luminaria LED LUMA para consultorio estético, color blanco" },
      { color: "Blanco", label: "Blanco", img: "/images/luma-luminarias/hf_20260814_234841_f9447d71-9773-424a-87bc-beea4a9f98d3.webp", alt: "Luminaria LED LUMA blanca junto a un sillón de tratamiento" },
      { color: "Blanco", label: "Blanco", img: "/images/luma-luminarias/hf_20260814_234816_04c03a81-6301-4216-b608-ee40bf56e27f.webp", alt: "Luminaria LED LUMA blanca encendida en un consultorio" },
      { color: "Blanco", label: "Blanco", img: "/images/luma-luminarias/hf_20260814_234902_10a5b3ee-af42-4349-a93c-af481c88e31a.webp", alt: "Detalle del cabezal en arco de la Luminaria LED LUMA blanca, encendida" },
      { color: "Blanco", label: "Blanco", img: "/images/luma-luminarias/hf_20260814_234825_23624cc4-c340-4dc9-b550-6a49552634ca.webp", alt: "Base circular de la Luminaria LED LUMA blanca" },
      { color: "Blanco", label: "Blanco", img: "/images/luma-luminarias/hf_20260814_234810_25b8d1f4-0001-4d3a-bf0e-fc289d7d84bb.webp", alt: "Luminaria LED LUMA blanca en un consultorio con piso de madera" },
      { color: "Blanco", label: "Blanco", img: "/images/luma-luminarias/luminaria-blanca-1.webp", alt: "Luminaria LED LUMA blanca en el pasillo de un consultorio de estética" },
      { color: "Negro", label: "Negro", img: "/images/luma_luminaria.webp", alt: "Luminaria LED LUMA para consultorio estético, color negro" },
      { color: "Negro", label: "Negro", img: "/images/luma-luminarias/hf_20260814_234847_eb029ad4-a052-4267-aecf-ddc56953ddb8.webp", alt: "Luminaria LED LUMA negra encendida en un consultorio" },
    ],
    beneficios: [
      { icon: "lightbulb", t: "3 colores de luz: fría, media y cálida" },
      { icon: "circle-notch", t: "Aro que gira 360°" },
      { icon: "up-down", t: "Altura regulable de 1,28 a 1,74 m" },
    ],
    cruce: null,
    usosSub: "Para procedimientos estéticos, dermatológicos y médicos. Acompaña la línea visual de los equipos LUMA.",
    usos: [
      { icon: "wand-magic-sparkles", t: "Procedimientos estéticos", d: "Luz clara y pareja sobre la zona de trabajo, sin puntos concentrados." },
      { icon: "user-doctor", t: "Dermatología", d: "Luz fría para ver el detalle de la piel con fidelidad de color." },
      { icon: "stethoscope", t: "Consultorio médico", d: "Brazo en voladizo: la luz queda sobre la camilla sin que el pie estorbe." },
      { icon: "spa", t: "Jornadas largas y bienestar", d: "Luz media o cálida para trabajar horas sin cansar la vista." },
    ],
    incluye: null,
    numerosImg: "/images/luma-luminarias/hf_20260814_234902_10a5b3ee-af42-4349-a93c-af481c88e31a.webp",
    numerosAlt: "Cabezal en arco de la Luminaria LED LUMA blanca, encendida",
    numeros: [
      { big: "3", small: "colores de luz" },
      { big: "360°", small: "de giro del aro" },
      { big: "1,28–1,74", small: "m de altura" },
      { big: "1", small: "interruptor para los 3 colores" },
      { big: "2", small: "colores: blanco y negro" },
      { big: "Único", small: "tamaño" },
    ],
    numerosNota: "Cabezal en arco de luz continua · brazo en voladizo · base de bajo perfil con peso.",
    specs: [
      { title: "Iluminación", rows: [
        { k: "Cabezal de luz", v: "Arco luminoso continuo, con luz difusa y pareja, sin puntos concentrados" },
        { k: "Colores de luz", v: "Fría, media y cálida" },
        { k: "Cambio de color", v: "Apagando y prendiendo el mismo interruptor" },
        { k: "Aro", v: "Gira 360° para orientarlo sobre la zona de trabajo" },
      ] },
      { title: "Estructura y medidas", rows: [
        { k: "Altura", v: "Regulable de 1,28 m a 1,74 m" },
        { k: "Caño vertical", v: "Con unión telescópica para regular la altura" },
        { k: "Brazo", v: "En voladizo: deja el cabezal por delante del pie, sobre la camilla" },
        { k: "Base", v: "Disco circular plano, de bajo perfil y con peso para dar estabilidad" },
        { k: "Colores", v: "Blanco y negro" },
        { k: "Tamaño", v: "Único" },
      ] },
    ],
    consultoriosFiltro: null,
    relacionados: [R.premium, R.one, R.tech],
  },

  // Bloque «Pago, envío y garantía» (igual en las 5).
  mostrarStock: false,
};
