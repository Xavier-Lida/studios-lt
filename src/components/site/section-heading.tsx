import { Reveal } from "@/components/site/reveal";

// En-tête commun à toutes les sections : un titre court dans la police et le
// vert du hero, puis une phrase simple.
//
// Remplace l'ancien empilement surtitre minuscule + gros titre serif + long
// paragraphe : le surtitre disait déjà ce qu'était la section, le titre serif
// répétait la promesse du hero.
export function SectionHeading({
  title,
  subtitle,
  className,
}: {
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <Reveal className={className ?? "max-w-2xl"}>
      <h2 className="font-hero text-3xl font-medium tracking-tight text-heading sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg text-muted-foreground">{subtitle}</p>
      )}
    </Reveal>
  );
}
