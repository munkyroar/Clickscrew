import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import type { Project } from "@/content";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

/**
 * The full write-up for a project, in a dialog. Content comes from the
 * `body` array in content.ts — one paragraph per entry.
 */
export function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  return (
    <Dialog open={Boolean(project)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        style={project ? ({ "--c": project.accent } as CSSProperties) : undefined}
        className="glass-panel-deep max-w-3xl border-[color:var(--c)]/30 p-0 gap-0 rounded-xl"
      >
        {project && (
          <>
            {/* Accent strip along the top */}
            <div
              className="h-1 w-full shrink-0 rounded-t-xl"
              style={{ background: project.accent }}
            />

            <div className="p-8 md:p-12">
              <DialogHeader className="text-left mb-8">
                <div className="flex flex-wrap items-center gap-2 mb-5">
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

                <DialogTitle className="text-3xl md:text-4xl font-bold font-mono tracking-tighter mb-2">
                  {project.title}
                </DialogTitle>
                <DialogDescription className="font-mono text-xs uppercase tracking-widest">
                  {project.client}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-5 text-muted-foreground leading-relaxed font-light">
                {project.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              {/* Stack */}
              <div className="mt-10 pt-8 border-t border-border/50">
                <h4 className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-4">
                  Built with
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-2.5 py-1 border"
                      style={{
                        color: project.accent,
                        borderColor: "color-mix(in srgb, var(--c) 30%, transparent)",
                        background: "color-mix(in srgb, var(--c) 8%, transparent)",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              {project.links.length > 0 && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {project.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 px-6 py-3 font-mono font-bold text-sm text-background transition-colors hover:bg-white"
                      style={{ background: project.accent }}
                    >
                      {link.label}
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
