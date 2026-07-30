import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { Projects } from "@/components/projects";
import { Process } from "@/components/process";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { SpatialBackground } from "@/components/spatial-background";
import { FloatingOrbs } from "@/components/floating-orbs";

export default function Home() {
  return (
    <div className="relative min-h-[100dvh] w-full text-foreground selection:bg-primary/30 flex flex-col">
      <SpatialBackground />
      <FloatingOrbs />
      <Nav />

      <main className="flex-1">
        <Hero />
        <Projects />
        <Services />
        <Process />
        <About />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
