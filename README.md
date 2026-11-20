# appuntao-web

Sitio de **appuntao** (antes «fiao»), la app para llevar el fiado desde el celular (Android y iPhone).
Astro + Tailwind v4, sin JavaScript de framework en el navegador.

El sitio tiene dos audiencias, con el patrón de pestañas de nequi.com.co:

| Página | Para quién | Qué muestra |
| --- | --- | --- |
| `/` | **Para negocios** | El modo tendero: fiar, cobrar por WhatsApp, equipo con roles, varios negocios |
| `/personas` | **Para personas** | El modo cliente: lo que debes en cada tienda, extracto, aviso de pago |
| `/terminos` | Todos | Términos y Condiciones (la app enlaza aquí desde el registro) |

## Comandos

```bash
npm install
npm run dev       # http://localhost:4321
npm run check     # astro check (tipos)
npm run build     # sitio estático en dist/
npm run preview   # sirve dist/
```

## Dónde está cada cosa

| Qué | Dónde |
| --- | --- |
| Copy compartido (audiencias, descarga, contacto, modales, footer) | `src/data/site.ts` |
| Copy de "Para negocios" | `src/data/negocios.ts` |
| Copy de "Para personas" | `src/data/personas.ts` |
| Términos y Condiciones (copia de `appuntao-mobil/src/domain/legal.ts`) | `src/data/legal.ts` |
| Dominio, título, descripción, imagen OG | `src/lib/seo.ts` (+ `site` en `astro.config.mjs` y `public/robots.txt`) |
| JSON-LD por página (`@graph`) | `src/lib/structured-data.ts` |
| Tokens del design system (calcados de appuntao-mobil) | `src/styles/global.css` |
| Secciones genéricas (héroe, filas de producto, catálogo, pasos, FAQ…) | `src/components/sections/` |
| Piezas de la app dibujadas en HTML (celular, hojas, chat, equipo…) | `src/components/mockups/` |
| Primitivos de UI (Button, Badge, IconBubble, Logo…) | `src/components/ui/` — vitrina en `/kit` |
| Íconos (Ionicons, el mismo set de la app) | `src/lib/icons.ts` |
| `llms.txt` (se genera en build) | `src/pages/llms.txt.ts` |

### Marca

- Paleta del logo: azul `#0066FF` (`brand-500`), azul oscuro `#0B2D6B` (`brand-800`), lima `#B6FF00` (`lime-500`).
  Las reglas de contraste están en la cabecera de `global.css` (la lima nunca va como texto sobre blanco).
- Los archivos del logo se nombran por el **fondo** en que van: `logo-appuntao-blanco.svg` es para fondos
  blancos (texto azul oscuro) y `logo-appuntao.svg` para fondos oscuros (texto blanco). Úsalos con
  `<Logo tone="light|dark|mark" />`.
- `appuntao-isotipo.svg`, `appuntao-icono.png` y `public/favicon.*` se derivan del logo; si el logo cambia,
  hay que regenerarlos.

## Pendientes que necesitan datos

Busca `TODO(datos)` en el código:

- Confirmar que la APK de `storeLinks.android` (`src/data/site.ts`) es el build de appuntao
  (`com.yair77.appuntao`) y no el de fiao. Al publicar en las tiendas, poner las URL reales ahí.
- Verificar `appuntao.com` en Google Search Console y reemplazar el token de `Layout.astro`
  (el actual es del dominio anterior).
- Código de invitación para clientes: la app ya lo acepta, pero el tendero aún no puede generarlo.
  Cuando exista, sumarlo como segunda vía de vinculación en `src/data/personas.ts`.
- Precio, para la pregunta "¿Cuánto cuesta appuntao?".
- Número de WhatsApp de appuntao (`whatsappContact` en `src/data/site.ts`; hoy muestra "pronto").
- Redes sociales oficiales (irían en el footer).
