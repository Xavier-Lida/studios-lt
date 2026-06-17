import {
  Clock,
  ShieldCheck,
  MessageSquare,
  Mail,
  Phone,
  CalendarClock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/reveal";

const BOOKING_URL = "https://calendar.app.google/fharnqxfUpxZz93d9";

const reassurances = [
  { icon: Clock, title: "15 minutes", text: "Un appel court pour faire connaissance et cadrer votre besoin." },
  { icon: ShieldCheck, title: "Sans engagement", text: "On écoute votre idée, gratuitement. Si ça matche, on va plus loin." },
  { icon: MessageSquare, title: "On parle votre langue", text: "Des explications claires, sans jargon technique." },
];

export function Contact() {
  return (
    <section id="contact" className="border-t border-border bg-muted/30 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Action principale : planifier un appel */}
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-brand">
              Contact
            </p>
            <h2 className="mt-4 text-3xl font-normal sm:text-4xl">
              Planifions un appel
            </h2>
            <p className="mt-4 text-muted-foreground">
              Le plus simple pour démarrer : on prend 15 minutes pour parler de
              votre idée, sans engagement. Vous nous racontez votre projet — si
              on est faits pour travailler ensemble, on planifie la suite.
            </p>

            <div className="mt-8">
              <Button
                render={
                  <a
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
                nativeButton={false}
                size="lg"
                className="bg-brand text-brand-foreground hover:bg-brand/90"
              >
                <CalendarClock className="size-4" />
                Planifier un appel de 15 min
              </Button>
              <p className="mt-3 text-xs text-muted-foreground">
                Gratuit et sans engagement — on jase de votre idée, c&apos;est
                tout.
              </p>
            </div>
          </Reveal>

          {/* Réassurance + coordonnées */}
          <Reveal delay={120}>
            <ul className="space-y-6">
              {reassurances.map((item) => (
                <li key={item.title} className="flex gap-4">
                  <div className="grid size-10 shrink-0 place-items-center rounded-md border border-border bg-background text-foreground">
                    <item.icon className="size-5" />
                  </div>
                  <div>
                    <div className="font-medium">{item.title}</div>
                    <div className="text-sm text-muted-foreground">{item.text}</div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-10 space-y-3 border-t border-border pt-8 text-sm text-muted-foreground">
              <p className="text-foreground">Vous préférez écrire ou appeler ?</p>
              <div className="flex items-center gap-2">
                <Mail className="size-4 shrink-0" />
                <a
                  href="mailto:guillaume@studioslt.com"
                  className="font-medium text-foreground underline-offset-4 hover:underline"
                >
                  guillaume@studioslt.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="size-4 shrink-0" />
                <a
                  href="mailto:xavier@studioslt.com"
                  className="font-medium text-foreground underline-offset-4 hover:underline"
                >
                  xavier@studioslt.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="size-4 shrink-0" />
                <a
                  href="tel:+18199444661"
                  className="font-medium text-foreground underline-offset-4 hover:underline"
                >
                  819-944-4661
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
