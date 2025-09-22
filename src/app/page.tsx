import { Header } from "@/components/shared/header";
import { Hero } from "@/components/sections/hero";
import { Experience } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { Education } from "@/components/sections/education";
import { Socials } from "@/components/sections/socials";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/shared/footer";
import { Skills } from "@/components/sections/skills";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex flex-col items-center">
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Socials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
