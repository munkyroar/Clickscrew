import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { sections } from "@/content";
import { ProjectGrid } from "@/components/project-grid";

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="work" className="py-32 relative z-10" ref={ref}>
      <div className="container mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-20"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="h-[1px] w-12 bg-primary"></div>
            <span className="font-mono text-primary text-sm tracking-widest uppercase">
              {sections.work.eyebrow}
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6">
            {sections.work.heading}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl font-light leading-relaxed">
            {sections.work.sub}
          </p>
        </motion.div>

        <ProjectGrid />

      </div>
    </section>
  );
}
