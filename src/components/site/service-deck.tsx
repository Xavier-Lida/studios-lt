import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/services";

// Deck de cartes du hero : quatre cartes toutes inclinées du même angle,
// rangées en diagonale descendante, contenues dans la colonne de contenu.
//
// Largeur de carte et marge négative partagent la même variable, ce qui garde
// le recouvrement à 25 % exactement quelle que soit la taille d'écran. Une
// marge en pourcentage ne marcherait pas : elle se résout sur la largeur du
// conteneur, pas sur celle de la carte.
//
// Emprise de la rangée = 3,25 × largeur de carte, soit 884 px à 1440 et 572 px
// à 640 — toujours sous les 976 / 592 px de la colonne.
//
// Sous 640 px la diagonale ne tient plus : quatre cartes dans 342 px
// donneraient des vignettes illisibles. On passe alors en grille 2×2 droite,
// sans en masquer aucune — ce sont de vrais liens de navigation.
//
// La descente en diagonale se fait en `mt-*` et non en `translate-y-*` : ça
// laisse la transform entièrement libre pour la rotation et le survol.
const CARD_WIDTH = "clamp(11rem, 24vw, 18rem)";

// Classes en toutes lettres : Tailwind scanne le source, une classe construite
// par interpolation ne serait jamais générée.
const steps = [
  "sm:mt-0 [animation-delay:0ms]",
  "sm:mt-2 [animation-delay:80ms]",
  "sm:mt-4 [animation-delay:160ms]",
  "sm:mt-6 [animation-delay:240ms]",
];

export function ServiceDeck() {
  return (
    <ul
      className="grid grid-cols-2 gap-3 sm:flex sm:justify-center sm:gap-0"
      style={{ "--card-w": CARD_WIDTH } as React.CSSProperties}
    >
      {services.map((service, i) => (
        <li
          key={service.slug}
          className={`animate-deck-in motion-reduce:animate-none sm:w-[var(--card-w)] sm:shrink-0 sm:ml-[calc(var(--card-w)*-0.25)] sm:first:ml-0 ${steps[i]}`}
        >
          <Link
            href={`/#${service.slug}`}
            /* La carte se redresse et remonte au survol, et passe devant ses
               voisines. Même effet au clavier, sans quoi la tabulation
               n'aurait aucun retour visuel. */
            className={`group relative block transition-transform duration-300 ease-out hover:z-20 hover:-translate-y-2 focus-visible:z-20 focus-visible:-translate-y-2 focus-visible:outline-none motion-reduce:transition-none sm:-rotate-12 sm:hover:-rotate-6 sm:focus-visible:-rotate-6 ${service.cardBg} rounded-3xl`}
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-foreground/10 group-focus-visible:ring-3 group-focus-visible:ring-ring/60">
              {/* Le ton de la carte est cuit dans l'image ; le `cardBg` du
                  parent n'est que le repli pendant le chargement. */}
              <Image
                src={service.cardImage}
                alt=""
                fill
                sizes="(max-width: 640px) 45vw, 272px"
                className="object-cover"
              />

              {/* La pastille flotte en haut à droite. Le lien tire son nom
                  accessible du titre, la flèche n'est que décorative. */}
              <span
                className={`absolute right-3 top-3 grid size-8 place-items-center rounded-full transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none sm:right-4 sm:top-4 ${service.cardPill}`}
              >
                <ArrowUpRight aria-hidden className="size-4" />
              </span>

              {/* Le titre se pose directement sur la carte. Il tient dans la
                  moitié gauche, que les visuels laissent volontairement vide —
                  c'est ce qui permet de se passer de tout voile derrière. */}
              <div className="absolute bottom-4 left-4 max-w-[55%] sm:bottom-5 sm:left-5">
                <p
                  className={`text-sm font-semibold leading-tight sm:text-base lg:text-lg ${service.cardText}`}
                >
                  {service.titleTop}
                </p>
                <p
                  className={`text-sm leading-tight sm:text-base lg:text-lg ${service.cardMuted}`}
                >
                  {service.titleBottom}
                </p>
              </div>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
