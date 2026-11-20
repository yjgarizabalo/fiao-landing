/**
 * Formato de dinero y avatares — mismas reglas que appuntao-mobil (src/core/utils/format.ts),
 * para que una cifra o unas iniciales de la web se vean exactamente como en la app.
 * Todo corre en build (Astro estático): no llega JavaScript al navegador por esto.
 */

const moneyFormatter = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0,
  minimumFractionDigits: 0,
});

/** 15000 → "$ 15.000" (COP, sin decimales, igual que la app). */
export const formatMoney = (value: number): string => moneyFormatter.format(value);

/**
 * Paleta de avatares: el color sale de un hash estable del nombre, con el mismo orden
 * que la app (palette.avatar), así un nombre cae en el mismo tono en los dos lados. En la
 * web cada tono va oscurecido lo justo para que las iniciales blancas pasen AA (≥ 4.5:1);
 * en la app son
 *   #0066FF #5B7CFA #7C5CF5 #C4479B #E0714A #A66C05 #0FA3A3 #064AB5
 * y los que ya pasaban (#0066FF 4.8:1, #064AB5 7.9:1) quedan iguales.
 */
const AVATAR_COLORS = ["#0066FF", "#516EDF", "#7B5BF3", "#C24699", "#B85D3D", "#A36A05", "#0C8484", "#064AB5"] as const;

export const avatarColor = (name: string): string => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash * 31 + name.charCodeAt(i)) % 2147483647;
  }
  return AVATAR_COLORS[hash % AVATAR_COLORS.length] ?? AVATAR_COLORS[0];
};

/** "María José Pérez" → "MJ"; "Carlos" → "CA". */
export const initials = (name: string): string => {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const [first = "", second = ""] = words;
  const letters = second ? `${first[0] ?? ""}${second[0] ?? ""}` : first.slice(0, 2);
  return letters.toUpperCase();
};
