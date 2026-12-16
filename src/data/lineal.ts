// Moulton-Ebene: Geraden positiver Steigung s knicken an der y-Achse und laufen rechts mit 2s weiter.
// (Definition 4.24 der Bachelorarbeit)

/** Höhe einer Geraden der Klasse s durch den Ursprung an der Stelle x */
export const verlauf = (s: number, x: number) => (s > 0 && x > 0 ? 2 * s * x : s * x);

/** Klasse der Geraden durch (erste, 0) und (0, c) */
export const klasse = (erste: number, c: number) => -c / erste;

/** Lineal-Addition in der Moulton-Ebene mit der Hilfsgeraden y = c */
export function geknickteSumme(erste: number, zweite: number, c: number): number {
  if (erste === 0) return zweite;
  const s = klasse(erste, c);
  const h = verlauf(s, zweite) - c; // gesucht ist x mit verlauf(s, x) = h
  return s > 0 && h > 0 ? h / (2 * s) : h / s;
}
