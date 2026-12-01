import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { About } from "@/components/About";
import { GallerySlider } from "@/components/GallerySlider";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Process } from "@/components/Process";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { FloatingContact } from "@/components/FloatingContact";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-white text-slate-900 dark:bg-[#0e0c16] dark:text-white">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <GallerySlider />
        <Experience />
        <Skills />
        <Process />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingContact />
    </div>
  );
}
