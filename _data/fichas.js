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
/* «En números»: las mismas 6 tarjetas en las 4 camillas, con los datos de la
   tabla «Catálogo y specs · FUENTE ÚNICA de medidas» de Tarsán (02/12).
   Motores · carga · altura · largo · ancho · controles. */
const numeros = (altura, largo, ancho, control) => [
  { big: "3", small: "motores" },
  { big: "200", small: "kg de carga máxima" },
  { big: altura, small: "cm de altura" },
  { big: largo, small: "cm de largo" },
  { big: ancho, small: "cm de ancho" },
  { big: "2", small: control },
];
const numsPremium = numeros("60–76", "190", "71", "controles: de pie y remoto");

module.exports = {
  premium: {
    codigo: "premium",
    entregaInmediata: true,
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
    usosSub: "Medicina estética, dermatología, cirugía plástica, centros de estética y cosmiatras.",
    usos: [
      { icon: "spa", t: "Estética facial", d: "Sillón o semirreclinada para limpiezas, peelings y aparatología." },
      { icon: "person", t: "Estética corporal y depilación", d: "Camilla plana de 190 cm para masajes, drenaje y depilación." },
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
    usosSub: "Medicina estética, dermatología, cirugía plástica y estética avanzada, para quien busca un consultorio con identidad propia.",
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
    numeros: numeros("60–80", "185", "55", "controles: de pie y remoto"),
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
      { t: "Cuidado y mantenimiento", html: "<ul><li><strong>Lejos de la luz solar.</strong> No la expongas a luz solar directa: con el tiempo oxida y deteriora el material. Si está cerca de una ventana, usá cortinas.</li><li><strong>Ambiente seco.</strong> Evitá la humedad excesiva y las temperaturas muy altas, que corroen las partes metálicas.</li><li><strong>Limpieza habitual.</strong> Pasale un paño apenas humedecido en agua limpia y secala con un paño seco. Sin productos alcalinos ni corrosivos.</li><li><strong>Nunca con agua directa.</strong> No la enjuagues con agua. Mientras esté enchufada, mantenela seca.</li><li><strong>Ante derrames.</strong> Absorbé el líquido de inmediato con papel y secá con un paño suave.</li><li><strong>Superficie estable.</strong> Apoyala sobre un piso plano y nivelado.</li></ul>" },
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
    usosSub: "Ginecología, tocoginecología, urología y estética íntima. Con las pierneras fuera, funciona como camilla de consultorio médico general.",
    usos: [
      { icon: "stethoscope", t: "Controles ginecológicos", d: "Examen, PAP y controles de rutina con pierneras." },
      { icon: "shoe-prints", t: "Colposcopía", d: "Ajustás la altura con el pie sin soltar el instrumental." },
      { icon: "spa", t: "Estética íntima", d: "La paciente cómoda y la altura justa para trabajar." },
      { icon: "user-doctor", t: "Consultas generales", d: "Sin pierneras funciona como camilla de 3 motores." },
    ],
    incluye: [
      { icon: "couch", t: "Camilla LUMA Ginecológica", d: "3 motores y luz LED en la base." },
      { icon: "up-down", t: "Pierneras (estribos)", d: "Ajustables en ángulo y altura, y removibles: doble uso." },
      { icon: "shoe-prints", t: "Botonera de pie y control de mano", d: "Para moverla sin soltar el instrumental." },
      { icon: "clipboard-check", t: "Bandeja y reposabrazos", d: "Bandeja extraíble y reposabrazos removibles." },
    ],
    numerosImg: "/images/luma-ginecologica/luma-ginecologica-pie-08.webp",
    numerosAlt: "Botonera de pie de la LUMA Ginecológica",
    numeros: numeros("60–83", "189", "60", "controles: de pie y de mano"),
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
        { k: "Tapizado", v: "Grado médico, fácil de higienizar" },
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
    // Envío gratis a CABA y GBA es solo para camillas (Tomy, 14/12).
    sinEnvioGratis: true,
    entregaInmediata: true,
    name: "Luminaria LED LUMA",
    reelsNombre: "Luminaria LED",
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

  // Carritos (12/12): mismo template que las camillas. Textos y medidas
  // sacados de las fichas anteriores (/carritos-auxiliares/luma-cart/ y
  // /luma-tech/), sin datos nuevos. Sin precio (venta a consultar), sin
  // motores en la garantía (`sinMotores`) y con entrega inmediata (LUMA, 30/11).
  // La descripción larga pasa a «Ver más», al final de «Para quién es».
  cart: {
    codigo: "cart",
    // Envío gratis a CABA y GBA es solo para camillas (Tomy, 14/12).
    sinEnvioGratis: true,
    entregaInmediata: true,
    name: "LUMA Cart",
    cat: "Carrito auxiliar para cabinas de estética",
    precio: null,
    sinMotores: true,
    galeria: [
      { label: "Vista general", img: "/images/luma-cart/image-1.webp", alt: "LUMA Cart, carrito auxiliar blanco de diseño curvo" },
      { label: "Con productos", img: "/images/luma-cart/image-7.webp", alt: "LUMA Cart con productos de estética en sus tres niveles" },
      { label: "De perfil", img: "/images/luma-cart/image-2.webp", alt: "Silueta curva del LUMA Cart, de perfil" },
      { label: "Bandeja superior", img: "/images/luma-cart/image-3.webp", alt: "LUMA Cart, bandeja superior y aberturas" },
      { label: "Detalle", img: "/images/luma-cart/image-4.webp", alt: "Detalle de la bandeja superior del LUMA Cart, con borde perimetral" },
      { label: "Ruedas", img: "/images/luma-cart/image-6.webp", alt: "LUMA Cart, base con ruedas giratorias" },
      { label: "Abertura", img: "/images/luma-cart/image-5.webp", alt: "Detalle de la abertura curva del LUMA Cart" },
    ],
    beneficios: [
      { icon: "layer-group", t: "3 niveles de apoyo" },
      { icon: "dolly", t: "Ruedas giratorias con horquilla cromada" },
      { icon: "spray-can-sparkles", t: "Superficie lisa y de fácil limpieza" },
    ],
    cruce: null,
    usosSub: "Para centros de estética, consultorios y espacios de salud y bienestar. Sigue la línea visual de las camillas LUMA.",
    usos: [
      { icon: "spa", t: "Cabinas de estética", d: "Productos, insumos y accesorios al alcance de la mano en cada tratamiento." },
      { icon: "user-doctor", t: "Consultorios médicos", d: "Ordena lo que usás en cada procedimiento, junto a la camilla." },
      { icon: "layer-group", t: "Uso inmediato y reserva", d: "Bandeja superior para lo que usás ya; estante intermedio y bandeja inferior para el resto." },
      { icon: "shapes", t: "Diseño que acompaña", d: "Silueta curva y blanco laqueado, con el mismo lenguaje que las camillas LUMA." },
    ],
    verMas: [
      { t: "Descripción del LUMA Cart", html: "<p>El LUMA Cart es un carrito auxiliar diseñado para mantener el consultorio organizado y optimizar el trabajo diario. Cuenta con tres niveles de apoyo y aberturas funcionales que permiten tener insumos, productos y accesorios siempre al alcance de la mano durante cada procedimiento.</p><p>Su silueta curva y terminaciones limpias aportan elegancia, funcionalidad y orden, integrándose de forma armónica junto a las camillas y equipos de la línea LUMA en espacios de estética, salud y bienestar.</p>" },
    ],
    incluye: null,
    numerosImg: "/images/luma-cart/image-7.webp",
    numerosAlt: "LUMA Cart con productos de estética en sus tres niveles",
    numeros: [
      { big: "3", small: "niveles de apoyo" },
      { big: "68", small: "cm de alto" },
      { big: "45", small: "cm de largo" },
      { big: "36", small: "cm de ancho" },
      { big: "45 × 36", small: "cm de bandeja superior" },
      { big: "1", small: "pieza moldeada, sin tornillos a la vista" },
    ],
    specs: [
      { title: "Especificaciones", rows: [
        { k: "Niveles de apoyo", v: "3" },
        { k: "Color", v: "Blanco" },
        { k: "Terminación", v: "Laqueada brillante" },
        { k: "Desplazamiento", v: "Ruedas giratorias integradas en la base" },
        { k: "Superficie", v: "Lisa, resistente y de fácil limpieza" },
      ] },
      { title: "Dimensiones", rows: [
        { k: "Largo", v: "45 cm" },
        { k: "Ancho", v: "36 cm" },
        { k: "Alto total", v: "68 cm" },
        { k: "Bandeja superior (mesa)", v: "45 × 36 cm" },
      ] },
      { title: "Componentes y estructura", rows: [
        { k: "Bandeja superior", v: "45 × 36 cm, con borde perimetral elevado y manija integrada en el lateral" },
        { k: "Estante intermedio", v: "Segundo nivel, accesible por las aberturas laterales" },
        { k: "Bandeja inferior", v: "A ras del piso, con borde perimetral; funciona como pie del carrito" },
        { k: "Cuerpo", v: "Pieza moldeada continua de silueta curva, sin uniones ni tornillos a la vista" },
        { k: "Aberturas", v: "Cortes curvos que dan acceso al estante intermedio" },
        { k: "Ruedas", v: "Giratorias, con horquilla cromada, integradas en la base" },
      ] },
    ],
    consultoriosFiltro: null,
    relacionados: [R.premium, R.gold, R.tech],
  },

  tech: {
    codigo: "tech",
    // Envío gratis a CABA y GBA es solo para camillas (Tomy, 14/12).
    sinEnvioGratis: true,
    entregaInmediata: true,
    name: "LUMA Tech",
    cat: "Carrito para aparatología estética",
    precio: null,
    sinMotores: true,
    galeria: [
      { label: "Vista general", img: "/images/luma-tech/luma-tech-1.webp", alt: "LUMA Tech, carrito blanco reforzado para aparatología" },
      { label: "Con equipo", img: "/images/luma-tech/luma-tech-7.webp", alt: "LUMA Tech con un equipo de aparatología sobre la mesa superior" },
      { label: "De frente", img: "/images/luma-tech/luma-tech-2.webp", alt: "LUMA Tech de frente, con sus dos aperturas curvas" },
      { label: "En la cabina", img: "/images/luma-tech/luma-tech-3.webp", alt: "LUMA Tech junto a una camilla en una cabina de estética" },
      { label: "Panel trasero", img: "/images/luma-tech/luma-tech-6.webp", alt: "Parte trasera del LUMA Tech, con el panel de acceso para cables" },
      { label: "Aperturas", img: "/images/luma-tech/luma-tech-4.webp", alt: "Detalle de las aperturas frontales del LUMA Tech, con marco gris plata" },
      { label: "Ruedas", img: "/images/luma-tech/luma-tech-5.webp", alt: "Base del LUMA Tech con ruedas de alta movilidad y trabas" },
    ],
    beneficios: [
      { icon: "weight-hanging", t: "Estructura reforzada para aparatología" },
      { icon: "ethernet", t: "Paso de cables y zapatilla incluida" },
      { icon: "lock", t: "4 ruedas de alta movilidad con trabas" },
    ],
    cruce: null,
    usosSub: "Para sostener, trasladar y usar equipos de aparatología estética o médica de forma segura.",
    usos: [
      { icon: "bolt", t: "Aparatología estética", d: "Mesa amplia y estructura reforzada para sostener el equipo durante el tratamiento." },
      { icon: "user-doctor", t: "Medicina estética", d: "Lo movés con la manija y lo fijás con las trabas de las ruedas." },
      { icon: "ethernet", t: "Cabinas sin cables a la vista", d: "Los cables pasan por la apertura trasera y se conectan a la zapatilla incluida." },
      { icon: "box-open", t: "Accesorios al alcance", d: "Dos aperturas frontales para guardar productos y accesorios durante el procedimiento." },
    ],
    verMas: [
      { t: "Descripción del LUMA Tech", html: "<p>El LUMA Tech es un carrito auxiliar de estructura reforzada, especialmente diseñado para sostener equipos de medicina estética y aparatología. Su diseño robusto brinda mayor estabilidad y comodidad durante el trabajo, permitiendo trasladar y utilizar los equipos de forma segura y eficiente.</p><p>Además resuelve los cables a la vista: tiene una <strong>apertura trasera específica para pasarlos</strong> y un <strong>panel de acceso</strong>, señalizado con la leyenda «OPEN», que se desliza hacia arriba para llegar a las conexiones de los equipos. Los cables quedan guardados dentro de la columna y el frente del carrito, limpio y despejado.</p>" },
    ],
    incluye: [
      { icon: "dolly", t: "Carrito LUMA Tech", d: "Estructura reforzada, con 4 ruedas con traba." },
      { icon: "bolt", t: "Zapatilla de enchufes", d: "Para conectar y ordenar los cables de los equipos." },
    ],
    numerosImg: "/images/luma-tech/luma-tech-7.webp",
    numerosAlt: "LUMA Tech con un equipo de aparatología sobre la mesa superior",
    numeros: [
      { big: "82", small: "cm de alto" },
      { big: "40 × 32,8", small: "cm de mesa superior" },
      { big: "35,5 × 31,5", small: "cm de base" },
      { big: "4", small: "ruedas con traba" },
      { big: "2", small: "aperturas frontales" },
      { big: "1", small: "zapatilla de enchufes incluida" },
    ],
    specs: [
      { title: "Especificaciones", rows: [
        { k: "Formato", v: "Carrito de columna sobre base rodante" },
        { k: "Estructura", v: "Metálica reforzada" },
        { k: "Color", v: "Blanco, con molduras y marcos en gris plata" },
        { k: "Superficie de apoyo", v: "Mesa superior amplia y resistente" },
        { k: "Manija", v: "Integrada" },
        { k: "Paso de cables", v: "Apertura trasera" },
        { k: "Zapatilla de enchufes", v: "Incluida" },
        { k: "Ruedas", v: "4, de alta movilidad, con trabas" },
      ] },
      { title: "Dimensiones", rows: [
        { k: "Mesa superior", v: "40 × 32,8 cm" },
        { k: "Base inferior", v: "35,5 × 31,5 cm" },
        { k: "Altura total", v: "82 cm" },
        { k: "Punto más ancho", v: "La mesa superior, 40 cm" },
      ] },
      { title: "Componentes y estructura", rows: [
        { k: "Mesa superior", v: "Superficie de apoyo para el equipo, amplia y resistente" },
        { k: "Bandeja con manija", v: "Justo debajo de la mesa; integra la manija para mover el carrito" },
        { k: "Columna", v: "Cuerpo vertical que sostiene la mesa y aloja las aperturas" },
        { k: "Aperturas frontales", v: "Dos, curvas, con marco gris" },
        { k: "Panel trasero", v: "Se abre deslizando hacia arriba; señalizado con la leyenda «OPEN»" },
        { k: "Base", v: "Plataforma inferior que da estabilidad y monta las ruedas" },
      ] },
    ],
    consultoriosFiltro: null,
    relacionados: [R.cart, R.premium, R.lum],
  },

  // Bloque «Pago, envío y garantía» (igual en las 5).
  mostrarStock: false,
};
