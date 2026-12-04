# LUMA — camillasluma.com (build One Shot)

Cliente de Jungle Growth. LUMA vende camillas eléctricas premium y
equipamiento médico estético en Argentina. Público: médicos y dueños de
centros de estética (perfil "Paula"). Contactos cliente: Marcelo y Micaela Galer.

## Plan maestro
El plano de obra completo está en `docs/luma-reestructuracion-web.md`.
LEÉLO antes de ejecutar cualquier fase. Seguí el orden de la sección 12
(Orden de ejecución). No improvises fuera de ese plan.

## Reglas de oro (no negociables)
- NO INVENTES los placeholders. Dejalos visibles como `{{...}}` o
  `⚠️ A CONFIRMAR` hasta que el cliente los confirme:
  {{GARANTIA}}, {{CART_GOLD_PRECIO}},
  {{CART_GOLD_IMG}}, {{ONE_IMG}}, {{SHOWROOM_CP_PALERMO}},
  {{SHOWROOM_CP_BELGRANO}}, {{HEX_OFICIALES}}.
- GARANTÍA: hay conflicto ("1 año" vs "1 año sillas / 2 años motores").
  No escribas plazos definitivos. Usá {{GARANTIA}}.
- PRECIOS: mostralos como "consultar / a partir de" (venta por cotización).
  No publiques cifras sin confirmar vigencia.
- NUNCA schema `Review` / `AggregateRating` sobre testimonios placeholder.
  Riesgo de penalización. Solo con reseñas reales.
- Todo en VOSEO. Sin "Contáctanos" / "Completá" mezclados.
- Medidas: ante una diferencia, manda la tabla "Catálogo y specs · FUENTE ÚNICA de medidas"
  de Tarsán (cliente LUMA), no los manuales del fabricante.
- Luz LED de la base: Premium y Gold = blanca cálida (nunca azul).
  One y Ginecológica = azul. Confirmado por Marcelo (02/12/2026; Ginecológica
  confirmada por LUMA el 04/12/2026).
  Las Premium anteriores venían con luz azul: las fotos REALES de clientes y
  exposiciones quedan como están (no se recolorean). La regla aplica a fotos
  de producto/renders y a los textos.
- Un solo H1 por página.

## Convenciones técnicas
- Salida estática: HTML/CSS/JS. Sin CMS ni theme.
- Header, footer y bloques = componentes/partials compartidos.
  UNA fuente de verdad, no copiar en 14 páginas.
- `lang="es-AR"`. Imágenes → WebP, con alt real, lazy, width/height.

## Marca
- Navy `#0A2956` es el color madre (hex a confirmar → {{HEX_OFICIALES}}).
- Poppins (cuerpo, Google Fonts). Behind the Nineties (títulos, MAYÚSCULAS
  — licencia web a confirmar; si no está, definí fallback).

## Flujo de trabajo
- Antes de escribir código en una fase, MOSTRAME el plan y esperá mi OK.
- Trabajamos UNA fase por vez. No encadenes fases sin que yo revise.
- Al terminar una fase, listame qué quedó como {{PLACEHOLDER}} / ⚠️ pendiente.

## Comandos
- Build: `npm run build` (Eleventy, sale en `_site/`).
- Preview local: `npm run serve` (http://localhost:8080).

## Hosting (desde sep-2026)
- La web está en Hostinger (plan Single, LiteSpeed). YA NO se usa Netlify:
  no crear `_headers`, `_redirects` ni `netlify.toml`.
- Caché, redirects 301, página 404, https y www→sin www viven en `.htaccess`
  (raíz del repo, Eleventy lo copia a `_site/`). Un redirect nuevo va ahí.
- LiteSpeed ignora `<If>` y `expr=` en `.htaccess`: usar `<FilesMatch>`/`RewriteRule`.
- Publicar: push a `main`. GitHub Actions (`.github/workflows/deploy.yml`)
  compila y sube `_site/` por FTP a `domains/camillasluma.com/public_html`
  (credenciales en los secrets del repo: FTP_SERVER, FTP_USERNAME,
  FTP_PASSWORD). El zip manual por el administrador de archivos queda solo
  como respaldo si el deploy falla.
