"use client";

import { DURATION_MIN } from "@/lib/availability";

export function SlotList({
  slots,
  selected,
  timeZone,
  loading,
  onSelect,
}: {
  slots: string[];
  selected: string | null;
  timeZone: string;
  loading: boolean;
  onSelect: (iso: string) => void;
}) {
  const formatter = new Intl.DateTimeFormat("fr-CA", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone,
  });

  if (loading) {
    return (
      <div className="space-y-2" aria-busy="true">
        <div className="mb-5 h-5 w-40 animate-pulse rounded bg-secondary" />
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="h-11 animate-pulse rounded-lg bg-secondary" />
        ))}
      </div>
    );
  }

  if (slots.length === 0) {
    return (
      <div>
        <p className="text-base font-medium">Aucun créneau ce jour-là</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Choisissez une autre date dans le calendrier. Les jours disponibles
          sont marqués d&apos;un point.
        </p>
      </div>
    );
  }

  return (
    <div>
      <p className="text-base font-medium">
        Horaires disponibles
        <span className="ml-2 text-sm font-normal text-muted-foreground">
          {DURATION_MIN} min
        </span>
      </p>
      <p className="mt-1 text-xs text-muted-foreground">
        Heures affichées dans votre fuseau ({timeZone.replace(/_/g, " ")}).
      </p>
      <div className="mt-5 grid max-h-[26rem] grid-cols-2 gap-2 overflow-y-auto pr-1">
        {slots.map((iso) => {
          const isSelected = iso === selected;
          return (
            <button
              key={iso}
              type="button"
              onClick={() => onSelect(iso)}
              aria-pressed={isSelected}
              className={[
                "rounded-lg border px-3 py-3 text-sm font-medium transition-colors",
                "focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                isSelected
                  ? "border-foreground bg-foreground text-white"
                  : "border-border bg-background hover:border-foreground/30 hover:bg-secondary",
              ].join(" ")}
            >
              {formatter.format(new Date(iso))}
            </button>
          );
        })}
      </div>
    </div>
  );
}
