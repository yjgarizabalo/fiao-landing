/**
 * Contenido compartido por todo el sitio: audiencias, descarga, contacto, modales y footer.
 * El copy propio de cada audiencia vive en negocios.ts y personas.ts.
 *
 * Nota deliberada: no hay cifras de usuarios, precios ni testimonios con nombre. appuntao
 * todavía no tiene esos datos verificados públicamente, e inventarlos sería deshonesto:
 * la persuasión del sitio recae en el producto real.
 */
import type { AudienceKey } from "./types";

/**
 * Las dos audiencias del sitio, como las pestañas de la franja superior de Nequi
 * ("Para personas" / "Para negocios"). Son páginas separadas, no un interruptor: cada
 * una tiene su URL, su título y su JSON-LD.
 *
 * Negocios va en la raíz porque es el producto núcleo: el modo cliente solo sirve cuando
 * la tienda ya usa appuntao, así que la página de personas depende de la de negocios.
 */
export const audiences: { key: AudienceKey; label: string; shortLabel: string; href: string }[] = [
  { key: "negocios", label: "Para negocios", shortLabel: "Negocios", href: "/" },
  { key: "personas", label: "Para personas", shortLabel: "Personas", href: "/personas" },
];

/**
 * Enlaces de descarga.
 * - Android: por ahora es la APK directa (build de EAS), no la ficha de Google Play. El
 *   badge la descarga al instante.
 * - iOS: sigue en null porque la app aún no está publicada en App Store; el badge abre el
 *   modal "Muy pronto en la App Store" en vez de navegar.
 * Cuando existan las fichas reales, basta con reemplazar estas URL: activan los badges en
 * todo el sitio y el JSON-LD (que solo publica `installUrl` cuando la URL es real).
 *
 * TODO(datos): confirmar que esta APK es el build de appuntao (com.yair77.appuntao) y no
 * el de fiao: el paquete cambió y son dos apps distintas para Android.
 */
export const storeLinks = {
  ios: null as string | null,
  android: "https://expo.dev/artifacts/eas/mhWdibWIv7ABH0bTKGdr26k0RZUBTzvzt2VYtBXAfU4.apk" as string | null,
};

/** Nombre de cada tienda, como lo escriben Apple y Google. */
export const storeNames = { ios: "App Store", android: "Google Play" } as const;

export const availabilityNote = "Disponible para Android y iPhone";

/** El mismo buzón que muestran la app (Perfil) y los Términos y Condiciones. */
export const supportEmail = "soporte@appuntao.com";

/**
 * Botón flotante de WhatsApp.
 * Aún no hay línea de atención abierta, así que el botón no abre un chat: al tocarlo
 * muestra un aviso de "pronto estaremos disponibles".
 * TODO(datos): cuando exista el número real (indicativo 57, solo dígitos), volver a
 * enlazar a wa.me con un mensaje predefinido.
 */
export const whatsappContact = {
  label: "WhatsApp de appuntao",
  comingSoon: "¡Pronto estaremos por WhatsApp! 👋",
};

/**
 * Modal "Descarga la app" (se abre desde el botón flotante y los botones "Descargar").
 * El QR es real y apunta a /descargar: esa página detecta el sistema del que escanea, así
 * que un mismo QR sirve para ambos (Android baja la APK, iPhone ve "aún no disponible").
 * Con `qrImage` (ruta en /public) el modal muestra esa imagen en vez del QR generado.
 */
export const downloadModalContent = {
  fabLabel: "Descarga la app",
  title: "Lleva appuntao en tu celular",
  description: "Escanea el código con la cámara de tu celular y descarga la app.",
  mobileDescription: "Descárgala directo en tu celular:",
  qrImage: null as string | null,
  qrAlt: "Código QR para descargar la app de appuntao",
  qrCaption: "Escanéalo con tu celular",
  storesDivider: "o elige tu sistema",
  availabilityNote,
};

/**
 * Modal "Muy pronto en App Store": se abre al tocar el badge de iOS mientras
 * storeLinks.ios siga en null. Mensaje tranquilizador, sin prometer una fecha.
 */
export const iosSoonModalContent = {
  title: "Muy pronto en la App Store",
  description:
    "Estamos afinando appuntao para iPhone. En muy poco tiempo la vas a poder descargar. ¡Gracias por tu paciencia!",
  note: "Ya casi está lista",
  closeLabel: "Entendido",
};

/** Páginas legales. La app enlaza a /terminos desde el registro y el perfil. */
export const legalLinks = [{ label: "Términos y condiciones", href: "/terminos" }];

export const footerContent = {
  tagline: "Lo que fías, queda apuntao.",
  description: "La app para llevar el fiado desde el celular: el negocio anota y cobra, el cliente consulta su cuenta.",
  downloadHeading: "Descarga la app",
  helpHeading: "Ayuda",
  legalHeading: "Legal",
  copyright: "Hecho en Colombia.",
  /** Qué es y qué no es appuntao: va en la franja legal del footer y en llms.txt. */
  disclaimer:
    "appuntao es una herramienta para llevar las cuentas del fiado. No presta dinero, no otorga créditos ni recibe pagos: los acuerdos y los pagos son entre el negocio y sus clientes.",
};
