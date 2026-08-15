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
import { BOOKING_LINK_PROPS, BOOKING_URL } from "@/lib/booking";

const reassurances = [
  { icon: Clock, title: "30 minutes", text: "Un appel court pour faire connaissance et cadrer votre besoin." },
  { icon: ShieldCheck, title: "Sans engagement", text: "On écoute votre idée, gratuitement. Si ça matche, on va plus loin." },
  { icon: MessageSquare, title: "On parle votre langue", text: "Des explications claires, sans jargon technique." },
];

export function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Action principale : planifier un appel */}
          <Reveal>
            <h2 className="font-hero text-3xl font-medium tracking-tight text-heading sm:text-4xl">
              Planifions un appel
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              30 minutes pour parler de votre idée, sans engagement.
            </p>

            <div className="mt-8">
              {/* Même gabarit que le CTA du hero : c'est la même action. */}
              <Button
                render={<a href={BOOKING_URL} {...BOOKING_LINK_PROPS} />}
                nativeButton={false}
                className="h-14 gap-3 rounded-2xl bg-foreground px-9 text-lg font-medium text-white shadow-lg shadow-black/10 hover:bg-foreground/90"
              >
                <CalendarClock className="size-[1.35rem]" />
                Planifier un appel
              </Button>
              <p className="mt-4 text-sm text-muted-foreground">
                Gratuit et sans engagement.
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
