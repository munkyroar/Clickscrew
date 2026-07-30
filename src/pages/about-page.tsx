import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { TerminalSquare, ArrowRight } from "lucide-react";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { SpatialBackground } from "@/components/spatial-background";
import { FloatingOrbs } from "@/components/floating-orbs";
import { about, site } from "@/content";
import { Link } from "wouter";

export default function AboutPage() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });

  return (
    <div className="relative min-h-[100dvh] w-full text-foreground flex flex-col">
      <SpatialBackground />
      <FloatingOrbs />
      <Nav />

      <main className="flex-1 pt-32 pb-24">
        <div className="container mx-auto px-6">

          {/* Page Header */}
          <motion.div
            ref={headerRef}
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="mb-20"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="h-[1px] w-12 bg-primary" />
              <span className="font-mono text-primary text-sm tracking-widest uppercase">
                {about.eyebrow}
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
              {about.heading}
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl font-light leading-relaxed">
              {site.description}
            </p>
          </motion.div>

          {/* Main content grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">

            {/* Story */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="space-y-6 text-muted-foreground leading-relaxed text-base font-light"
            >
              {about.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </motion.div>

            {/* Visual: spinning orb */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex justify-center lg:justify-end items-center"
            >
              <div className="relative w-full max-w-sm aspect-square">
                <div className="absolute inset-0 rounded-full border border-primary/20 animate-[spin_10s_linear_infinite]" />
                <div className="absolute inset-4 rounded-full border border-secondary/20 animate-[spin_15s_linear_infinite_reverse]" />
                <div className="absolute inset-12 rounded-full border border-primary/10 border-dashed animate-[spin_20s_linear_infinite]" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="glass-panel w-44 h-44 rounded-2xl flex items-center justify-center rotate-45 border-primary/30 box-glow overflow-hidden relative">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.2)_0,transparent_70%)]" />
                    <TerminalSquare className="w-14 h-14 text-primary -rotate-45" />
                  </div>
                </div>
                <div className="absolute top-10 left-10 w-2 h-2 bg-primary rounded-full box-glow animate-pulse" />
                <div className="absolute bottom-20 right-10 w-2 h-2 bg-secondary rounded-full box-glow animate-pulse delay-700" />
              </div>
            </motion.div>
          </div>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-panel p-8 md:p-10 grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
          >
            {about.stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-primary text-4xl font-bold font-mono tracking-tighter mb-2 text-glow">
                  {s.value}
                </div>
                <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest leading-relaxed">
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Principles */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <div className="flex items-center gap-4 mb-10">
              <div className="h-[1px] w-12 bg-primary" />
              <span className="font-mono text-primary text-sm tracking-widest uppercase">
                How we work
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {about.principles.map((p, i) => (
                <motion.div
                  key={p.num}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="glass-panel p-8 relative group overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-primary/50 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-primary/50 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="text-primary/30 font-mono text-5xl font-bold mb-4 tracking-tighter">
                    {p.num}
                  </div>
                  <h3 className="font-mono font-bold text-base tracking-wide mb-3 text-foreground group-hover:text-primary transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{p.body}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-20 text-center"
          >
            <p className="text-muted-foreground mb-6 font-light">Sounds like a fit?</p>
            <Link href="/contact">
              <span className="group inline-flex items-center gap-2 px-8 py-4 font-mono font-bold text-sm text-background bg-primary hover:bg-white transition-colors rounded-none box-glow cursor-pointer uppercase tracking-wider">
                Get in touch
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
