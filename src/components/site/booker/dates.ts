/** Fenêtre couvrant tout le mois demandé, marges incluses. */
export function monthBounds(year: number, month: number) {
  const from = new Date(year, month - 1, 1, 0, 0, 0, 0);
  const to = new Date(year, month, 0, 23, 59, 59, 999);
  return { from, to };
}

/**
 * Clé de jour civil (`AAAA-MM-JJ`) telle que la voit le visiteur. Passe par
 * Intl : un créneau à 21 h à Montréal tombe le lendemain à Paris, et c'est le
 * jour du visiteur qui doit servir de regroupement.
 */
export function dayKey(date: Date, timeZone: string): string {
  const parts: Record<string, string> = {};
  for (const p of new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date)) {
    parts[p.type] = p.value;
  }
  return `${parts.year}-${parts.month}-${parts.day}`;
}

/** Grille du mois alignée sur le lundi, complétée par les jours voisins. */
export function monthMatrix(year: number, month: number): Date[] {
  const first = new Date(year, month - 1, 1);
  // getDay() : 0 = dimanche. On veut le lundi en tête.
  const lead = (first.getDay() + 6) % 7;
  const start = new Date(year, month - 1, 1 - lead);
  const cells: Date[] = [];
  for (let i = 0; i < 42; i++) {
    cells.push(new Date(start.getFullYear(), start.getMonth(), start.getDate() + i));
    // Six semaines suffisent toujours ; on s'arrête dès qu'une semaine entière
    // déborde sur le mois suivant.
    if (i % 7 === 6) {
      const next = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i + 1);
      if (next.getMonth() !== month - 1 && next > new Date(year, month, 0)) break;
    }
  }
  return cells;
}

/** Clé `AAAA-MM-JJ` d'une date locale, sans conversion de fuseau. */
export function localKey(date: Date): string {
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${m}-${d}`;
}
