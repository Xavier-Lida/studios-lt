"use client";

import { localKey, monthMatrix } from "@/components/site/booker/dates";

const WEEKDAYS = ["L", "M", "M", "J", "V", "S", "D"];

export function MonthGrid({
  year,
  month,
  availableDays,
  selectedDay,
  loading,
  onSelect,
}: {
  year: number;
  month: number;
  availableDays: Map<string, string[]>;
  selectedDay: string | null;
  timeZone: string;
  loading: boolean;
  onSelect: (day: string) => void;
}) {
  const cells = monthMatrix(year, month);

  return (
    <div>
      <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium text-muted-foreground">
        {WEEKDAYS.map((label, i) => (
          <div key={i} className="py-1.5">
            {label}
          </div>
        ))}
      </div>
      <div className="mt-1 grid grid-cols-7 gap-1">
        {cells.map((date) => {
          const key = localKey(date);
          const outside = date.getMonth() !== month - 1;
          const count = availableDays.get(key)?.length ?? 0;
          const available = count > 0;
          const selected = key === selectedDay;

          return (
            <button
              key={key}
              type="button"
              disabled={!available}
              aria-pressed={selected}
              aria-label={
                available
                  ? `${date.getDate()} : ${count} créneau${count > 1 ? "x" : ""}`
                  : undefined
              }
              onClick={() => onSelect(key)}
              className={[
                "relative flex aspect-square items-center justify-center rounded-lg text-sm transition-colors",
                "focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                outside ? "opacity-35" : "",
                selected
                  ? "bg-foreground font-medium text-white"
                  : available
                    ? "bg-secondary font-medium text-foreground hover:bg-secondary/70"
                    : "cursor-default text-muted-foreground/50",
                loading ? "animate-pulse" : "",
              ].join(" ")}
            >
              {date.getDate()}
              {/* Pastille de disponibilité, redondante avec le fond, mais elle
                  reste lisible pour qui distingue mal les nuances. */}
              {available && !selected && (
                <span className="absolute bottom-1 size-1 rounded-full bg-brand" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
