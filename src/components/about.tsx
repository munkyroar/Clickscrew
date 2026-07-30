import { motion, useInView } from "framer-motion";
import { TerminalSquare } from "lucide-react";
import { useRef } from "react";
import { about } from "@/content";

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-32 relative z-10" ref={ref}>
      <div className="container mx-auto px-6">

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">

          {/* Text Side */}
          <div className="flex-1 w-full">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="h-[1px] w-12 bg-primary"></div>
                <span className="font-mono text-primary text-sm tracking-widest uppercase">
                  {about.eyebrow}
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-8">
                {about.heading}
              </h2>

              <div className="space-y-6 text-lg text-muted-foreground font-light leading-relaxed">
                {about.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-8 font-mono">
                {about.stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="text-primary text-3xl font-bold mb-2 tracking-tighter text-glow">
                      {stat.value}
                    </div>
                    <div className="text-muted-foreground text-xs uppercase tracking-widest leading-relaxed">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Visual Side - Abstract Tech Graphic */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 w-full flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-md aspect-square">
              {/* Spinning/pulsing circles */}
              <div className="absolute inset-0 rounded-full border border-primary/20 animate-[spin_10s_linear_infinite]"></div>
              <div className="absolute inset-4 rounded-full border border-secondary/20 animate-[spin_15s_linear_infinite_reverse]"></div>
              <div className="absolute inset-12 rounded-full border border-primary/10 border-dashed animate-[spin_20s_linear_infinite]"></div>

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="glass-panel w-48 h-48 rounded-2xl flex items-center justify-center rotate-45 border-primary/30 box-glow overflow-hidden relative">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.2)_0,transparent_70%)]"></div>
                  <TerminalSquare className="w-16 h-16 text-primary -rotate-45" />
                </div>
              </div>

              {/* Floating tech bits */}
              <div className="absolute top-10 left-10 w-2 h-2 bg-primary rounded-full box-glow animate-pulse"></div>
              <div className="absolute bottom-20 right-10 w-2 h-2 bg-secondary rounded-full box-glow animate-pulse delay-700"></div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
