/**
 * /llms.txt — resumen de appuntao en Markdown para asistentes de IA (formato llmstxt.org).
 * Se genera en build desde los mismos datos del sitio, así que dice exactamente lo que
 * dicen las páginas: sin cifras, precios ni funciones que appuntao no tenga.
 */
import type { APIRoute } from "astro";
import { site, absoluteUrl } from "@/lib/seo";
import { availabilityNote, footerContent, storeLinks, supportEmail } from "@/data/site";
import * as negocios from "@/data/negocios";
import * as personas from "@/data/personas";

const list = (items: { title: string; description: string }[]) =>
  items.map((item) => `- **${item.title}**: ${item.description}`).join("\n");
const numbered = (items: { title: string; description: string }[]) =>
  items.map((item, index) => `${index + 1}. **${item.title}**: ${item.description}`).join("\n");
const faq = (items: { question: string; answer: string }[]) =>
  items.map((item) => `### ${item.question}\n\n${item.answer}`).join("\n\n");

export const GET: APIRoute = () => {
  const stores = [
    storeLinks.ios ? `- App Store (iPhone): ${storeLinks.ios}` : null,
    storeLinks.android ? `- Android: ${storeLinks.android}` : null,
  ].filter(Boolean);

  const body = `# ${site.name}

> ${site.tagline}. appuntao es una app para Android y iPhone que reemplaza el cuaderno del fiado. El negocio anota a quién le fía y cuánto, registra los abonos y ve al instante quién le debe; el cliente, si quiere, consulta desde su celular lo que debe en cada tienda.

${availabilityNote}. La interfaz está en español de Colombia y todos los montos se manejan en pesos colombianos (COP). Una sola cuenta tiene dos modos: tendero y cliente.

## Para negocios (${absoluteUrl("/")})

${negocios.hero.subheadline}

${list(negocios.catalog)}

### Cómo funciona

${numbered(negocios.steps)}

## Para personas (${absoluteUrl("/personas")})

${personas.hero.subheadline}

${list(Object.values(personas.productRows).map((row) => ({ title: row.title, description: row.description })))}

### Cómo empezar

${numbered(personas.steps)}

## Qué NO es appuntao

- ${footerContent.disclaimer}
- Los clientes no necesitan instalar nada para que el negocio lleve su cuenta. Si instalan la app, solo consultan: quien registra fiados y abonos es siempre el negocio.
- Los recordatorios de cobro se envían desde el WhatsApp del propio tendero; appuntao no envía mensajes automáticos.
- Necesita conexión a internet.

## Preguntas frecuentes de negocios

${faq(negocios.faq)}

## Preguntas frecuentes de personas

${faq(personas.faq)}

## Enlaces

- Sitio oficial: ${site.url}
- Para negocios: ${absoluteUrl("/")}
- Para personas: ${absoluteUrl("/personas")}
- Términos y condiciones: ${absoluteUrl("/terminos")}
${stores.join("\n")}
- Soporte: ${supportEmail}
`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
