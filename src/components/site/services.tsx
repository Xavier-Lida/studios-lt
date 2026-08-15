import Image from "next/image";
import { SectionHeading } from "@/components/site/section-heading";
import { services } from "@/lib/services";

// Quatre cartes colorées, texte compris. La carte est l'image — le ton est
// cuit dedans — et le titre comme la description vivent dans une plaque de
// verre dépoli posée dessus, ce qui les rend lisibles même là où l'objet
// descend dans la zone de texte.
//
// Ce sont les mêmes visuels que le deck du hero, montrés ici en grand : le
// deck sert de sommaire, cette section de fiche détaillée.
export function Services() {
  return (
    <section id="services" className="scroll-mt-20 border-b border-border">
      <div className="reveal-on-scroll mx-auto max-w-5xl px-6 py-20">
        <SectionHeading
          title="Nos services"
          subtitle="On conçoit des solutions numériques sur mesure."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {services.map((service) => (
            /* Chaque service est sa propre cible : les cartes du deck et les
               liens du footer y pointent individuellement. */
            <div
              key={service.slug}
              id={service.slug}
              className={`relative aspect-[4/3] scroll-mt-24 overflow-hidden rounded-3xl border border-foreground/10 ${service.cardBg}`}
            >
              <Image
                src={service.cardImage}
                alt=""
                fill
                sizes="(max-width: 640px) 100vw, 480px"
                className="object-cover"
              />

              {/* Texte posé directement sur la carte, borné à la moitié gauche
                  que les visuels laissent vide — d'où l'absence de voile. */}
              <div className="absolute inset-x-6 bottom-6 max-w-[50%]">
                <h3
                  className={`text-base font-semibold sm:text-lg ${service.cardText}`}
                >
                  {service.title}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${service.cardMuted}`}
                >
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
