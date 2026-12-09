/* =============================================
   Entorno del build. SITE_ENV=staging → sitio de prueba
   (prueba.camillasluma.com, workflow deploy-prueba.yml):
     - <meta name="robots" content="noindex, nofollow"> en todas las páginas
       y robots.txt con «Disallow: /» (_staging/robots.txt);
     - sin GTM (y por lo tanto sin GA4 ni píxeles, que viven adentro);
     - sin sitemap.xml ni la clave de IndexNow;
     - canonical igual que producción (https://camillasluma.com/…).
   Sin SITE_ENV el build es exactamente el de producción.
   ============================================= */
module.exports = {
  staging: process.env.SITE_ENV === "staging",
};
