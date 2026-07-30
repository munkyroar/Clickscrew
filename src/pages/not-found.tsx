import { motion } from 'framer-motion';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import { Link } from 'wouter';
import { Nav } from '@/components/nav';
import { Footer } from '@/components/footer';
import { SpatialBackground } from '@/components/spatial-background';
import { FloatingOrbs } from '@/components/floating-orbs';
import { site } from '@/content';

export default function NotFound() {
  return (
    <div className="relative min-h-[100dvh] w-full text-foreground flex flex-col">
      <SpatialBackground />
      <FloatingOrbs />
      <Nav />

      <main className="flex-1 flex items-center justify-center pt-32 pb-24">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-xl mx-auto text-center"
          >
            <div className="flex items-center justify-center gap-3 mb-6 text-primary font-mono text-sm tracking-widest uppercase">
              <AlertCircle className="w-4 h-4" />
              <span>Dead link</span>
            </div>

            <h1 className="text-7xl md:text-9xl font-bold font-mono tracking-tighter mb-6 text-glow">
              404
            </h1>

            <p className="text-muted-foreground text-lg font-light leading-relaxed mb-10">
              That page isn't here. It may have moved, or the link may have been
              wrong to begin with. Either way — the rest of the site still works.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/">
                <span className="group inline-flex items-center gap-2 px-8 py-4 font-mono font-bold text-sm text-background bg-primary hover:bg-white transition-colors rounded-none box-glow cursor-pointer uppercase tracking-wider">
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                  Back home
                </span>
              </Link>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 px-8 py-4 font-mono font-bold text-sm glass-panel text-foreground hover:text-primary hover:border-primary/50 transition-colors rounded-none uppercase tracking-wider"
              >
                Report it
              </a>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
