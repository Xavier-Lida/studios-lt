// Monogramme géométrique Studios LT.
// Les traits utilisent currentColor (s'adaptent au fond clair/sombre) ;
// le pied utilise l'accent de marque (terracotta via fill-brand).
export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="14 12 92 96"
      className={className}
      role="img"
      aria-label="Studios LT"
      fill="none"
    >
      <rect x="18" y="16" width="84" height="18" fill="currentColor" />
      <rect x="51" y="16" width="18" height="88" fill="currentColor" />
      <rect x="51" y="86" width="51" height="18" className="fill-brand" />
    </svg>
  );
}
