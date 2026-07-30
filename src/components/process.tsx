import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { process } from "@/content";

export function Process() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="process" className="py-32 relative z-10" ref={ref}>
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
              {process.eyebrow}
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6">
            {process.heading}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl font-light leading-relaxed">
            {process.intro}
          </p>
        </motion.div>

        <div className="relative">
          {/* Connecting rail behind the steps */}
          <div className="hidden lg:block absolute top-[3.25rem] left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {process.steps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="glass-panel p-8 relative group overflow-hidden bracket-corners"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-full bg-background border border-primary/30 flex items-center justify-center mb-6 font-mono font-bold text-primary group-hover:box-glow transition-shadow">
                    {step.step}
                  </div>
                  <h3 className="font-mono font-bold text-lg tracking-wide uppercase mb-3 group-hover:text-primary transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {step.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
