// En-tête commun à toutes les sections : un titre court et une phrase.
// Plus d'enveloppe d'animation ni de police dédiée — la hiérarchie tient à la
// taille et à la graisse.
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
    <div className={className ?? "max-w-2xl"}>
      <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base text-muted-foreground">{subtitle}</p>
      )}
    </div>
  );
}
