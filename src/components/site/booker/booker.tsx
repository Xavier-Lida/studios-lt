"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { sendGAEvent } from "@next/third-parties/google";
import { CalendarClock, Check, ChevronLeft, ChevronRight, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MonthGrid } from "@/components/site/booker/month-grid";
import { SlotList } from "@/components/site/booker/slot-list";
import { DetailsForm, type Details } from "@/components/site/booker/details-form";
import { dayKey, monthBounds } from "@/components/site/booker/dates";

// Prise de rendez-vous maison : Google Calendar sert de moteur (créneaux libres
// et création de l'événement), l'interface est entièrement la nôtre, pas
// d'iframe, pas de filigrane.
//
// Les créneaux sont chargés par mois en une requête : le calendrier sait donc
// immédiatement quels jours sont ouverts, et changer de jour n'appelle rien.

type Step = "slot" | "details" | "done";

export function Booker() {
  const [month, setMonth] = useState(() => {
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() + 1 };
  });
  // Le résultat porte le mois auquel il correspond : « en chargement » et
  // « en erreur » s'en déduisent, plutôt que d'être trois états à garder
  // cohérents à la main. Effet de bord utile : au changement de mois, la grille
  // n'affiche jamais brièvement les créneaux du mois précédent.
  const [result, setResult] = useState<{
    key: string;
    slots: string[];
    failed: boolean;
  } | null>(null);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [step, setStep] = useState<Step>("slot");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<{
    start: string;
    meetLink?: string;
  } | null>(null);

  // Fuseau du visiteur : tout l'affichage s'y fait, les échanges avec l'API
  // restent en ISO/UTC.
  const timeZone = useMemo(
    () => Intl.DateTimeFormat().resolvedOptions().timeZone,
    [],
  );

  const monthKey = `${month.year}-${month.month}`;
  const requestRef = useRef(0);

  useEffect(() => {
    const id = ++requestRef.current;
    const { from, to } = monthBounds(month.year, month.month);
    const key = `${month.year}-${month.month}`;
    fetch(`/api/slots?from=${from.toISOString()}&to=${to.toISOString()}`)
      .then(async (res) => {
        if (!res.ok) throw new Error(String(res.status));
        return (await res.json()) as { slots: string[] };
      })
      .then((data) => {
        // Une réponse arrivée après un changement de mois est périmée.
        if (id !== requestRef.current) return;
        setResult({ key, slots: data.slots, failed: false });
      })
      .catch(() => {
        if (id !== requestRef.current) return;
        setResult({ key, slots: [], failed: true });
      });
  }, [month]);

  const fresh = result?.key === monthKey ? result : null;
  const loading = fresh === null;
  const loadError = fresh?.failed
    ? "Les disponibilités n'ont pas pu être chargées. Réessayez dans un instant."
    : null;

  // Créneaux regroupés par jour civil, dans le fuseau du visiteur.
  const byDay = useMemo(() => {
    const map = new Map<string, string[]>();
    for (const iso of fresh?.slots ?? []) {
      const key = dayKey(new Date(iso), timeZone);
      const list = map.get(key);
      if (list) list.push(iso);
      else map.set(key, [iso]);
    }
    return map;
  }, [fresh, timeZone]);

  // Premier jour disponible retenu d'office, pour éviter un écran vide. Dérivé
  // au rendu plutôt que posé dans un effet : le jour choisi peut disparaître au
  // changement de mois, et repasser par un setState provoquerait un rendu en
  // cascade avec un état incohérent entre les deux.
  const effectiveDay =
    selectedDay && byDay.has(selectedDay)
      ? selectedDay
      : ([...byDay.keys()].sort()[0] ?? null);

  const submit = useCallback(
    async (details: Details) => {
      if (!selectedSlot) return;
      setSubmitting(true);
      setSubmitError(null);
      try {
        const res = await fetch("/api/book", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ start: selectedSlot, ...details }),
        });
        const data = (await res.json()) as {
          error?: string;
          meetLink?: string;
        };
        if (!res.ok) {
          setSubmitError(data.error ?? "La réservation a échoué.");
          // Créneau pris entre-temps : on recharge la grille et on repart au
          // choix de l'horaire plutôt que de laisser l'utilisateur réessayer
          // sur un créneau mort.
          if (res.status === 409) {
            setStep("slot");
            setSelectedSlot(null);
            // Nouvelle identité d'objet → l'effet relance la requête ; le
            // résultat est vidé pour ne pas laisser la grille périmée à l'écran
            // en attendant.
            setResult(null);
            setMonth((m) => ({ ...m }));
          }
          return;
        }
        setConfirmed({ start: selectedSlot, meetLink: data.meetLink });
        // La réservation part en fetch, sans changement de page : sans cet
        // envoi, Analytics verrait la visite du formulaire mais jamais son
        // aboutissement. « generate_lead » est le nom normalisé par GA4 pour
        // une demande entrante ; reste à le marquer comme événement clé dans
        // l'interface. Aucune donnée du visiteur n'accompagne l'envoi.
        if (process.env.NODE_ENV === "production") {
          sendGAEvent("event", "generate_lead", { method: "booker" });
        }
        setStep("done");
      } catch {
        setSubmitError("La réservation a échoué. Vérifiez votre connexion.");
      } finally {
        setSubmitting(false);
      }
    },
    [selectedSlot],
  );

  if (step === "done" && confirmed) {
    return <Confirmation start={confirmed.start} meetLink={confirmed.meetLink} timeZone={timeZone} />;
  }

  const daySlots = effectiveDay ? (byDay.get(effectiveDay) ?? []) : [];

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
        <div className="border-border p-6 sm:p-8 lg:border-r">
          <MonthHeader
            year={month.year}
            month={month.month}
            onChange={setMonth}
          />
          <MonthGrid
            year={month.year}
            month={month.month}
            availableDays={byDay}
            selectedDay={effectiveDay}
            timeZone={timeZone}
            loading={loading}
            onSelect={(day) => {
              setSelectedDay(day);
              setSelectedSlot(null);
              setStep("slot");
            }}
          />
          {loadError && (
            <p role="alert" className="mt-5 text-sm text-destructive">
              {loadError}
            </p>
          )}
        </div>

        <div className="border-t border-border p-6 sm:p-8 lg:border-t-0">
          {loadError ? (
            // Sans ce cas, le panneau annoncerait « aucun créneau ce jour-là »,
            // ce qui ferait passer une panne pour un agenda plein.
            <div>
              <p className="text-base font-medium">Disponibilités indisponibles</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Le calendrier n&apos;a pas répondu. Réessayez dans un instant, ou
                écrivez-nous à{" "}
                <a
                  href="mailto:guillaume@studioslt.com"
                  className="text-brand underline underline-offset-4"
                >
                  guillaume@studioslt.com
                </a>
                .
              </p>
            </div>
          ) : step === "slot" ? (
            <SlotList
              slots={daySlots}
              selected={selectedSlot}
              timeZone={timeZone}
              loading={loading}
              onSelect={(iso) => {
                setSelectedSlot(iso);
                setStep("details");
              }}
            />
          ) : (
            <div>
              <button
                type="button"
                onClick={() => setStep("slot")}
                className="-ml-1 mb-5 inline-flex items-center gap-1 rounded-md px-1 py-0.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <ChevronLeft className="size-4" />
                Changer d&apos;horaire
              </button>
              {selectedSlot && (
                <p className="mb-5 flex items-start gap-2.5 text-sm font-medium">
                  <CalendarClock className="mt-0.5 size-4 shrink-0 text-brand" />
                  <span>{formatFull(selectedSlot, timeZone)}</span>
                </p>
              )}
              <DetailsForm
                submitting={submitting}
                error={submitError}
                onSubmit={submit}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function MonthHeader({
  year,
  month,
  onChange,
}: {
  year: number;
  month: number;
  onChange: (value: { year: number; month: number }) => void;
}) {
  const now = new Date();
  const isCurrent = year === now.getFullYear() && month === now.getMonth() + 1;
  const label = new Intl.DateTimeFormat("fr-CA", {
    month: "long",
    year: "numeric",
  }).format(new Date(year, month - 1, 1));

  const shift = (delta: number) => {
    const next = new Date(year, month - 1 + delta, 1);
    onChange({ year: next.getFullYear(), month: next.getMonth() + 1 });
  };

  return (
    <div className="mb-6 flex items-center justify-between">
      <p className="text-base font-medium first-letter:uppercase">{label}</p>
      <div className="flex gap-1">
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={() => shift(-1)}
          disabled={isCurrent}
          aria-label="Mois précédent"
        >
          <ChevronLeft className="size-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={() => shift(1)}
          aria-label="Mois suivant"
        >
          <ChevronRight className="size-4" />
        </Button>
      </div>
    </div>
  );
}

function Confirmation({
  start,
  meetLink,
  timeZone,
}: {
  start: string;
  meetLink?: string;
  timeZone: string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-sm sm:p-12">
      <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-brand/10">
        <Check className="size-6 text-brand" />
      </div>
      <h2 className="mt-5 text-2xl font-semibold">C&apos;est confirmé.</h2>
      <p className="mt-3 text-base">{formatFull(start, timeZone)}</p>
      <p className="mt-2 text-sm text-muted-foreground">
        Une invitation vient de partir par courriel. Pour annuler ou déplacer,
        répondez-y directement.
      </p>
      {meetLink && (
        <a
          href={meetLink}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-foreground px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-foreground/90"
        >
          <Video className="size-4" />
          Rejoindre l&apos;appel
        </a>
      )}
    </div>
  );
}

function formatFull(iso: string, timeZone: string): string {
  return new Intl.DateTimeFormat("fr-CA", {
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
    timeZone,
    timeZoneName: "short",
  }).format(new Date(iso));
}
