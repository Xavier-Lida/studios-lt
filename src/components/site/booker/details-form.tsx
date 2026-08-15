"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export type Details = { name: string; email: string; notes: string };

const FIELD =
  "w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm transition-colors placeholder:text-muted-foreground/70 focus:border-foreground/30 focus:outline-none focus:ring-3 focus:ring-ring/20";

export function DetailsForm({
  submitting,
  error,
  onSubmit,
}: {
  submitting: boolean;
  error: string | null;
  onSubmit: (details: Details) => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({ name: name.trim(), email: email.trim(), notes: notes.trim() });
      }}
      className="space-y-4"
    >
      <div>
        <label htmlFor="booking-name" className="mb-1.5 block text-sm font-medium">
          Nom
        </label>
        <input
          id="booking-name"
          name="name"
          autoComplete="name"
          required
          minLength={2}
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={FIELD}
          placeholder="Votre nom"
        />
      </div>

      <div>
        <label htmlFor="booking-email" className="mb-1.5 block text-sm font-medium">
          Courriel
        </label>
        <input
          id="booking-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={FIELD}
          placeholder="vous@exemple.com"
        />
        <p className="mt-1.5 text-xs text-muted-foreground">
          L&apos;invitation et le lien de visioconférence y seront envoyés.
        </p>
      </div>

      <div>
        <label htmlFor="booking-notes" className="mb-1.5 block text-sm font-medium">
          Votre projet en deux lignes
          <span className="ml-1.5 font-normal text-muted-foreground">
            (facultatif)
          </span>
        </label>
        <textarea
          id="booking-notes"
          name="notes"
          rows={3}
          maxLength={2000}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className={`${FIELD} resize-none`}
          placeholder="Ce que vous cherchez à régler."
        />
      </div>

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}

      <Button
        type="submit"
        disabled={submitting}
        className="h-11 w-full gap-2 rounded-xl bg-foreground text-base text-white hover:bg-foreground/90"
      >
        {submitting && <Loader2 className="size-4 animate-spin" />}
        {submitting ? "Confirmation…" : "Confirmer le rendez-vous"}
      </Button>
    </form>
  );
}
