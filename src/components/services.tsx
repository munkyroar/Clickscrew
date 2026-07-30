import { motion, useInView } from "framer-motion";
import { Check } from "lucide-react";
import { useRef } from "react";
import React from "react";
import { sections, services } from "@/content";
import { serviceAccents, serviceIcons } from "@/lib/accents";

// Reusable 3D Tilt Card
function TiltCard({ children, className = "" }: { children: React.ReactNode, className?: string }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transition: "transform 0.1s ease-out" }}
      className={`glass-panel p-8 relative group overflow-hidden ${className}`}
    >
      {children}
    </div>
  );
}

export function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" as const }
    }
  };

  return (
    <section id="services" className="py-32 relative z-10" ref={ref}>
      <div className="container mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-24"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="h-[1px] w-12 bg-primary"></div>
            <span className="font-mono text-primary text-sm tracking-widest uppercase">
              {sections.services.eyebrow}
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6">
            {sections.services.heading}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl font-light leading-relaxed">
            {sections.services.sub}
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 perspective-1000"
        >
          {services.map((service) => {
            const Icon = serviceIcons[service.icon];
            const accent = serviceAccents[service.accent];

            return (
              <motion.div key={service.id} variants={itemVariants}>
                <TiltCard className={`h-full transition-colors duration-500 ${accent.hoverBorder}`}>
                  {/* Background Gradient Effect */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${accent.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                  <div className="relative z-10 flex flex-col h-full">
                    <div className="flex items-center justify-between mb-6">
                      <div className={`inline-block p-4 rounded-lg bg-background border transition-colors ${accent.chip}`}>
                        <Icon className={`w-8 h-8 ${accent.text}`} />
                      </div>
                      <span className={`font-mono text-3xl font-bold tracking-tighter opacity-30 ${accent.text}`}>
                        {service.index}
                      </span>
                    </div>

                    <p className={`font-mono text-xs tracking-[0.25em] uppercase mb-2 ${accent.text}`}>
                      {service.short}
                    </p>
                    <h3 className="text-xl font-bold mb-4 tracking-tight">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {service.blurb}
                    </p>

                    <ul className="space-y-2 mt-auto">
                      {service.points.map((point) => (
                        <li key={point} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                          <Check className={`w-4 h-4 mt-0.5 shrink-0 ${accent.text}`} />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech styling corner pieces */}
                  <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-primary/50 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-primary/50 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-primary/50 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-primary/50 opacity-0 group-hover:opacity-100 transition-opacity" />
                </TiltCard>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
