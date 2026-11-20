/**
 * JSON-LD en un solo @graph por página: Organization y WebSite en todas; WebPage,
 * MobileApplication, FAQPage y HowTo en las páginas de audiencia, enlazados por @id.
 * Todo sale de los mismos datos que se ven en la página (src/data/*), así que nunca se
 * desincronizan.
 *
 * Deliberadamente NO incluye: aggregateRating, reviews, offers/precio, número de
 * descargas ni premios. appuntao no tiene esos datos públicos todavía y el JSON-LD no
 * debe afirmar nada que la página no muestre.
 */
import { site, absoluteUrl } from "./seo";
import { storeLinks, supportEmail } from "@/data/site";
import { catalog } from "@/data/negocios";
import type { FaqItem, Step } from "@/data/types";

const ids = {
  organization: absoluteUrl("/#organization"),
  website: absoluteUrl("/#website"),
  app: absoluteUrl("/#app"),
};

/** Lo que una página agrega al grafo además de Organization y WebSite. */
export interface PageSchema {
  /** Ruta de la página ("/", "/personas"). */
  path: string;
  name: string;
  description: string;
  /** Publicar el nodo MobileApplication y declararlo como tema de la página. */
  app?: boolean;
  /** Público de la página, en palabras (BusinessAudience o PeopleAudience). */
  audience?: { type: "BusinessAudience" | "PeopleAudience"; name: string };
  faq?: FaqItem[];
  howTo?: { name: string; description: string; steps: Step[]; tool: string };
}

interface GraphOptions {
  logoUrl: string;
  /** URL absoluta de la imagen de compartir (Open Graph), optimizada en build. */
  ogImageUrl: string;
  page?: PageSchema;
}

export const buildStructuredData = ({ logoUrl, ogImageUrl, page }: GraphOptions) => {
  const organization = {
    "@type": "Organization",
    "@id": ids.organization,
    name: site.name,
    url: site.url,
    slogan: site.tagline,
    logo: { "@type": "ImageObject", url: logoUrl, width: 512, height: 512 },
    areaServed: { "@type": "Country", name: "Colombia" },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: supportEmail,
      availableLanguage: ["es"],
    },
  };

  const website = {
    "@type": "WebSite",
    "@id": ids.website,
    url: site.url,
    name: site.name,
    description: site.description,
    inLanguage: site.language,
    publisher: { "@id": ids.organization },
  };

  if (!page) {
    return { "@context": "https://schema.org", "@graph": [organization, website] };
  }

  const pageUrl = absoluteUrl(page.path);
  const pageId = `${pageUrl}#webpage`;
  const graph: Record<string, unknown>[] = [organization, website];

  const webpage = {
    "@type": "WebPage",
    "@id": pageId,
    url: pageUrl,
    name: page.name,
    description: page.description,
    inLanguage: site.language,
    isPartOf: { "@id": ids.website },
    ...(page.app ? { about: { "@id": ids.app } } : {}),
    ...(page.audience ? { audience: { "@type": page.audience.type, audienceType: page.audience.name } } : {}),
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: ogImageUrl,
      width: site.ogImage.width,
      height: site.ogImage.height,
    },
  };
  graph.push(webpage);

  if (page.app) {
    const installUrls = [storeLinks.ios, storeLinks.android].filter((url): url is string => Boolean(url));
    graph.push({
      "@type": "MobileApplication",
      "@id": ids.app,
      name: site.name,
      alternateName: "appuntao: control de fiado",
      description: site.description,
      url: site.url,
      image: ogImageUrl,
      operatingSystem: "Android, iOS",
      applicationCategory: "FinanceApplication",
      applicationSubCategory: "Control de fiado y cuentas por cobrar",
      inLanguage: site.language,
      countriesSupported: site.country,
      audience: [
        { "@type": "BusinessAudience", audienceType: "Tenderos y pequeños negocios que venden fiado" },
        { "@type": "PeopleAudience", audienceType: "Clientes que compran fiado en tiendas de barrio" },
      ],
      featureList: [...catalog.map((item) => item.title), "Modo cliente: lo que debes en cada tienda"],
      publisher: { "@id": ids.organization },
      ...(installUrls.length > 0 ? { installUrl: installUrls } : {}),
    });
  }

  if (page.faq?.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${pageUrl}#preguntas-frecuentes`,
      isPartOf: { "@id": pageId },
      inLanguage: site.language,
      mainEntity: page.faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    });
  }

  if (page.howTo) {
    const howToId = `${pageUrl}#como-funciona`;
    graph.push({
      "@type": "HowTo",
      "@id": howToId,
      name: page.howTo.name,
      description: page.howTo.description,
      inLanguage: site.language,
      tool: { "@type": "HowToTool", name: page.howTo.tool },
      step: page.howTo.steps.map((step, index) => ({
        "@type": "HowToStep",
        position: index + 1,
        name: step.title,
        text: step.description,
        url: howToId,
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
};
