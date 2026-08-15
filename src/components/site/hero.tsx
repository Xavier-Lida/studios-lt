import { BookingCta } from "@/components/site/booking-cta";
import { ServiceDeck } from "@/components/site/service-deck";

// Hero de texte, précédé du deck de cartes de services en pleine largeur.
// Toujours pas de vidéo ni de parallaxe : le mouvement se limite à une mise
// en place au chargement, en CSS pur, et se coupe sous prefers-reduced-motion.
//
// Le deck sort du conteneur `max-w-5xl` par lui-même (left-1/2 + w-screen),
// d'où le `overflow-x-clip` posé ici en garde-fou : sans lui, le débord des
// cartes provoquerait un défilement horizontal de toute la page.
export function Hero() {
  return (
    <section className="overflow-x-clip border-b border-border">
      <div className="mx-auto max-w-5xl px-6 pt-10 pb-20 sm:pb-24">
        <ServiceDeck />

        {/* text-balance : le navigateur répartit les lignes lui-même, ce qui
            évite le mot orphelin en fin de titre sans casse manuelle. */}
        <h1 className="mt-4 max-w-3xl animate-rise-in text-balance text-4xl font-semibold leading-[1.1] tracking-tight [animation-delay:320ms] motion-reduce:animate-none sm:text-5xl">
          Des produits qui règlent de vrais problèmes.
        </h1>
        <p className="mt-6 max-w-xl animate-rise-in text-lg text-muted-foreground [animation-delay:400ms] motion-reduce:animate-none">
          De l&apos;idée au lancement, on conçoit et développe avec vous.
        </p>
        <BookingCta className="mt-10 animate-rise-in [animation-delay:480ms] motion-reduce:animate-none" />
      </div>
    </section>
  );
}
