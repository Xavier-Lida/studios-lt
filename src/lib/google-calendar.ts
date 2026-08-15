import { createSign } from "node:crypto";

// Accès Google Calendar via un compte de service avec délégation domaine.
//
// Pas de flux OAuth ni de refresh token à entretenir : le compte de service
// signe lui-même une assertion JWT et se fait passer pour GOOGLE_CALENDAR_ID
// (possible parce que le domaine est sur Google Workspace). Le jeton obtenu
// vaut une heure et est gardé en mémoire.
//
// L'API REST est appelée directement plutôt que via `googleapis` : deux
// endroits seulement sont utilisés (freebusy + insert), le paquet complet
// pèserait bien plus lourd que ces quelques lignes.

const TOKEN_URL = "https://oauth2.googleapis.com/token";
const CAL_API = "https://www.googleapis.com/calendar/v3";
const SCOPES = [
  "https://www.googleapis.com/auth/calendar.events",
  "https://www.googleapis.com/auth/calendar.readonly",
].join(" ");

export function calendarId(): string {
  const id = process.env.GOOGLE_CALENDAR_ID;
  if (!id) throw new Error("GOOGLE_CALENDAR_ID manquant");
  return id;
}

function base64url(input: Buffer | string): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

let cached: { token: string; expiresAt: number } | null = null;

async function accessToken(): Promise<string> {
  if (cached && cached.expiresAt > Date.now() + 60_000) return cached.token;

  const email = process.env.GOOGLE_SA_EMAIL;
  const rawKey = process.env.GOOGLE_SA_PRIVATE_KEY;
  if (!email || !rawKey) {
    throw new Error("GOOGLE_SA_EMAIL ou GOOGLE_SA_PRIVATE_KEY manquant");
  }
  // Les clés sont stockées sur une ligne dans .env : les \n y sont littéraux.
  const privateKey = rawKey.replace(/\\n/g, "\n");

  const now = Math.floor(Date.now() / 1000);
  const header = base64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claims = base64url(
    JSON.stringify({
      iss: email,
      sub: calendarId(), // délégation domaine : on agit au nom de cet agenda
      scope: SCOPES,
      aud: TOKEN_URL,
      iat: now,
      exp: now + 3600,
    }),
  );
  const signer = createSign("RSA-SHA256");
  signer.update(`${header}.${claims}`);
  const signature = base64url(signer.sign(privateKey));
  const assertion = `${header}.${claims}.${signature}`;

  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
  });
  if (!res.ok) {
    throw new Error(`Authentification Google refusée (${res.status})`);
  }
  const data = (await res.json()) as { access_token: string; expires_in: number };
  cached = {
    token: data.access_token,
    expiresAt: Date.now() + data.expires_in * 1000,
  };
  return cached.token;
}

async function callCalendar<T>(
  path: string,
  init: RequestInit & { method: string },
): Promise<T> {
  const token = await accessToken();
  const res = await fetch(`${CAL_API}${path}`, {
    ...init,
    headers: {
      ...init.headers,
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });
  if (!res.ok) {
    const detail = await res.text();
    throw new Error(`Google Calendar ${res.status} sur ${path} : ${detail}`);
  }
  return (await res.json()) as T;
}

export type Busy = { start: number; end: number };

/** Périodes occupées de l'agenda entre deux instants. */
export async function freeBusy(from: Date, to: Date): Promise<Busy[]> {
  const data = await callCalendar<{
    calendars: Record<string, { busy?: Array<{ start: string; end: string }> }>;
  }>("/freeBusy", {
    method: "POST",
    body: JSON.stringify({
      timeMin: from.toISOString(),
      timeMax: to.toISOString(),
      items: [{ id: calendarId() }],
    }),
  });
  const entries = data.calendars?.[calendarId()]?.busy ?? [];
  return entries.map((b) => ({
    start: new Date(b.start).getTime(),
    end: new Date(b.end).getTime(),
  }));
}

export type BookingInput = {
  start: Date;
  end: Date;
  name: string;
  email: string;
  notes?: string;
};

export type BookingResult = { htmlLink?: string; meetLink?: string };

/** Crée l'événement, avec lien Meet et invitation envoyée par Google. */
export async function createBooking(
  input: BookingInput,
): Promise<BookingResult> {
  const requestId = `studioslt-${input.start.getTime()}-${Math.abs(
    hashString(input.email),
  )}`;
  const event = await callCalendar<{
    htmlLink?: string;
    hangoutLink?: string;
    conferenceData?: { entryPoints?: Array<{ uri?: string }> };
  }>(
    `/calendars/${encodeURIComponent(calendarId())}/events?conferenceDataVersion=1&sendUpdates=all`,
    {
      method: "POST",
      body: JSON.stringify({
        summary: `Appel découverte · ${input.name}`,
        description: input.notes
          ? `Demandé via studioslt.com\n\n${input.notes}`
          : "Demandé via studioslt.com",
        start: { dateTime: input.start.toISOString() },
        end: { dateTime: input.end.toISOString() },
        attendees: [{ email: input.email, displayName: input.name }],
        conferenceData: {
          createRequest: {
            requestId,
            conferenceSolutionKey: { type: "hangoutsMeet" },
          },
        },
      }),
    },
  );
  return {
    htmlLink: event.htmlLink,
    meetLink: event.hangoutLink ?? event.conferenceData?.entryPoints?.[0]?.uri,
  };
}

// requestId doit être stable pour une même demande : Google déduplique dessus.
function hashString(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return hash;
}
