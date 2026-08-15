import Image from "next/image";
import { CalendarClock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroSkyVideo } from "@/components/site/hero-sky-video";
import { ParallaxStage } from "@/components/site/parallax-stage";
import { BOOKING_LINK_PROPS, BOOKING_URL } from "@/lib/booking";

export function Hero() {
  return (
    // -mt-20 glisse la scène sous le header flottant (h-20 avec pt-4) ; isolate
    // contient les z-index internes sous le header (z-50 à la racine).
    // Profondeur sans découpes : scène, brume et titre défilent chacun à leur
    // vitesse (--py/--pp) et répondent à la souris (--mx/--my). Les facteurs sont
    // des retards : plus ils sont élevés, plus le plan bouge lentement.
    <ParallaxStage className="relative isolate -mt-20 flex min-h-svh flex-col overflow-hidden bg-[#f4ede0] pt-20">
      {/* Scène vidéo, entrée en dézoom, retarde fortement sur le scroll, suit la souris. */}
      {/* Le déplacement au scroll est instantané (aucune transition : une
          transition ici crée un effet de rebond quand on scrolle vite) ; seule
          la réaction à la souris est amortie, sur un calque séparé. */}
      {/* Le débord bas doit couvrir le retard du calque : la scène descend de
          0,88·--py alors que le viewport ne descend que de --py, donc il manque
          0,12·hauteur en bas. 18 % laisse de la marge ; 16 px n'en laissaient
          aucune et une bande de fond nu se découvrait après ~130 px de scroll. */}
      <div
        aria-hidden="true"
        className="absolute z-0 will-change-transform [inset:-2rem_-2rem_-18%_-2rem] [transform:translate3d(0,calc(var(--py,0px)*0.88),0)_scale(calc(1+var(--pp,0)*0.03))]"
      >
        <div className="size-full [transform:translate3d(calc(var(--mx,0)*12px),calc(var(--my,0)*8px),0)] [transition:transform_0.6s_cubic-bezier(0.22,1,0.36,1)]">
          <div className="size-full animate-hero-scene motion-reduce:animate-none">
            <HeroSkyVideo />
          </div>
        </div>
      </div>

      {/* Titre, monte un peu plus vite que le scroll, s'estompe, entre en cascade.
          Le facteur de fondu (2.2) est calé pour que le bloc soit éteint avant
          que le CTA n'arrive à hauteur du header : il défile plus lentement que
          la page, donc il le croiserait autrement. */}
      <div className="relative z-30 mx-auto flex w-full max-w-5xl flex-col items-center px-6 pt-[9svh] text-center will-change-transform sm:pt-[11svh] [opacity:calc(1-var(--pp,0)*2.2)] [transform:translate3d(0,calc(var(--py,0px)*-0.06),0)]">
        <h1 className="font-hero text-5xl font-medium leading-[1.02] tracking-tight sm:text-7xl">
          <span className="inline-block animate-hero-rise text-[#3f5138] motion-reduce:animate-none">
            Des produits qui règlent
          </span>
          <br />
          <span className="inline-block animate-hero-rise text-[#89987b] [animation-delay:120ms] motion-reduce:animate-none">
            de vrais problèmes.
          </span>
        </h1>

        <p className="mt-6 max-w-xl animate-hero-rise text-base leading-relaxed text-foreground/60 [animation-delay:240ms] motion-reduce:animate-none sm:text-lg">
          De l&apos;idée au lancement, on conçoit et développe avec vous.
        </p>

        <Button
          render={<a href={BOOKING_URL} {...BOOKING_LINK_PROPS} />}
          nativeButton={false}
          className="mt-9 h-14 animate-hero-rise gap-3 rounded-2xl bg-foreground px-9 text-lg font-medium text-white shadow-lg shadow-black/10 [animation-delay:400ms] hover:bg-foreground/90 motion-reduce:animate-none"
        >
          <CalendarClock className="size-[1.35rem]" />
          Planifier un appel
        </Button>
      </div>

      {/* Brume, dérive continue, retarde sur le scroll, contre-mouvement souris.
          Sous le titre (z-20 < z-30) : en mix-blend-screen au-dessus, elle
          délavait le texte. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 mix-blend-screen will-change-transform [mask-image:linear-gradient(to_bottom,transparent_18%,black_60%)] [opacity:calc(0.65-var(--pp,0))] [transform:translate3d(0,calc(var(--py,0px)*0.7),0)]"
      >
        <div className="size-full [transform:translate3d(calc(var(--mx,0)*-6px),0,0)] [transition:transform_0.8s_cubic-bezier(0.22,1,0.36,1)]">
          <div className="absolute inset-y-0 -left-[5%] w-[110%] animate-mist-drift motion-reduce:animate-none">
            <Image
              src="/hero/mist.webp"
              alt=""
              fill
              sizes="110vw"
              loading="eager"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Fondu discret en bas, la bande de nuages assure la transition. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-50 h-16 bg-gradient-to-t from-background/70 to-transparent" />

    </ParallaxStage>
  );
}
