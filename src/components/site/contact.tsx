import { Mail, Phone, CalendarClock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/reveal";
import { BOOKING_LINK_PROPS, BOOKING_URL } from "@/lib/booking";

// Les trois arguments de réassurance (« 30 minutes », « Sans engagement »,
// « On parle votre langue ») ont été retirés : ils redisaient le sous-titre et
// le libellé sous le bouton, qui portent déjà la même promesse. La colonne de
// droite offre maintenant la seule chose que le bouton ne donne pas — écrire ou
// appeler directement.
const contacts = [
  { icon: Mail, label: "guillaume@studioslt.com", href: "mailto:guillaume@studioslt.com" },
  { icon: Mail, label: "xavier@studioslt.com", href: "mailto:xavier@studioslt.com" },
  { icon: Phone, label: "819-944-4661", href: "tel:+18199444661" },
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

          {/* Coordonnées directes */}
          <Reveal delay={120}>
            <p className="text-lg text-muted-foreground">
              Vous préférez écrire ou appeler ?
            </p>

            <ul className="mt-6 space-y-4">
              {contacts.map((contact) => (
                <li key={contact.label}>
                  <a
                    href={contact.href}
                    className="group inline-flex items-center gap-3 text-foreground"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-md border border-border bg-background transition-colors duration-300 group-hover:border-foreground/20">
                      <contact.icon className="size-5" />
                    </span>
                    <span className="font-medium underline-offset-4 group-hover:underline">
                      {contact.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
