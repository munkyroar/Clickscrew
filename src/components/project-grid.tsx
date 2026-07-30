import { useState } from "react";
import { projects, type Project } from "@/content";
import { ProjectCard } from "@/components/project-card";
import { ProjectModal } from "@/components/project-modal";

/**
 * The project grid plus its detail modal. Featured projects take the full
 * width; the rest sit three-across, which gives the big / three small / big
 * arrangement for the current set.
 */
export function ProjectGrid() {
  const [open, setOpen] = useState<Project | null>(null);
  const visible = projects.filter((p) => !p.hidden);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-6 gap-6 lg:gap-8">
        {visible.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            onOpen={setOpen}
          />
        ))}
      </div>

      <ProjectModal project={open} onClose={() => setOpen(null)} />
    </>
  );
}
