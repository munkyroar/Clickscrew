import { motion, useMotionValue, useTransform } from "framer-motion";
import { ArrowRight, Cpu } from "lucide-react";
import React from "react";
import { Link } from "wouter";
import { hero, site } from "@/content";

const scrollLinks = [
  { label: "Work", id: "work" },
  { label: "Services", id: "services" },
  { label: "Process", id: "process" },
  { label: "About", id: "about" },
];

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

/**
 * Renders hero.headline, giving any [bracketed] word the accent gradient.
 */
function Headline({ text }: { text: string }) {
  const parts = text.split(/\[([^\]]+)\]/g);
  return (
    <>
      {parts.map((part, i) =>
        // Odd indices are the contents of the brackets.
        i % 2 === 1 ? (
          <span
            key={i}
            className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
          >
            {part}
          </span>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        )
      )}
    </>
  );
}

export function Hero() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - (rect.left + rect.width / 2));
    y.set(event.clientY - (rect.top + rect.height / 2));
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16">
      <div className="container mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

        {/* Text Content */}
        <div className="flex-1 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-primary font-mono text-xs md:text-sm tracking-widest mb-5 flex items-center justify-center lg:justify-start gap-2 uppercase">
              <Cpu className="w-4 h-4 shrink-0" />
              <span>{hero.eyebrow}</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="mb-6"
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-glow uppercase">
              {site.name}
            </h1>
            <p className="font-mono text-sm text-muted-foreground tracking-[0.25em] mt-2 uppercase">
              {site.tagline}
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-2xl md:text-3xl font-light tracking-tight mb-6 max-w-2xl mx-auto lg:mx-0 leading-snug"
          >
            <Headline text={hero.headline} />
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="text-base md:text-lg text-muted-foreground mb-10 max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed"
          >
            {hero.sub}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
          >
            <Link href={hero.ctaPrimary.href}>
              <span className="group relative inline-flex items-center justify-center px-8 py-4 font-mono font-bold text-sm text-background bg-primary hover:bg-white transition-colors rounded-none overflow-hidden box-glow shrink-0 cursor-pointer uppercase tracking-wider">
                <span className="relative z-10 flex items-center gap-2">
                  {hero.ctaPrimary.label}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </span>
            </Link>

            <Link href={hero.ctaSecondary.href}>
              <span className="group inline-flex items-center justify-center px-8 py-4 font-mono font-bold text-sm glass-panel text-foreground hover:text-primary hover:border-primary/50 transition-colors rounded-none cursor-pointer uppercase tracking-wider">
                {hero.ctaSecondary.label}
              </span>
            </Link>
          </motion.div>

          {/* Section jump bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.95 }}
            className="mt-8 flex justify-center lg:justify-start"
          >
            <div className="inline-flex items-center glass-panel rounded-none px-1 py-1 divide-x divide-border/60">
              {scrollLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="px-4 py-3 font-mono text-xs text-muted-foreground hover:text-primary uppercase tracking-widest transition-colors whitespace-nowrap"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* 3D Floating Terminal */}
        <div className="flex-1 w-full max-w-md perspective-1000 hidden md:block">
          <motion.div
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="w-full glass-panel rounded-xl p-1 relative box-glow"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-xl opacity-50 blur-xl" />

            <div className="bg-background rounded-lg overflow-hidden border border-border relative z-10">
              {/* Terminal Header */}
              <div className="bg-card px-4 py-2 flex items-center gap-2 border-b border-border">
                <div className="w-3 h-3 rounded-full bg-destructive/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="ml-2 font-mono text-xs text-muted-foreground">root@clickscrew:~</span>
              </div>

              {/* Terminal Body */}
              <div className="p-6 font-mono text-sm leading-relaxed h-[320px] flex flex-col">
                <div className="text-primary mb-2">$ ./clickscrew --status</div>
                <div className="text-foreground opacity-90 mb-6">
                  {">"} Establishing connection...<br />
                  {">"} Loading modules: [SOFTWARE, SUPPORT, AUTOMATION]<br />
                  {">"} All systems nominal.
                </div>

                <div className="text-primary mb-2">$ cat facts.txt</div>
                <div className="text-foreground opacity-90 space-y-1">
                  {hero.facts.map((fact) => (
                    <div key={fact}>
                      <span className="text-secondary">→</span> {fact}
                    </div>
                  ))}
                </div>
                <div className="mt-auto animate-pulse text-primary">_</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
      >
        <span className="font-mono text-xs tracking-[0.3em]">SCROLL</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent" />
      </motion.div>
    </section>
  );
}
