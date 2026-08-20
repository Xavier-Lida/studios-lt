import { createSign } from "node:crypto";

// Accès Google Calendar via un compte de service avec délégation domaine.
//
// Pas de flux OAuth ni de refresh token à entretenir : le compte de service
// signe lui-même une assertion JWT et se fait passer pour GOOGLE_IMPERSONATED_USER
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

// Deux notions distinctes, et les confondre est le piège de la délégation
// domaine :
//   - l'utilisateur usurpé (`sub` du JWT) doit être une vraie adresse du
//     domaine Workspace, c'est en son nom que le compte de service agit ;
//   - l'agenda visé peut être son agenda principal comme un agenda secondaire
//     (…@group.calendar.google.com), à condition que celui-ci soit partagé
//     avec l'utilisateur usurpé en « modification des événements ».
// Mettre un ID d'agenda secondaire dans le `sub` fait échouer
// l'authentification avec un 401 unauthorized_client, sans rien dire de plus.
export function impersonatedUser(): string {
  const email = process.env.GOOGLE_IMPERSONATED_USER;
  if (!email) throw new Error("GOOGLE_IMPERSONATED_USER manquant");
  return email;
}

let defautSignale = false;

/**
 * Agenda dans lequel les rendez-vous sont créés. « primary » = l'agenda
 * principal de l'utilisateur usurpé.
 */
export function calendarId(): string {
  const id = process.env.GOOGLE_CALENDAR_ID;
  if (!id && !defautSignale) {
    // Sans agenda déclaré, les rendez-vous du site tombent dans l'agenda
    // personnel de l'utilisateur usurpé. Ça marche, mais ce n'est presque
    // jamais ce qu'on veut — et rien d'autre ne le dirait. Une seule fois par
    // processus : ce n'est pas une erreur, juste un avertissement.
    defautSignale = true;
    console.warn(
      "[booking] GOOGLE_CALENDAR_ID absent : les rendez-vous iront dans l'agenda principal.",
    );
  }
  return id || "primary";
}

/**
 * Agendas dont l'occupation rend un créneau indisponible.
 *
 * Écrire et bloquer sont deux rôles différents : les rendez-vous du site vont
 * dans un seul agenda, mais celui qui les honore a une vie ailleurs — son
 * agenda personnel, celui d'une autre activité. Tout ce qui l'occupe doit
 * retirer le créneau, sinon le site promet un moment déjà pris.
 *
 * L'agenda d'écriture est toujours de la partie sans avoir à le répéter dans
 * GOOGLE_BUSY_CALENDAR_IDS : l'oublier ferait réserver deux fois le même
 * créneau, et c'est le genre d'oubli qu'on ne remarque qu'une fois le client
 * en ligne.
 */
export function busyCalendarIds(): string[] {
  const extra = (process.env.GOOGLE_BUSY_CALENDAR_IDS ?? "")
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);

  const vus = new Set<string>();
  const ids: string[] = [];
  for (const brut of [calendarId(), ...extra]) {
    // « primary » est un alias : demandé sous ce nom, l'agenda revient indexé
    // sous l'adresse réelle. On le résout ici — l'agenda principal d'un compte
    // porte son adresse — pour que la clé demandée et la clé reçue soient la
    // même chaîne. Sans ça, lister à la fois « primary » et l'adresse ferait
    // deux demandes pour un seul agenda, donc une réponse plus courte que la
    // demande, donc une fausse alerte « occupation incomplète ».
    const id = brut === "primary" ? impersonatedUser() : brut;
    const cle = id.toLowerCase(); // Google renvoie les adresses en minuscules
    if (vus.has(cle)) continue;
    vus.add(cle);
    ids.push(id);
  }
  return ids;
}

/**
 * Vrai quand les identifiants Google sont tous en place. La page /rendez-vous
 * s'en sert pour afficher un message honnête plutôt qu'un calendrier condamné
 * à échouer. Rien d'autre que ce booléen ne doit franchir la frontière
 * serveur/client.
 */
export function bookingConfigured(): boolean {
  return Boolean(
    process.env.GOOGLE_SA_EMAIL &&
      process.env.GOOGLE_SA_PRIVATE_KEY &&
      process.env.GOOGLE_IMPERSONATED_USER,
  );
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
      sub: impersonatedUser(), // délégation domaine : on agit en son nom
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
    // Le corps porte le seul motif exploitable — `unauthorized_client`
    // (délégation absente ou portées mal recopiées), `invalid_grant` (`sub`
    // inconnu du domaine, clé révoquée, horloge décalée). Sans lui, les deux
    // pannes se ressemblent. L'erreur reste côté serveur : les routes ne
    // renvoient qu'un message générique.
    throw new Error(
      `Authentification Google refusée (${res.status}) : ${await res.text()}`,
    );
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

/**
 * Périodes occupées, tous agendas bloquants confondus, entre deux instants.
 *
 * Une seule requête pour l'ensemble : `freebusy.query` prend une liste d'items.
 * Les intervalles reviennent mélangés et peuvent se chevaucher d'un agenda à
 * l'autre — `computeSlots()` les teste un à un, sans supposer qu'ils soient
 * triés ni fusionnés, donc rien à normaliser ici.
 */
export async function freeBusy(from: Date, to: Date): Promise<Busy[]> {
  const ids = busyCalendarIds();
  const data = await callCalendar<{
    calendars: Record<
      string,
      {
        busy?: Array<{ start: string; end: string }>;
        errors?: Array<{ domain?: string; reason?: string }>;
      }
    >;
  }>("/freeBusy", {
    method: "POST",
    body: JSON.stringify({
      timeMin: from.toISOString(),
      timeMax: to.toISOString(),
      items: ids.map((id) => ({ id })),
    }),
  });

  // Google reprend les identifiants demandés comme clés, à la casse près.
  const parId = new Map(
    Object.entries(data.calendars ?? {}).map(([id, e]) => [id.toLowerCase(), e]),
  );

  // Un agenda introuvable ou non partagé ne fait PAS échouer la requête : elle
  // revient en 200, avec un tableau `errors` et aucune période occupée. Sans ce
  // garde-fou, la panne se lirait « tout est libre », le site afficherait une
  // grille pleine et chaque réservation partirait dans le mur. Un seul agenda
  // en défaut suffit à tout arrêter : proposer des créneaux en sachant qu'on
  // ignore une partie de l'occupation serait pire que ne rien proposer.
  //
  // On les parcourt tous avant d'abandonner : une configuration fausse l'est
  // rarement pour un seul agenda, et un message qui les nomme évite de
  // tâtonner dans la console Google.
  const busy: Busy[] = [];
  const defaillants: string[] = [];
  for (const id of ids) {
    const entry = parId.get(id.toLowerCase());
    if (!entry || entry.errors?.length) {
      defaillants.push(
        `${id} (${entry?.errors?.[0]?.reason ?? "absent de la réponse"})`,
      );
      continue;
    }
    for (const b of entry.busy ?? []) {
      busy.push({
        start: new Date(b.start).getTime(),
        end: new Date(b.end).getTime(),
      });
    }
  }
  if (defaillants.length) {
    throw new Error(`Agenda(s) inaccessible(s) : ${defaillants.join(", ")}`);
  }

  return busy;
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
