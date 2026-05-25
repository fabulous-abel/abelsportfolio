import { About } from "@/components/sections/About";
import { Certificates } from "@/components/sections/Certificates";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Navigation } from "@/components/Navigation";

export default function Page() {
  return (
    <main>
      <Navigation />
      <Hero />
      <About />
      <Projects />
      <Certificates />
      <Experience />
      <Contact />
    </main>
  );
}
