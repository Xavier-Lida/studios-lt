"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: brancher l'envoi réel (ex. Resend, Formspree, ou une route /api).
    // Pour l'instant, on confirme côté client.
    setSent(true);
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card p-10 text-center">
        <CheckCircle2 className="size-12 text-brand" />
        <h3 className="mt-4 text-xl font-semibold">Message reçu, merci !</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          On revient vers vous sous 24&nbsp;h pour discuter de votre projet.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border bg-card p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-1">
          <label htmlFor="name" className="text-sm font-medium">
            Nom
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Votre nom"
            className="mt-2 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          />
        </div>

        <div className="sm:col-span-1">
          <label htmlFor="email" className="text-sm font-medium">
            Courriel
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="vous@entreprise.com"
            className="mt-2 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="company" className="text-sm font-medium">
            Entreprise
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Nom de votre entreprise"
            className="mt-2 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="need" className="text-sm font-medium">
            Votre besoin
          </label>
          <textarea
            id="need"
            name="need"
            required
            rows={4}
            placeholder="Décrivez en quelques mots le problème à régler ou le projet à bâtir."
            className="mt-2 w-full resize-none rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          />
        </div>
      </div>

      <Button type="submit" size="lg" className="mt-6 w-full">
        Envoyer ma demande
        <Send className="size-4" />
      </Button>

      <p className="mt-3 text-center text-xs text-muted-foreground">
        En envoyant ce formulaire, vous acceptez d&apos;être recontacté au sujet
        de votre projet.
      </p>
    </form>
  );
}
