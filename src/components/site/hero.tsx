import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RotatingText } from "@/components/site/rotating-text";

export function Hero() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Studio de conception · Québec
        </p>

        <h1 className="mt-6 max-w-4xl text-4xl font-normal leading-[1.1] text-foreground sm:text-6xl">
          On bâtit des produits qui
          <RotatingText
            phrases={[
              "automatisent vos processus.",
              "règlent vos vrais problèmes.",
              "font grandir vos ventes.",
              "simplifient vos opérations.",
            ]}
          />
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Studios LT conçoit des sites web, des plateformes SaaS et des
          applications sur mesure, pensés pour régler de vrais problèmes
          d&apos;affaires. De l&apos;idée au lancement, on construit avec vous.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button
            render={<a href="#contact" />}
            nativeButton={false}
            size="lg"
            className="bg-brand text-brand-foreground hover:bg-brand/90"
          >
            Démarrer un projet
            <ArrowRight className="size-4" />
          </Button>
          <Button
            render={<a href="#equipe" />}
            nativeButton={false}
            size="lg"
            variant="outline"
          >
            Rencontrer l&apos;équipe
          </Button>
        </div>

        <dl className="mt-20 grid max-w-2xl grid-cols-1 gap-8 border-t border-border pt-10 sm:grid-cols-3">
          {[
            { value: "100%", label: "Sur mesure" },
            { value: "100%", label: "Projets livrés dans les temps" },
            { value: "2", label: "Fondateurs investis" },
          ].map((stat) => (
            <div key={stat.label}>
              <dt className="text-3xl font-normal text-foreground">
                {stat.value}
              </dt>
              <dd className="mt-1 text-sm text-muted-foreground">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
