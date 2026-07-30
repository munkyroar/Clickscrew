import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Terminal, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { site } from "@/content";

const navLinks = [
  { name: "Work", href: "/projects" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-4" : "py-6"
      }`}
    >
      <div className="container mx-auto px-6">
        <div
          className={`flex items-center justify-between rounded-2xl px-6 py-4 transition-all duration-300 ${
            scrolled ? "glass-panel box-glow" : "bg-transparent"
          }`}
        >
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center gap-2.5 cursor-pointer group">
              <Terminal className="h-6 w-6 text-primary group-hover:text-white transition-colors shrink-0" />
              <span className="flex flex-col leading-none">
                <span className="font-mono font-bold text-xl tracking-tighter text-glow uppercase">
                  {site.name}
                </span>
                <span className="hidden sm:block font-mono text-[0.6rem] text-muted-foreground tracking-[0.2em] uppercase mt-1">
                  {site.tagline}
                </span>
              </span>
            </div>
          </Link>

          {/* Desktop Nav — page links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const active = location === link.href;
              return (
                <Link key={link.name} href={link.href}>
                  <span
                    className={`text-sm font-mono transition-colors uppercase tracking-widest relative group cursor-pointer ${
                      active ? "text-primary" : "text-muted-foreground hover:text-primary"
                    }`}
                  >
                    {link.name}
                    <span
                      className={`absolute -bottom-2 left-0 h-0.5 bg-primary transition-all box-glow ${
                        active ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </span>
                </Link>
              );
            })}

            <Link href="/contact">
              <span className="font-mono text-xs uppercase tracking-widest px-5 py-3 glass-panel text-foreground hover:text-primary hover:border-primary/50 transition-colors cursor-pointer whitespace-nowrap">
                Start a project
              </span>
            </Link>
          </nav>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-muted-foreground hover:text-primary"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl flex flex-col justify-center items-center"
          >
            <button
              className="absolute top-8 right-8 text-muted-foreground hover:text-primary"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
            >
              <X className="h-8 w-8" />
            </button>
            <nav className="flex flex-col items-center gap-8">
              {navLinks.map((link) => (
                <Link key={link.name} href={link.href}>
                  <span
                    className="text-2xl font-mono text-foreground hover:text-primary transition-colors uppercase tracking-widest text-glow cursor-pointer"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </span>
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
