/**
 * Copy de la página "Para negocios" (/). Cada función que se nombra aquí existe en
 * appuntao-mobil: si se agrega una, que sea porque la app ya la tiene.
 *
 * Las respuestas de FAQ van de 40 a 75 palabras y empiezan por la respuesta directa
 * ("Sí.", "No."): es el formato que los asistentes (Gemini, ChatGPT…) citan tal cual.
 * No agregar precio ni funciones que no existan (notificaciones push, uso sin internet).
 * TODO(datos): cuando el precio esté definido, agregar "¿Cuánto cuesta appuntao?".
 */
import type {
  CatalogCategory,
  CatalogItem,
  CrossSellContent,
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
  { label: "Funciones", href: "/#funciones" },
  { label: "Cómo funciona", href: "/#como-funciona" },
  { label: "Tu equipo", href: "/#equipo" },
  { label: "Preguntas", href: "/#preguntas-frecuentes" },
];

export const hero: HeroContent = {
  eyebrow: "¿Todavía fías en cuaderno?",
  headline: "Lo que fías, queda",
  highlight: "apuntao",
  subheadline:
    "Anota cada fiado, registra los abonos y mira en un segundo quién te debe y cuánto. Sin cuaderno, sin cuentas a mano y en el celular que ya tienes.",
  secondaryCta: { label: "Ver cómo funciona", href: "/#como-funciona" },
};

/** Alt de la pieza del hero: lo que muestra el celular, para lectores de pantalla. */
export const heroMockupSummary =
  "Pantalla de inicio de appuntao: la Tienda La Esquina tiene 120.000 pesos por cobrar, 2 clientes deben y 5 están al día.";

/**
 * Franja de confianza bajo el hero: solo hechos verificables del producto. No agregar
 * cifras ni sellos que no existan.
 */
export const trust: TrustItem[] = [
  {
    icon: "shield-checkmark-outline",
    title: "Cada negocio, sus cuentas",
    description: "Clientes y saldos separados por negocio. Solo entran tú y quien tú invites.",
  },
  {
    icon: "logo-whatsapp",
    title: "Cobras a tu manera",
    description: "appuntao te deja el recordatorio escrito. Tú lo revisas y lo mandas desde tu WhatsApp.",
  },
  {
    icon: "phone-portrait-outline",
    title: "Android y iPhone",
    description: "Funciona igual en los dos. Úsala en el celular que ya tienes en el negocio.",
  },
  {
    icon: "cash-outline",
    title: "Hecha para Colombia",
    description: "Todo en pesos colombianos y en español, pensada para la tienda de barrio.",
  },
];

export const productsIntro: SectionIntro = {
  eyebrow: "Para tu negocio",
  title: "Hecha para el afán del mostrador",
  description: "Fiar, cobrar y repartir el trabajo con tu equipo, sin dejar de atender.",
};

export const productRows = {
  fiar: {
    id: "fiar",
    eyebrow: "Fiar",
    title: "Fiar te toma cinco segundos",
    description:
      "Tocas el monto, eliges el plazo y listo. El cliente se va con lo suyo y tú sigues atendiendo, sin buscar la página ni el lapicero.",
    bullets: ["Montos rápidos: +$ 2.000, +$ 5.000, +$ 10.000…", "Plazo de 8, 15 o 30 días, o sin plazo", "Una nota para acordarte qué se llevó"],
  },
  cobrar: {
    id: "cobrar",
    eyebrow: "Cobrar",
    title: "Cobra sin pena, ni vueltas",
    description:
      "appuntao te deja listo un recordatorio amable con el saldo exacto. Tú decides si lo mandas y a quién, directo desde tu WhatsApp.",
    bullets: ["Sale desde tu propio WhatsApp", "Con el nombre de tu negocio y el saldo al día", "Abonos completos o por partes, como te paguen"],
    cta: { label: "Recuerda un cobro hoy mismo", href: "/#descargar" },
  },
  equipo: {
    id: "equipo",
    eyebrow: "Tu equipo",
    title: "Tu equipo atiende, tú tienes el control",
    description:
      "Invita a quien te ayuda en el negocio con un código y dale el rol que le corresponde. Cada quien ve y hace solo lo que debe.",
    bullets: [
      "Cajero: fía y cobra en el día a día",
      "Administrador: además corrige clientes, deudas y pagos",
      "Solo lectura: consulta sin poder cambiar nada",
    ],
  },
  negocios: {
    id: "varios-negocios",
    eyebrow: "Varios negocios",
    title: "¿Tienes más de un negocio? Una sola cuenta",
    description:
      "Cada negocio con sus clientes y sus saldos, sin mezclarse. Cambias de uno a otro con un toque y appuntao recuerda en cuál ibas.",
    bullets: ["La tienda, la miscelánea y el puesto de la plaza", "Clientes y saldos separados por negocio", "Un equipo distinto en cada uno"],
  },
} satisfies Record<string, ProductRowContent>;

/** El mensaje real que arma la app (appuntao-mobil/src/core/utils/whatsapp.ts → buildDebtReminder). */
export const reminderExample = {
  business: "Tienda La Esquina",
  client: "María Pérez",
  balance: 18500,
};

/** Equipo de ejemplo, con los roles y descripciones de la app (domain/constants.ts). */
export const teamExample = {
  business: "Tienda La Esquina",
  members: [
    { name: "Carlos Rojas", role: "Dueño", note: "Tú" },
    { name: "Laura Gómez", role: "Administrador" },
    { name: "Andrés Díaz", role: "Cajero" },
  ],
  invite: { role: "Cajero", code: "K7Q-29X", expires: "Vence en 7 días" },
};

export const catalogIntro: SectionIntro = {
  eyebrow: "Funciones",
  title: "¿Qué puedes hacer con appuntao?",
  description: "Lo que necesita un negocio para no perderle la pista al fiado. Ni más, ni menos.",
};

export const catalogCategories: CatalogCategory[] = [
  { key: "fiar", label: "Fiar" },
  { key: "cobrar", label: "Cobrar" },
  { key: "clientes", label: "Clientes" },
  { key: "administrar", label: "Administrar" },
];

export const catalog: CatalogItem[] = [
  {
    category: "fiar",
    icon: "flash-outline",
    title: "Montos rápidos",
    description: "Suma de a $ 2.000, $ 5.000 o $ 10.000 con un toque, o escribe el valor exacto.",
  },
  {
    category: "fiar",
    icon: "calendar-outline",
    title: "Fiado con plazo",
    description: "Ponle fecha de pago: 8, 15 o 30 días. Las deudas vencidas se marcan solas.",
  },
  {
    category: "fiar",
    icon: "pencil-outline",
    title: "Nota de lo que se llevó",
    description: "Anota \"pan, leche y arroz\" junto al monto, para que nadie discuta después.",
  },
  {
    category: "cobrar",
    icon: "cash-outline",
    title: "Abonos como te paguen",
    description: "Abona a una deuda puntual o al saldo total, y appuntao reparte de la más antigua a la más nueva.",
  },
  {
    category: "cobrar",
    icon: "logo-whatsapp",
    title: "Recordatorios por WhatsApp",
    description: "Un mensaje amable, ya escrito, con el saldo exacto. Tú lo revisas y lo envías.",
  },
  {
    category: "cobrar",
    icon: "call-outline",
    title: "Llamada directa",
    description: "Desde la ficha del cliente lo llamas al celular sin buscar el número.",
  },
  {
    category: "clientes",
    icon: "search-outline",
    title: "Buscador que no falla",
    description: "Encuentra a cualquiera por nombre, cédula o celular. \"jose\" encuentra a \"José\".",
  },
  {
    category: "clientes",
    icon: "people-outline",
    title: "Quién debe y quién está al día",
    description: "Filtra tu lista en un toque y mira cuántos clientes tienes en cada grupo.",
  },
  {
    category: "clientes",
    icon: "receipt-outline",
    title: "El extracto de cada cliente",
    description: "Cada fiado y cada abono en orden, con su fecha. Si alguien pregunta, se lo muestras.",
  },
  {
    category: "administrar",
    icon: "trending-up-outline",
    title: "Total por cobrar al instante",
    description: "Al abrir la app ves cuánto te deben y quiénes, sin sumar nada a mano.",
  },
  {
    category: "administrar",
    icon: "storefront-outline",
    title: "Varios negocios",
    description: "Cada negocio con sus clientes y saldos, sin mezclar. Cambias con un toque.",
  },
  {
    category: "administrar",
    icon: "person-add-outline",
    title: "Equipo con roles",
    description: "Invita con un código como administrador, cajero o solo lectura.",
  },
];

export const stepsIntro: SectionIntro = {
  eyebrow: "Cómo funciona",
  title: "¿Cómo funciona appuntao?",
  description:
    "En tres pasos: creas tu negocio, anotas lo que fías y registras los abonos. appuntao hace las cuentas y te muestra quién te debe y cuánto.",
};

export const steps: Step[] = [
  {
    title: "Crea tu negocio",
    description:
      "Creas tu cuenta y registras tu negocio en un par de minutos. ¿Tienes más de uno? Los agregas todos y cambias entre ellos con un toque.",
  },
  {
    title: "Anota lo que fías",
    description:
      "Escoges al cliente, pones el monto y, si quieres, qué se llevó y para cuándo te paga. Listo, sin dejar de atender.",
  },
  {
    title: "Registra los abonos",
    description:
      "Cuando te paguen, anotas el pago completo o una parte. appuntao descuenta solo y te dice quién está al día.",
  },
];

export interface ComparisonRow {
  topic: string;
  cuaderno: string;
  appuntao: string;
}

export const comparison = {
  eyebrow: "Por qué appuntao",
  title: "¿Por qué pasar del cuaderno a appuntao?",
  intro:
    "El cuaderno cumple, pero se moja, se pierde y toca sumarlo a mano cada vez. appuntao lleva la misma cuenta de siempre, sin esos dolores de cabeza.",
  rows: [
    { topic: "Si se moja o se pierde", cuaderno: "Se pierde todo lo anotado.", appuntao: "Tus cuentas quedan guardadas en tu cuenta, no en el papel." },
    { topic: "¿Cuánto me debe un cliente?", cuaderno: "Buscar página por página y sumar.", appuntao: "Lo buscas y ves su saldo exacto." },
    { topic: "¿Cuánto tengo por cobrar?", cuaderno: "Sumar a mano todo el cuaderno.", appuntao: "Aparece de una en la pantalla de inicio." },
    { topic: "Abonos a medias", cuaderno: "Tachones y restas al margen.", appuntao: "Anotas el abono y el saldo se actualiza solo." },
    { topic: "Deudas vencidas", cuaderno: "Te acuerdas si te acuerdas.", appuntao: "Ves cuáles se vencieron y hace cuánto." },
    { topic: "Recordarle al cliente", cuaderno: "Te toca decírselo en persona.", appuntao: "Le mandas un WhatsApp ya escrito." },
    { topic: "Si te ayuda alguien más", cuaderno: "Todos escriben en el mismo cuaderno.", appuntao: "Cada quien entra con su cuenta y su rol." },
    { topic: "Más de un negocio", cuaderno: "Un cuaderno por negocio.", appuntao: "Todos en la misma cuenta, sin mezclar." },
  ] satisfies ComparisonRow[],
};

export const crossSell: CrossSellContent = {
  eyebrow: "appuntao para personas",
  title: "Tus clientes también pueden ver su cuenta",
  description:
    "Si quieren, tus clientes instalan appuntao y ven lo que te deben y cada abono, desde su celular. La cuenta es una sola para los dos: tú la llevas, ellos la consultan.",
  cta: { label: "Conoce appuntao para personas", href: "/personas" },
};

export const faqIntro: SectionIntro = {
  eyebrow: "Preguntas frecuentes",
  title: "Lo que más nos preguntan los negocios",
  description: "Respuestas cortas y claras. Si te queda una duda, escríbenos.",
};

export const faq: FaqItem[] = [
  {
    question: "¿Qué es appuntao y para quién es?",
    answer:
      "appuntao es la app que reemplaza el cuaderno del fiado. Es para tenderos y pequeños negocios en Colombia que venden a crédito. Anotas lo que fías, registras los abonos y sabes al instante quién te debe, cuánto y desde cuándo, en el celular que ya tienes.",
  },
  {
    question: "¿appuntao funciona en Android y en iPhone?",
    answer:
      "Sí. appuntao está pensada para Android y para iPhone, y funciona igual en los dos: las mismas pantallas, las mismas funciones y tus mismas cuentas. Hoy puedes descargarla para Android, y la versión de iPhone llega muy pronto a la App Store.",
  },
  {
    question: "¿Cómo empiezo a usar appuntao?",
    answer:
      "Descarga la app, crea tu cuenta con tu nombre, tu cédula, tu correo y tu celular, y registra tu negocio. Después agregas a la primera persona a la que le fías y anotas lo que te debe. Todo el proceso toma pocos minutos y no necesitas saber nada de contabilidad.",
  },
  {
    question: "¿Mis clientes tienen que instalar appuntao?",
    answer:
      "No, pero pueden hacerlo. appuntao la usas tú y tus clientes no necesitan descargar nada. Si quieren ver su cuenta, instalan la app y se registran con la misma cédula o el mismo celular con que los anotaste: el vínculo se crea solo. Ellos solo consultan; el saldo lo mueves tú.",
  },
  {
    question: "¿Puedo darle acceso a mis empleados?",
    answer:
      "Sí. Desde tu equipo invitas a una persona con un código que vence en 7 días y le asignas un rol: administrador, que registra y corrige clientes, deudas y pagos; cajero, que fía y cobra en el día a día; o solo lectura, que consulta sin cambiar nada. Tú sigues siendo el dueño.",
  },
  {
    question: "¿Puedo registrar abonos parciales?",
    answer:
      "Sí. Cuando un cliente te paga, puedes registrar el pago completo o solo una parte. Puedes abonarle a una deuda puntual o al saldo total, y en ese caso appuntao reparte el pago entre sus deudas pendientes, de la más antigua a la más nueva. El saldo se actualiza solo.",
  },
  {
    question: "¿Puedo ponerle fecha de pago a una deuda?",
    answer:
      "Sí. Al fiar puedes escoger un plazo de 8, 15 o 30 días, o dejarla sin plazo. Cuando la fecha pasa, appuntao marca la deuda como vencida y te muestra hace cuánto venció, para que sepas a quién cobrarle primero sin revisar fechas en el cuaderno.",
  },
  {
    question: "¿Cómo le recuerdo a un cliente que me debe?",
    answer:
      "Desde la ficha del cliente tocas el botón de WhatsApp y appuntao abre el chat con un mensaje amable ya escrito, con el nombre de tu negocio y el saldo exacto. Tú lo revisas y lo envías desde tu propio WhatsApp. Si prefieres, también lo puedes llamar desde ahí mismo.",
  },
  {
    question: "¿Puedo manejar más de un negocio con la misma cuenta?",
    answer:
      "Sí. Con una sola cuenta puedes crear varios negocios, por ejemplo dos tiendas o una tienda y una miscelánea. Cada negocio tiene sus propios clientes, saldos y equipo, sin mezclarse, y cambias de uno a otro con un toque desde la pantalla de inicio.",
  },
  {
    question: "¿Qué pasa si se me pierde o se me daña el celular?",
    answer:
      "Tus cuentas no se pierden con el celular. La información queda guardada en tu cuenta de appuntao, no en el teléfono. Instalas la app en el celular nuevo, entras con tu correo o tu cédula y tu contraseña, y ahí están tus negocios, tus clientes y sus saldos.",
  },
  {
    question: "¿Necesito internet para usar appuntao?",
    answer:
      "Sí. appuntao necesita conexión a internet para guardar cada fiado y cada abono en tu cuenta y mantener los saldos al día. Te sirven los datos del celular o el wifi del negocio: no necesitas una conexión especial, basta con la que ya usas para WhatsApp.",
  },
];

export const downloadCta: DownloadCtaContent = {
  eyebrow: "Descarga appuntao",
  headline: "Deja el cuaderno. Lleva tus vales en el celular.",
  subheadline:
    "Descarga appuntao, crea tu negocio en un par de minutos y anota tu primer fiado hoy mismo. Nunca más te preguntarás quién te debe.",
};
