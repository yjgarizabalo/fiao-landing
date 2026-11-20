/**
 * Tipos del contenido editorial. Las dos audiencias (negocios y personas) comparten la
 * misma forma de datos: así cada sección es un componente genérico que recibe su copy por
 * props, y una página nueva es solo un archivo de datos más.
 */
import type { IconName } from "@/lib/icons";

export type AudienceKey = "negocios" | "personas";

export interface NavItem {
  label: string;
  href: string;
}

export interface Cta {
  label: string;
  href: string;
}

export interface HeroContent {
  /** Píldora sobre el titular. */
  eyebrow: string;
  /** Titular sin la palabra resaltada. */
  headline: string;
  /** Palabra o frase final del titular, en lima. */
  highlight: string;
  subheadline: string;
  secondaryCta: Cta;
}

export interface TrustItem {
  icon: IconName;
  title: string;
  description: string;
}

export interface SectionIntro {
  eyebrow: string;
  title: string;
  description?: string;
}

/** Fila de producto (el patrón "productos y servicios" de Nequi: texto + pieza de la app). */
export interface ProductRowContent {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
  cta?: Cta;
}

export interface CatalogCategory {
  key: string;
  label: string;
}

export interface CatalogItem {
  icon: IconName;
  title: string;
  description: string;
  /** Clave de CatalogCategory. */
  category: string;
}

export interface Step {
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CrossSellContent {
  eyebrow: string;
  title: string;
  description: string;
  cta: Cta;
}

export interface DownloadCtaContent {
  eyebrow: string;
  headline: string;
  subheadline: string;
}
