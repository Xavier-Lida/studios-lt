import { BOOKING_LINK_PROPS, BOOKING_URL } from "@/lib/booking";

const contacts = [
  { label: "guillaume@studioslt.com", href: "mailto:guillaume@studioslt.com" },
  { label: "xavier@studioslt.com", href: "mailto:xavier@studioslt.com" },
  { label: "819-944-4661", href: "tel:+18199444661" },
];

export function Contact() {
  return (
    <section id="contact">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <div className="grid items-start gap-12 sm:grid-cols-2 sm:gap-16">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Planifions un appel
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              30 minutes pour parler de votre idée, sans engagement.
            </p>
            <a
              href={BOOKING_URL}
              {...BOOKING_LINK_PROPS}
              className="mt-8 inline-flex h-11 items-center rounded-lg bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-foreground/90 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              Planifier un appel
            </a>
            <p className="mt-3 text-sm text-muted-foreground">
              Gratuit et sans engagement.
            </p>
          </div>

          <div>
            <p className="text-base text-muted-foreground">
              Vous préférez écrire ou appeler ?
            </p>
            <ul className="mt-4 space-y-2">
              {contacts.map((contact) => (
                <li key={contact.label}>
                  <a
                    href={contact.href}
                    className="text-sm font-medium underline-offset-4 hover:underline"
                  >
                    {contact.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
