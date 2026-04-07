import { About } from "@/components/About";
import { Achievements } from "@/components/Achievements";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { MouseSpotlight } from "@/components/MouseSpotlight";
import { Running } from "@/components/Running";
import { SectionTransition } from "@/components/SectionTransition";
import { SiteNav } from "@/components/SiteNav";
import { Skills } from "@/components/Skills";

export default function Home() {
  return (
    <>
      <JsonLd />
      <MouseSpotlight />
      <SiteNav />
      <main id="main-content" className="min-h-screen">
        <Hero />
        <SectionTransition tone="amber" />
        <About />
        <SectionTransition tone="mint" />
        <Experience />
        <SectionTransition tone="amber" />
        <Achievements />
        <SectionTransition tone="mint" />
        <Running />
        <SectionTransition tone="amber" />
        <Skills />
        <SectionTransition tone="mint" />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
