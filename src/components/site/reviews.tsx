import { Star } from "lucide-react";
import { Reveal } from "@/components/site/reveal";

function GoogleLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1Z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09a6.6 6.6 0 0 1 0-4.18V7.07H2.18a11 11 0 0 0 0 9.86l3.66-2.84Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38Z"
      />
    </svg>
  );
}

function Stars() {
  return (
    <div className="flex gap-0.5" aria-label="5 étoiles sur 5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="size-4 fill-brand text-brand" />
      ))}
    </div>
  );
}

const reviews = [
  {
    name: "Julie Bélanger",
    initials: "JB",
    text: "Communication impeccable et un produit livré dans les temps. On se sent vraiment accompagnés du début à la fin.",
  },
  {
    name: "Antoine Roy",
    initials: "AR",
    text: "Une équipe technique solide qui comprend les enjeux d'affaires. Notre app dépasse toutes nos attentes.",
  },
  {
    name: "Camille Dubois",
    initials: "CD",
    text: "Design soigné, code propre, et un vrai souci du détail. Je recommande Studios LT les yeux fermés.",
  },
];

export function Reviews() {
  return (
    <section id="avis" className="border-t border-border bg-muted/30 py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <GoogleLogo className="size-9" />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-3xl font-normal">4,8</span>
                <Stars />
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                sur plus de 1&nbsp;000 avis Google
              </p>
            </div>
          </div>
          <p className="max-w-md text-muted-foreground">
            La satisfaction de nos clients est notre meilleure carte de visite —
            et elle se mesure.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reviews.map((review, i) => (
            <Reveal key={review.name} delay={i * 90}>
              <figure className="h-full rounded-lg border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-sm">
                <div className="flex items-center justify-between">
                  <Stars />
                  <GoogleLogo className="size-5" />
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-foreground/90">
                  « {review.text} »
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-full bg-secondary text-xs font-medium text-foreground">
                    {review.initials}
                  </span>
                  <span className="text-sm font-medium">{review.name}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
