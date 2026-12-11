import { About } from "@/components/About";
import { ContactCta } from "@/components/ContactCta";
import { EducationCertifications } from "@/components/EducationCertifications";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <EducationCertifications />
        <ContactCta />
      </main>
      <Footer />
    </>
  );
}
