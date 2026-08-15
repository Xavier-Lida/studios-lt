import Image from "next/image";

// Bande de nuages qui referme le hero et le fond dans la section suivante.
//
// Composition : masses hautes à gauche et à droite, creux au centre, le temple
// de la scène reste visible dans la trouée, mais la base reste **continue** sur
// toute la largeur, sinon le bord bas du hero apparaît dans le trou.
//
// Elle vit en dehors du hero, en frère : le hero est en overflow-hidden, donc
// un calque interne se couperait net sur son bord bas. La marge négative la
// fait chevaucher la scène.
//
// L'asset est **aplati sur le fond de page** avant export : la silhouette est
// opaque (on ne voit pas la falaise du hero au travers) et sa base se fond dans
// la section suivante sans bord visible. Seules les volutes réellement ténues
// gardent un dégradé d'alpha. D'où l'absence de masque CSS ici : estomper le bas
// rendrait justement transparente la zone qui doit couvrir la jointure.
export function CloudTransition() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative z-10 -mt-[26vw] [mask-image:linear-gradient(to_bottom,black_84%,transparent_100%)]"
    >
      <Image
        src="/clouds/transition.webp"
        alt=""
        width={2400}
        height={1018}
        sizes="100vw"
        loading="eager"
        className="h-auto w-full"
      />
    </div>
  );
}
