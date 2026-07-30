import { Code2, ShieldCheck, Zap, type LucideIcon } from "lucide-react";
import type { Service } from "@/content";

/**
 * Maps the icon key set in content.ts onto an actual lucide icon, so the
 * content file stays free of imports.
 */
export const serviceIcons: Record<Service["icon"], LucideIcon> = {
  code: Code2,
  shield: ShieldCheck,
  zap: Zap,
};

type AccentClasses = {
  text: string;
  chip: string;
  gradient: string;
  hoverBorder: string;
  border: string;
};

/**
 * Class strings are written out in full rather than composed, so Tailwind's
 * scanner can see them.
 */
export const serviceAccents: Record<Service["accent"], AccentClasses> = {
  primary: {
    text: "text-primary",
    chip: "bg-primary/10 border-primary/20",
    gradient: "from-primary/20 to-primary/0",
    hoverBorder: "group-hover:border-primary/50",
    border: "border-primary/30",
  },
  secondary: {
    text: "text-secondary",
    chip: "bg-secondary/10 border-secondary/20",
    gradient: "from-secondary/20 to-secondary/0",
    hoverBorder: "group-hover:border-secondary/50",
    border: "border-secondary/30",
  },
  amber: {
    text: "text-amber-400",
    chip: "bg-amber-400/10 border-amber-400/20",
    gradient: "from-amber-400/20 to-amber-400/0",
    hoverBorder: "group-hover:border-amber-400/50",
    border: "border-amber-400/30",
  },
};
