import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { Services } from "@/components/site/services";
import { Projects } from "@/components/site/projects";
import { Founders } from "@/components/site/founders";
import { FormationTeaser } from "@/components/site/formation-teaser";
import { Contact } from "@/components/site/contact";
import { Footer } from "@/components/site/footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <FormationTeaser />
        <Projects />
        <Founders />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
