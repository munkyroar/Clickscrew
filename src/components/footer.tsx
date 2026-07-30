import { Mail, Phone, Terminal } from "lucide-react";
import { Link } from "wouter";
import { services, site } from "@/content";

const navigateLinks = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-border/40 bg-background/80 backdrop-blur-xl mt-auto">
      {/* Top glow line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/">
              <div className="flex items-center gap-2 cursor-pointer group mb-4 w-fit">
                <Terminal className="h-6 w-6 text-primary group-hover:text-white transition-colors" />
                <span className="font-mono font-bold text-xl tracking-tighter text-glow uppercase">
                  {site.name}
                </span>
              </div>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs font-light">
              {site.description}
            </p>

            {/* Direct contact */}
            <div className="mt-6 space-y-2 font-mono text-sm">
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors w-fit"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span className="break-all">{site.email}</span>
              </a>
              <a
                href={`tel:${site.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors w-fit"
              >
                <Phone className="w-4 h-4 shrink-0" />
                {site.phone}
              </a>
            </div>

            {/* Socials — populate site.socials in content.ts and they appear here. */}
            {site.socials.length > 0 && (
              <div className="flex items-center gap-3 mt-6">
                {site.socials.map(({ label, url }) => (
                  <a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 h-9 glass-panel flex items-center justify-center rounded-lg font-mono text-xs text-muted-foreground hover:text-primary hover:border-primary/50 transition-all"
                  >
                    {label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Services */}
          <div>
            <h4 className="font-mono text-xs text-primary tracking-widest uppercase mb-5">
              Services
            </h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.id}>
                  <Link href="/services">
                    <span className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                      {service.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigate */}
          <div>
            <h4 className="font-mono text-xs text-primary tracking-widest uppercase mb-5">
              Navigate
            </h4>
            <ul className="space-y-3">
              {navigateLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href}>
                    <span className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                      {label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-border/30 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-muted-foreground/60 text-center md:text-left">
            © {new Date().getFullYear()} {site.name}. {site.location}
          </p>
          <div className="flex items-center gap-5 font-mono text-xs">
            <Link href="/privacy">
              <span className="text-muted-foreground/60 hover:text-primary transition-colors cursor-pointer">
                Privacy
              </span>
            </Link>
            <span className="text-muted-foreground/40">{site.domain}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
