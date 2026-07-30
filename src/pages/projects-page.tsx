import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { SpatialBackground } from "@/components/spatial-background";
import { FloatingOrbs } from "@/components/floating-orbs";
import { ProjectGrid } from "@/components/project-grid";
import { sections } from "@/content";
import { Link } from "wouter";

export default function ProjectsPage() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });

  return (
    <div className="relative min-h-[100dvh] w-full text-foreground flex flex-col">
      <SpatialBackground />
      <FloatingOrbs />
      <Nav />

      <main className="flex-1 pt-32 pb-24">
        <div className="container mx-auto px-6">

          {/* Header */}
          <motion.div
            ref={headerRef}
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="mb-16"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="h-[1px] w-12 bg-primary" />
              <span className="font-mono text-primary text-sm tracking-widest uppercase">
                {sections.work.eyebrow}
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
              {sections.work.heading}
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl font-light leading-relaxed">
              {sections.work.sub}
            </p>
          </motion.div>

          <ProjectGrid />

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-20 text-center"
          >
            <p className="text-muted-foreground mb-6 font-light">
              Want something like this built for you?
            </p>
            <Link href="/contact">
              <span className="group inline-flex items-center gap-2 px-8 py-4 font-mono font-bold text-sm text-background bg-primary hover:bg-white transition-colors rounded-none box-glow cursor-pointer uppercase tracking-wider">
                Start a project
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </motion.div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
