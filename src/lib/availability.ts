// Règles de disponibilité pour la prise de rendez-vous.
//
// Tout est exprimé dans le fuseau du studio (BOOKING_TZ) : c'est là que sont
// définis les horaires ouvrables. Les créneaux renvoyés au client sont des
// instants absolus (ISO), c'est au navigateur de les afficher dans le fuseau du
// visiteur.

/** Durée de l'appel, en minutes. Change ici et partout ailleurs suit. */
export const DURATION_MIN = 30;

/** Battement gardé libre de chaque côté d'un appel. */
export const BUFFER_MIN = 15;

/** Délai minimum entre maintenant et le début d'un créneau réservable. */
export const MIN_NOTICE_HOURS = 4;

/** Horizon de réservation. */
export const MAX_DAYS_AHEAD = 60;

/** Pas de la grille de créneaux proposés. */
export const SLOT_STEP_MIN = 30;

export const BOOKING_TZ = process.env.BOOKING_TZ || "America/Toronto";

/**
 * Plages ouvrables par jour de semaine (0 = dimanche), en minutes depuis
 * minuit, heure du studio.
 */
const WORKING_HOURS: Record<number, Array<[number, number]>> = {
  1: [[9 * 60, 17 * 60]],
  2: [[9 * 60, 17 * 60]],
  3: [[9 * 60, 17 * 60]],
  4: [[9 * 60, 17 * 60]],
  5: [[9 * 60, 16 * 60]],
};

/**
 * Décalage du fuseau (en ms) à un instant donné. Passe par Intl plutôt que par
 * une table : c'est la seule façon de suivre les changements d'heure sans
 * dépendance.
 */
function tzOffsetMs(date: Date, timeZone: string): number {
  const dtf = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour12: false,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  const parts: Record<string, string> = {};
  for (const p of dtf.formatToParts(date)) parts[p.type] = p.value;
  const asUTC = Date.UTC(
    Number(parts.year),
    Number(parts.month) - 1,
    Number(parts.day),
    Number(parts.hour) % 24,
    Number(parts.minute),
    Number(parts.second),
  );
  return asUTC - date.getTime();
}

/**
 * Instant correspondant à une date/heure murale dans un fuseau donné.
 * Deux passes : la première estime le décalage, la seconde le corrige quand on
 * tombe près d'un changement d'heure.
 */
export function zonedTimeToInstant(
  year: number,
  month: number,
  day: number,
  minutes: number,
  timeZone: string = BOOKING_TZ,
): Date {
  const naive = Date.UTC(year, month - 1, day, 0, minutes);
  let ts = naive - tzOffsetMs(new Date(naive), timeZone);
  ts = naive - tzOffsetMs(new Date(ts), timeZone);
  return new Date(ts);
}

/** Composantes calendaires d'un instant, lues dans un fuseau donné. */
export function partsInZone(date: Date, timeZone: string = BOOKING_TZ) {
  const dtf = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour12: false,
    weekday: "short",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  const parts: Record<string, string> = {};
  for (const p of dtf.formatToParts(date)) parts[p.type] = p.value;
  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return {
    year: Number(parts.year),
    month: Number(parts.month),
    day: Number(parts.day),
    weekday: weekdays.indexOf(parts.weekday),
  };
}

export type Interval = { start: number; end: number };

/**
 * Créneaux libres entre `from` et `to`, en retirant les périodes occupées.
 *
 * `busy` doit couvrir au moins la fenêtre demandée ; les intervalles n'ont pas
 * besoin d'être triés ni fusionnés.
 */
export function computeSlots(
  from: Date,
  to: Date,
  busy: Interval[],
  now: Date = new Date(),
): string[] {
  const earliest = now.getTime() + MIN_NOTICE_HOURS * 3600_000;
  const horizon = now.getTime() + MAX_DAYS_AHEAD * 86_400_000;
  const slots: string[] = [];

  // On balaie jour par jour dans le fuseau du studio, en débordant d'un jour de
  // chaque côté : un créneau du studio peut tomber un autre jour civil pour un
  // visiteur à l'autre bout du monde, et la fenêtre demandée est la sienne.
  const cursor = new Date(from.getTime() - 86_400_000);
  const last = to.getTime() + 86_400_000;

  while (cursor.getTime() <= last) {
    const { year, month, day, weekday } = partsInZone(cursor);
    for (const [openMin, closeMin] of WORKING_HOURS[weekday] ?? []) {
      for (let m = openMin; m + DURATION_MIN <= closeMin; m += SLOT_STEP_MIN) {
        const start = zonedTimeToInstant(year, month, day, m);
        const startMs = start.getTime();
        const endMs = startMs + DURATION_MIN * 60_000;
        if (startMs < from.getTime() || startMs > to.getTime()) continue;
        if (startMs < earliest || startMs > horizon) continue;
        // Le battement encadre l'appel des deux côtés. Ne le poser qu'après
        // suffisait à empêcher qu'un engagement démarre dans la foulée, mais
        // laissait passer l'inverse : un appel pouvait commencer à la minute
        // où un autre se terminait. La règle dépendait donc de l'ordre des
        // réservations, ce qui n'a aucun sens pour qui doit enchaîner.
        const blockedStart = startMs - BUFFER_MIN * 60_000;
        const blockedEnd = endMs + BUFFER_MIN * 60_000;
        const overlaps = busy.some(
          (b) => b.start < blockedEnd && b.end > blockedStart,
        );
        if (overlaps) continue;
        slots.push(start.toISOString());
      }
    }
    cursor.setTime(cursor.getTime() + 86_400_000);
  }

  return Array.from(new Set(slots)).sort();
}
