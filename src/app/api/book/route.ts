import type { NextRequest } from "next/server";
import {
  bookingConfigured,
  createBooking,
  freeBusy,
} from "@/lib/google-calendar";
import { DURATION_MIN, computeSlots } from "@/lib/availability";

export const runtime = "nodejs";

// Garde-fou simple contre le martèlement : quelques réservations par IP et par
// heure suffisent largement pour un usage honnête. En mémoire du processus,
// donc remis à zéro à chaque déploiement, c'est un frein, pas une sécurité.
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 3600_000;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > RATE_LIMIT;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    request.headers.get("x-real-ip") ||
    "inconnu";
  if (rateLimited(ip)) {
    return Response.json(
      { error: "Trop de demandes. Réessayez dans un moment." },
      { status: 429 },
    );
  }

  if (!bookingConfigured()) {
    console.error("[api/book] identifiants Google absents");
    return Response.json(
      { error: "La prise de rendez-vous n'est pas configurée." },
      { status: 503 },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Corps de requête invalide." }, { status: 400 });
  }

  const body = payload as Record<string, unknown>;
  const start = new Date(String(body.start ?? ""));
  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const notes = String(body.notes ?? "").trim();

  if (Number.isNaN(start.getTime())) {
    return Response.json({ error: "Créneau invalide." }, { status: 400 });
  }
  if (name.length < 2 || name.length > 120) {
    return Response.json({ error: "Nom invalide." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email) || email.length > 200) {
    return Response.json({ error: "Courriel invalide." }, { status: 400 });
  }
  if (notes.length > 2000) {
    return Response.json({ error: "Message trop long." }, { status: 400 });
  }

  const end = new Date(start.getTime() + DURATION_MIN * 60_000);

  try {
    // Le créneau est revalidé ici, jamais sur la foi du client : entre
    // l'affichage de la grille et la validation du formulaire, l'agenda a pu
    // bouger, et rien n'empêche d'appeler cette route directement.
    const busy = await freeBusy(
      new Date(start.getTime() - 86_400_000),
      new Date(end.getTime() + 86_400_000),
    );
    const stillFree = computeSlots(start, start, busy).includes(
      start.toISOString(),
    );
    if (!stillFree) {
      return Response.json(
        { error: "Ce créneau vient d'être pris. Choisissez-en un autre." },
        { status: 409 },
      );
    }

    const booking = await createBooking({ start, end, name, email, notes });
    return Response.json({
      ok: true,
      start: start.toISOString(),
      end: end.toISOString(),
      meetLink: booking.meetLink,
    });
  } catch (error) {
    console.error("[api/book]", error);
    return Response.json(
      { error: "La réservation n'a pas pu être enregistrée." },
      { status: 502 },
    );
  }
}
