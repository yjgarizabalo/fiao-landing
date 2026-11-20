/**
 * Copy de la página "Para personas" (/personas): el modo cliente de appuntao-mobil
 * (src/features/client). Una persona ve lo que debe en las tiendas que llevan su fiado
 * en appuntao. Todo lo que se promete aquí existe en la app:
 *  - total consolidado de todas las tiendas (ClientWalletScreen);
 *  - cuenta por tienda, de solo lectura (ClientStoreScreen);
 *  - extracto de todas las tiendas, cada fila dice de dónde viene (ClientMovementsScreen);
 *  - aviso de pago por WhatsApp con el texto de buildPaymentNotice;
 *  - una cuenta, dos modos: cliente y tendero (ModeSwitcher).
 *
 * Vinculación: hoy la vía que funciona de punta a punta es registrarse con la misma
 * cédula o celular con que la tienda anotó a la persona (el backend las cruza solo).
 * TODO(datos): la app ya acepta códigos de invitación de tipo DEBTOR, pero el tendero
 * todavía no tiene cómo generarlos. Cuando exista ese botón, sumar el código como segunda
 * vía en `steps` y en la FAQ "¿Por qué no veo ninguna tienda?".
 */
import type {
  DownloadCtaContent,
  FaqItem,
  HeroContent,
  NavItem,
  ProductRowContent,
  SectionIntro,
  Step,
  TrustItem,
} from "./types";

export const nav: NavItem[] = [
  { label: "Tu cuenta", href: "/personas#tu-cuenta" },
  { label: "Cómo empezar", href: "/personas#como-funciona" },
  { label: "Dos modos", href: "/personas#dos-modos" },
  { label: "Preguntas", href: "/personas#preguntas-frecuentes" },
];

export const hero: HeroContent = {
  eyebrow: "¿Te fían en la tienda del barrio?",
  headline: "Lo que debes, clarito y",
  highlight: "apuntao",
  subheadline:
    "Si tu tienda lleva el fiado en appuntao, ves desde tu celular cuánto debes, en qué tiendas y cada abono que has hecho. Sin preguntar en el mostrador ni sacar cuentas.",
  secondaryCta: { label: "Cómo empezar", href: "/personas#como-funciona" },
};

export const heroMockupSummary =
  "Inicio de appuntao en modo cliente: debes 42.500 pesos en total, repartidos en 2 tiendas.";

export const trust: TrustItem[] = [
  {
    icon: "lock-closed-outline",
    title: "Solo tú ves tu cuenta",
    description: "Entras con tu correo o tu cédula y tu contraseña. Cada tienda ve solo lo suyo.",
  },
  {
    icon: "checkmark-circle-outline",
    title: "Una sola cuenta para los dos",
    description: "La tienda anota y tú consultas: nadie cambia el saldo por su lado.",
  },
  {
    icon: "storefront-outline",
    title: "Todas tus tiendas juntas",
    description: "Lo que debes en cada tienda y el total, en una sola pantalla.",
  },
  {
    icon: "phone-portrait-outline",
    title: "Android y iPhone",
    description: "En el celular que ya tienes, en pesos y en español.",
  },
];

export const productsIntro: SectionIntro = {
  eyebrow: "Tu cuenta",
  title: "Tu fiado, a la vista",
  description: "Lo mismo que ve la tienda, desde tu lado del mostrador.",
};

export const productRows = {
  total: {
    id: "cuanto-debes",
    eyebrow: "Cuánto debes",
    title: "Todo lo que debes, en un vistazo",
    description:
      "Al abrir la app ves el total que debes sumando todas las tiendas donde te fían, y cuánto le debes a cada una. Sin calculadora ni papelitos.",
    bullets: ["El total de todas tus tiendas", "Lo que debes en cada una", "Cuáles deudas ya se vencieron"],
  },
  tienda: {
    id: "por-tienda",
    eyebrow: "En cada tienda",
    title: "Tu cuenta en cada tienda, sin discusiones",
    description:
      "Entra a una tienda y mira tu saldo y cada movimiento con su fecha: qué te fiaron, cuánto abonaste y cuánto queda. Es la misma cuenta que lleva el tendero.",
    bullets: ["Cada fiado con su fecha y su nota", "Cada abono descontado", "Solo lectura: el saldo lo mueve la tienda"],
  },
  extracto: {
    id: "extracto",
    eyebrow: "Tu extracto",
    title: "¿En qué se te fue el fiado este mes?",
    description:
      "Un extracto con todo lo que te han fiado y todo lo que has abonado, en todas las tiendas a la vez y ordenado por fecha. Cada línea dice de qué tienda viene.",
    bullets: ["Todas tus tiendas en una sola lista", "Fiados y abonos ordenados por fecha", "Filtra solo fiados o solo abonos"],
  },
  pagar: {
    id: "coordinar-pago",
    eyebrow: "Coordinar el pago",
    title: "Avísale a la tienda por WhatsApp",
    description:
      "¿Ya tienes con qué pagar? Desde tu cuenta, appuntao te deja listo un mensaje para la tienda con tu saldo, y tú lo envías desde tu WhatsApp.",
    bullets: ["El mensaje sale con tu saldo exacto", "Lo mandas tú, desde tu WhatsApp", "La tienda registra el abono cuando le pagas"],
  },
} satisfies Record<string, ProductRowContent>;

/** Datos de ejemplo de los mockups del modo cliente. */
export const clientExample = {
  name: "María Pérez",
  stores: [
    { name: "Tienda La Esquina", balance: 18500, note: "Vence en 5 días", overdue: false },
    { name: "Miscelánea Don Pedro", balance: 24000, note: "Venció hace 3 días", overdue: true },
  ],
};

export const stepsIntro: SectionIntro = {
  eyebrow: "Cómo empezar",
  title: "¿Cómo veo lo que debo en appuntao?",
  description:
    "En tres pasos: descargas la app, te registras con los datos que tiene la tienda y cambias a modo cliente. Si tu tienda usa appuntao, ahí está tu cuenta.",
};

export const steps: Step[] = [
  {
    title: "Descarga appuntao",
    description: "Instala la app en tu Android o iPhone. Es la misma app que usan los negocios.",
  },
  {
    title: "Regístrate con tu cédula o tu celular",
    description:
      "Usa los mismos datos con que te anotó la tienda. appuntao los cruza y te vincula con tu cuenta, sin hacer nada más.",
  },
  {
    title: "Cambia a modo cliente",
    description: "Toca el selector de modo y elige Cliente. Ahí ves cuánto debes, en qué tiendas y cada abono.",
  },
];

/** Los dos modos, con las descripciones de la app (features/client/state/AppModeProvider). */
export const modes = {
  eyebrow: "Una cuenta, dos modos",
  title: "¿También tienes negocio? Cambias con un toque",
  description:
    "La misma persona que atiende su tienda es cliente en la de la esquina. Con una sola cuenta pasas de un modo al otro, sin cerrar sesión.",
  items: [
    {
      key: "cliente",
      label: "Cliente",
      icon: "wallet-outline",
      description: "Consulta lo que debes en las tiendas donde te fían.",
    },
    {
      key: "tendero",
      label: "Tendero",
      icon: "storefront-outline",
      description: "Administra tu negocio: fía, cobra y lleva la cuenta de tus clientes.",
      cta: { label: "Ver appuntao para negocios", href: "/" },
    },
  ],
} as const;

/**
 * "Recomiéndale appuntao a tu tienda": abre WhatsApp con un mensaje listo para que la
 * persona lo mande a su tendero. Es un enlace para compartir (wa.me sin número), no una
 * línea de atención.
 */
export const recommend = {
  eyebrow: "¿Tu tienda todavía usa cuaderno?",
  title: "Recomiéndale appuntao a tu tienda",
  description:
    "Si tu tienda lleva el fiado en appuntao, los dos ven la misma cuenta y se acaban las dudas de cuánto se debe. Mándale el enlace por WhatsApp.",
  cta: "Recomendar por WhatsApp",
  message:
    "¡Hola! 👋 ¿Ya conoce appuntao? Es una app para llevar el fiado en el celular, sin cuaderno. Así los dos vemos la misma cuenta: https://appuntao.com",
};

/** Mensaje real que arma la app (whatsapp.ts → buildPaymentNotice). */
export const paymentNoticeExample = {
  client: "María",
  business: "Tienda La Esquina",
  balance: 18500,
};

export const faqIntro: SectionIntro = {
  eyebrow: "Preguntas frecuentes",
  title: "Lo que más nos preguntan los clientes",
  description: "Respuestas cortas y claras. Si te queda una duda, escríbenos.",
};

export const faq: FaqItem[] = [
  {
    question: "¿Qué puedo hacer con appuntao si no tengo negocio?",
    answer:
      "Puedes ver lo que debes en las tiendas que llevan tu fiado en appuntao. En modo cliente ves el total que debes, cuánto le debes a cada tienda, cada fiado y cada abono con su fecha, y puedes escribirle a la tienda por WhatsApp para coordinar el pago. Todo desde tu celular.",
  },
  {
    question: "¿Cómo quedo vinculado con mi tienda?",
    answer:
      "Te registras en appuntao con la misma cédula o el mismo celular con que te anotó la tienda. appuntao cruza esos datos y te vincula solo con tu cuenta en esa tienda, y en todas las demás donde te hayan anotado igual. No tienes que pedir permisos ni llenar nada más.",
  },
  {
    question: "¿Por qué no veo ninguna tienda en modo cliente?",
    answer:
      "Pasa cuando la tienda no usa appuntao o cuando te anotó con otra cédula u otro celular. Pregúntale a la tienda con qué datos te registró: si coinciden con los de tu cuenta, el vínculo se crea solo. Si tu tienda todavía usa cuaderno, puedes recomendarle appuntao.",
  },
  {
    question: "¿Puedo registrar un abono yo mismo?",
    answer:
      "No. Tu cuenta es de solo lectura a propósito: quien registra fiados y abonos es siempre la tienda, para que los dos vean una sola cuenta. Cuando quieras pagar, desde appuntao le mandas un mensaje por WhatsApp para coordinar, y la tienda registra el abono cuando le pagas.",
  },
  {
    question: "¿Una tienda puede ver lo que debo en otras?",
    answer:
      "No. Cada tienda solo ve lo que tú le debes a ella. El total de todas tus tiendas y tu extracto completo solo los ves tú, cuando entras a tu cuenta con tu correo o tu cédula y tu contraseña.",
  },
  {
    question: "¿Qué hago si mi saldo no me cuadra?",
    answer:
      "Habla con la tienda. En tu cuenta ves cada fiado y cada abono con su fecha, así que pueden revisar juntos la misma lista, línea por línea. Si hay un error, solo la tienda puede corregirlo, y el cambio te aparece en appuntao apenas lo guarde.",
  },
  {
    question: "¿Necesito otra cuenta si también tengo negocio?",
    answer:
      "No. Con una sola cuenta de appuntao tienes los dos modos: cliente, para ver lo que debes, y tendero, para llevar el fiado de tu propio negocio. Cambias de uno al otro con un toque desde la pantalla de inicio, sin cerrar sesión.",
  },
  {
    question: "¿appuntao funciona en Android y en iPhone?",
    answer:
      "Sí. appuntao está pensada para Android y para iPhone, y funciona igual en los dos. Hoy puedes descargarla para Android, y la versión de iPhone llega muy pronto a la App Store. Necesitas conexión a internet: te sirven los datos del celular o cualquier wifi.",
  },
];

export const downloadCta: DownloadCtaContent = {
  eyebrow: "Descarga appuntao",
  headline: "Tu cuenta con la tienda, clarita en tu celular.",
  subheadline:
    "Descarga appuntao, regístrate con tu cédula o tu celular y mira lo que debes en las tiendas donde te fían. Sin preguntar, sin sacar cuentas.",
};
