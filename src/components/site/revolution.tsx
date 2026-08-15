import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { BOOKING_LINK_PROPS, BOOKING_URL } from "@/lib/booking";

const eras = [
  { year: "1769", label: "Vapeur" },
  { year: "1969", label: "Numérique" },
  { year: "2026", label: "Intelligence artificielle" },
];

export function Revolution() {
  return (
    <section
      id="revolution"
      className="bg-ink py-24 text-white"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        {/* À gauche : l'œuvre, avec la description intégrée dans la photo */}
        <figure>
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg">
            <Image
              src="/oeuvres/caillebotte-jeune-homme-fenetre.jpg"
              alt="Jeune homme à sa fenêtre, peinture de Gustave Caillebotte, 1875"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 600px"
              className="object-cover"
            />

            {/* Voile pour la lisibilité du texte */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/30" />

            {/* Étiquettes du haut */}
            <div className="absolute inset-x-0 top-0 flex justify-between px-5 py-4 sm:px-7 sm:py-6">
              {eras.map((era) => (
                <div
                  key={era.year}
                  className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/80 sm:text-xs"
                >
                  {era.year}
                  <span className="hidden sm:inline"> · {era.label}</span>
                </div>
              ))}
            </div>

            {/* Titre + description superposés en bas */}
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <h2 className="font-display text-5xl font-normal text-brand drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)] sm:text-6xl">
                Révolution
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/90">
                En 1875, Caillebotte peint un homme qui contemple une ville en
                pleine transformation. L&apos;industrie, le rail et le Paris
                d&apos;Haussmann réinventent le quotidien. Les impressionnistes,
                eux, rompent avec la tradition académique : ils gardent le métier
                des maîtres, mais peignent la vie moderne. L&apos;ancien et le
                nouveau se rencontrent : c&apos;est exactement ça, une révolution.
              </p>
            </div>
          </div>

          <figcaption className="mt-4 text-[10px] font-medium uppercase tracking-[0.2em] text-white/50 sm:text-xs">
            Gustave Caillebotte · Jeune homme à sa fenêtre · 1875
          </figcaption>
        </figure>

        {/* À droite : la révolution de l'IA */}
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-brand">
            La révolution de l&apos;IA
          </p>
          {/* text-white explicite : les titres sont verts par défaut depuis
              globals.css, illisible sur cet aplat sombre. */}
          <h3 className="mt-4 font-display text-3xl font-normal text-white sm:text-4xl">
            Aujourd&apos;hui, la révolution, c&apos;est l&apos;
            <span className="text-brand">IA</span>.
          </h3>
          <p className="mt-5 text-lg leading-relaxed text-white/80">
            Comme la vapeur hier, l&apos;intelligence artificielle redéfinit la
            façon de travailler. Chez Studios LT, on relie ce que les entreprises
            ont de meilleur (leur savoir-faire, leurs processus, leurs données)
            aux outils les plus modernes. On automatise, on intègre l&apos;IA, et
            on transforme une contrainte d&apos;aujourd&apos;hui en avantage de
            demain.
          </p>
          <a
            href={BOOKING_URL}
            {...BOOKING_LINK_PROPS}
            className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-white underline-offset-4 transition-colors hover:text-brand"
          >
            Faites partie de la révolution
            <ArrowRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
