/**
 * Una sola fuente de verdad para lo que repiten los meta tags, el JSON-LD, llms.txt y
 * robots.txt. Si cambia el dominio, actualizarlo aquí, en astro.config.mjs (`site`) y en
 * public/robots.txt.
 *
 * El dominio es el que ya publica la app: los Términos y Condiciones de appuntao-mobil
 * (src/domain/legal.ts) enlazan a https://appuntao.com/terminos.
 */
export const site = {
  name: "appuntao",
  url: "https://appuntao.com",
  /** Título de la home (Para negocios): marca + qué es + plataformas (≤ 60 caracteres). */
  homeTitle: "appuntao: la app del fiado para tu negocio, sin cuaderno",
  description:
    "Lleva el fiado de tu negocio en el celular, sin cuaderno: anota lo que fías, registra los abonos, cobra por WhatsApp y trabaja con tu equipo. Para Android y iPhone.",
  tagline: "Lo que fías, queda apuntao",
  locale: "es_CO",
  language: "es-CO",
  /** Color de la barra del navegador en móvil: el de la franja de audiencias (brand-800). */
  themeColor: "#0B2D6B",
  /**
   * Imagen para compartir (Open Graph / Twitter). El archivo vive en
   * src/assets/ogg-appuntao.png y se optimiza en build con getImage (ver Layout.astro),
   * así que aquí solo declaramos el tipo, las dimensiones y el texto alternativo.
   * Es cuadrada (1:1): WhatsApp la muestra completa; Facebook/LinkedIn la recortan a
   * su banner apaisado dejando el isotipo centrado.
   */
  ogImage: { width: 1200, height: 1200, type: "image/png", alt: "Logo de appuntao, la app del fiado" },
  country: "CO",
};

export const absoluteUrl = (path: string) => new URL(path, site.url).toString();
