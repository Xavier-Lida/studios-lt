import type { NextRequest } from "next/server";
import { bookingConfigured, freeBusy } from "@/lib/google-calendar";
import {
  DURATION_MIN,
  MAX_DAYS_AHEAD,
  computeSlots,
} from "@/lib/availability";

// node:crypto est utilisé plus bas dans la chaîne (signature JWT du compte de
// service) : ce handler ne peut pas tourner sur l'edge.
export const runtime = "nodejs";

/**
 * GET /api/slots?from=<ISO>&to=<ISO>
 *
 * Renvoie les débuts de créneaux libres (ISO, UTC) dans la fenêtre demandée.
 * La fenêtre est bornée à l'horizon de réservation pour qu'un appelant ne
 * puisse pas déclencher un balayage arbitrairement long.
 */
export async function GET(request: NextRequest) {
  // 503 plutôt que 502 : ce n'est pas Google qui répond mal, c'est le site qui
  // n'est pas branché. La distinction se paie une ligne et fait gagner une
  // demi-heure le jour de la mise en place.
  if (!bookingConfigured()) {
    console.error("[api/slots] identifiants Google absents");
    return Response.json(
      { error: "La prise de rendez-vous n'est pas configurée." },
      { status: 503 },
    );
  }

  const params = request.nextUrl.searchParams;
  const from = new Date(params.get("from") ?? "");
  const to = new Date(params.get("to") ?? "");

  if (Number.isNaN(from.getTime()) || Number.isNaN(to.getTime())) {
    return Response.json(
      { error: "Paramètres `from` et `to` requis, au format ISO." },
      { status: 400 },
    );
  }
  if (to <= from) {
    return Response.json({ error: "`to` doit suivre `from`." }, { status: 400 });
  }

  const now = new Date();
  const horizon = new Date(now.getTime() + MAX_DAYS_AHEAD * 86_400_000);
  const windowStart = new Date(Math.max(from.getTime(), now.getTime()));
  const windowEnd = new Date(Math.min(to.getTime(), horizon.getTime()));

  if (windowEnd <= windowStart) {
    return Response.json(
      { slots: [], durationMin: DURATION_MIN },
      { headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    // On interroge un peu plus large que la fenêtre : un rendez-vous qui
    // commence avant `from` peut déborder dedans.
    const busy = await freeBusy(
      new Date(windowStart.getTime() - 86_400_000),
      new Date(windowEnd.getTime() + 86_400_000),
    );
    const slots = computeSlots(windowStart, windowEnd, busy, now);
    return Response.json(
      { slots, durationMin: DURATION_MIN },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("[api/slots]", error);
    return Response.json(
      { error: "Impossible de récupérer les disponibilités." },
      { status: 502 },
    );
  }
}
