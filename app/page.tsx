import { About } from "@/components/About";
import { Achievements } from "@/components/Achievements";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { Running } from "@/components/Running";
import { SiteNav } from "@/components/SiteNav";
import { Skills } from "@/components/Skills";

export default function Home() {
  return (
    <>
      <JsonLd />
      <SiteNav />
      <main id="main-content" className="min-h-screen">
        <Hero />
        <About />
        <Experience />
        <Achievements />
        <Running />
        <Skills />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
