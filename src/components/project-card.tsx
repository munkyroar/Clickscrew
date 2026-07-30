import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef, type CSSProperties } from "react";
import type { Project } from "@/content";

/**
 * One project tile. `accent` from content.ts is passed through as a CSS
 * custom property so each card glows in its own colour without needing a
 * Tailwind class per project.
 */
export function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: (project: Project) => void;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const big = Boolean(project.featured);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: (index % 3) * 0.1 }}
      style={{ "--c": project.accent } as CSSProperties}
      className={`group ${big ? "md:col-span-6" : "md:col-span-2"}`}
    >
      <button
        type="button"
        onClick={() => onOpen(project)}
        aria-label={`${project.title} — read the full story`}
        className="glass-panel w-full text-left p-8 md:p-10 h-full flex flex-col relative overflow-hidden transition-all duration-500 cursor-pointer hover:border-[color:var(--c)]/50 hover:shadow-[0_0_30px_-5px_var(--c)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--c)]"
      >
        {/* Decorative background grid lines */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:4rem_4rem]" />

        {/* Accent wash on hover */}
        <div
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background:
              "radial-gradient(120% 120% at 100% 0%, color-mix(in srgb, var(--c) 14%, transparent) 0%, transparent 60%)",
          }}
        />

        <div className="relative z-10 flex flex-col h-full w-full">
          <div className="flex justify-between items-start gap-4 mb-6">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="px-3 py-1 text-xs font-mono border rounded-full"
                style={{
                  color: project.accent,
                  borderColor: "color-mix(in srgb, var(--c) 35%, transparent)",
                  background: "color-mix(in srgb, var(--c) 10%, transparent)",
                }}
              >
                {project.kind}
              </span>
              <span className="px-3 py-1 text-xs font-mono border border-border bg-background/50 text-muted-foreground rounded-full">
                {project.year}
              </span>
            </div>
            <span className="text-muted-foreground group-hover:text-[color:var(--c)] transition-colors p-2 rounded-full shrink-0">
              <ArrowUpRight className="w-5 h-5" />
            </span>
          </div>

          <h3
            className={`font-bold font-mono tracking-tight mb-2 transition-colors group-hover:text-[color:var(--c)] ${
              big ? "text-2xl md:text-3xl" : "text-xl"
            }`}
          >
            {project.title}
          </h3>

          <p className="font-mono text-xs text-muted-foreground/70 mb-5 uppercase tracking-widest">
            {project.client}
          </p>

          <p
            className={`text-muted-foreground mb-8 flex-grow leading-relaxed ${
              big ? "text-base max-w-2xl" : "text-sm"
            }`}
          >
            {project.summary}
          </p>

          <div className="flex flex-wrap gap-2 mt-auto">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-mono text-muted-foreground bg-muted/40 px-2 py-1 border border-border/60"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom accent bar — lights up on hover */}
        <div
          className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-500"
          style={{ background: project.accent }}
        />
      </button>
    </motion.div>
  );
}
