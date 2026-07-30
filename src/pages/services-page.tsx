import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { SpatialBackground } from "@/components/spatial-background";
import { FloatingOrbs } from "@/components/floating-orbs";
import { Process } from "@/components/process";
import { sections, services, type Service } from "@/content";
import { serviceAccents, serviceIcons } from "@/lib/accents";
import { Link } from "wouter";

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const accent = serviceAccents[service.accent];
  const Icon = serviceIcons[service.icon];

  return (
    <motion.div
      ref={ref}
      id={service.id}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15 }}
      className="glass-panel p-8 md:p-12 relative overflow-hidden group scroll-mt-32"
    >
      {/* Corner decorations */}
      <div className={`absolute top-0 left-0 w-3 h-3 border-t border-l opacity-0 group-hover:opacity-100 transition-opacity ${accent.border}`} />
      <div className={`absolute top-0 right-0 w-3 h-3 border-t border-r opacity-0 group-hover:opacity-100 transition-opacity ${accent.border}`} />
      <div className={`absolute bottom-0 left-0 w-3 h-3 border-b border-l opacity-0 group-hover:opacity-100 transition-opacity ${accent.border}`} />
      <div className={`absolute bottom-0 right-0 w-3 h-3 border-b border-r opacity-0 group-hover:opacity-100 transition-opacity ${accent.border}`} />

      {/* BG hover gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${accent.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

      <div className="relative z-10 flex flex-col lg:flex-row gap-10 lg:gap-16">
        {/* Left column */}
        <div className="flex-1">
          <span className={`font-mono text-xs tracking-widest uppercase mb-4 block ${accent.text}`}>
            {service.index} / {service.short}
          </span>

          <div className={`inline-block p-4 rounded-xl mb-6 border ${accent.chip}`}>
            <Icon className={`w-8 h-8 ${accent.text}`} />
          </div>

          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-5">{service.title}</h2>
          <p className="text-muted-foreground leading-relaxed mb-8 text-base max-w-xl">
            {service.blurb}
          </p>
        </div>

        {/* Right column — what's included */}
        <div className="flex-1 lg:max-w-sm">
          <h4 className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-5">
            What that covers
          </h4>
          <ul className="space-y-3">
            {service.points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm text-muted-foreground">
                <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${accent.text}`} />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

export default function ServicesPage() {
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
            className="mb-16"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="h-[1px] w-12 bg-primary" />
              <span className="font-mono text-primary text-sm tracking-widest uppercase">
                {sections.services.eyebrow}
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
              {sections.services.heading}
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl font-light leading-relaxed">
              {sections.services.sub}
            </p>
          </motion.div>

          {/* Service Cards */}
          <div className="space-y-8">
            {services.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>
        </div>

        {/* How an engagement goes */}
        <Process />

        <div className="container mx-auto px-6">
          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <p className="text-muted-foreground mb-6 font-light">
              Tell us what you need and you'll get a written scope and a real number.
            </p>
            <Link href="/contact">
              <span className="group inline-flex items-center gap-2 px-8 py-4 font-mono font-bold text-sm text-background bg-primary hover:bg-white transition-colors rounded-none box-glow cursor-pointer uppercase tracking-wider">
                Get an estimate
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
