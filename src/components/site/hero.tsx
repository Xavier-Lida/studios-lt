import { BOOKING_LINK_PROPS, BOOKING_URL } from "@/lib/booking";

// Hero de texte : plus de vidéo de fond, plus de parallaxe, plus de brume.
// La hauteur est dictée par le contenu et non par le viewport.
export function Hero() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
        {/* text-balance : le navigateur répartit les lignes lui-même, ce qui
            évite le mot orphelin en fin de titre sans casse manuelle. */}
        <h1 className="max-w-3xl text-balance text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
          Des produits qui règlent de vrais problèmes.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">
          De l&apos;idée au lancement, on conçoit et développe avec vous.
        </p>
        <a
          href={BOOKING_URL}
          {...BOOKING_LINK_PROPS}
          className="mt-10 inline-flex h-11 items-center rounded-lg bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-foreground/90 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          Planifier un appel
        </a>
      </div>
    </section>
  );
}
