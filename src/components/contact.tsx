import { motion, useInView } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import { useRef } from "react";
import { contact, site } from "@/content";
import { ContactForm } from "@/components/contact-form";

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="contact"
      className="py-32 relative z-10 border-t border-border/50 bg-background/50 backdrop-blur-sm"
      ref={ref}
    >
      <div className="container mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[1px] w-12 bg-primary"></div>
            <span className="font-mono text-primary text-sm tracking-widest uppercase">
              {contact.eyebrow}
            </span>
            <div className="h-[1px] w-12 bg-primary"></div>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">
            {contact.heading}
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto font-light leading-relaxed">
            {contact.body}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-5xl mx-auto"
        >
          <div className="glass-panel p-1 rounded-2xl box-glow relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10 opacity-50 pointer-events-none"></div>

            <div className="bg-background rounded-xl p-8 md:p-12 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12">

              {/* Direct channels */}
              <div>
                <h3 className="font-mono text-xs text-primary uppercase tracking-widest mb-6">
                  Direct
                </h3>

                <ul className="space-y-5">
                  <li>
                    <a
                      href={`mailto:${site.email}`}
                      className="group flex items-start gap-4 text-foreground hover:text-primary transition-colors"
                    >
                      <span className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5 text-primary" />
                      </span>
                      <span>
                        <span className="block font-mono text-xs text-muted-foreground uppercase tracking-widest mb-1">
                          Email
                        </span>
                        <span className="font-mono text-sm break-all">{site.email}</span>
                      </span>
                    </a>
                  </li>

                  <li>
                    <a
                      href={`tel:${site.phone.replace(/\s+/g, "")}`}
                      className="group flex items-start gap-4 text-foreground hover:text-primary transition-colors"
                    >
                      <span className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                        <Phone className="w-5 h-5 text-primary" />
                      </span>
                      <span>
                        <span className="block font-mono text-xs text-muted-foreground uppercase tracking-widest mb-1">
                          Phone
                        </span>
                        <span className="font-mono text-sm">{site.phone}</span>
                      </span>
                    </a>
                  </li>

                  <li className="flex items-start gap-4 text-foreground">
                    <span className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-primary" />
                    </span>
                    <span>
                      <span className="block font-mono text-xs text-muted-foreground uppercase tracking-widest mb-1">
                        Where
                      </span>
                      <span className="font-mono text-sm">{site.location}</span>
                    </span>
                  </li>
                </ul>
              </div>

              {/* Form */}
              <div>
                <h3 className="font-mono text-xs text-primary uppercase tracking-widest mb-6">
                  Send a message
                </h3>
                <ContactForm />
              </div>

            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
