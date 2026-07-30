import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Phone, MapPin, MessageSquare, Clock, Receipt } from "lucide-react";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { SpatialBackground } from "@/components/spatial-background";
import { FloatingOrbs } from "@/components/floating-orbs";
import { ContactForm } from "@/components/contact-form";
import { contact, site } from "@/content";

const channels = [
  {
    icon: Mail,
    title: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
  },
  {
    icon: Phone,
    title: "Phone",
    value: site.phone,
    href: `tel:${site.phone.replace(/\s+/g, "")}`,
  },
  {
    icon: MapPin,
    title: "Where",
    value: site.location,
    href: null,
  },
];

export default function ContactPage() {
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
                {contact.eyebrow}
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
              {contact.heading}
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl font-light leading-relaxed">
              {contact.body}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">

            {/* Left: form */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="glass-panel p-8 md:p-10 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-primary/50" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-primary/50" />
              <h2 className="font-mono text-xs text-primary uppercase tracking-widest mb-6">
                Send a message
              </h2>
              <ContactForm />
            </motion.div>

            {/* Right: channels + FAQ */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="space-y-6"
            >
              {/* Direct channels */}
              <div className="glass-panel p-8">
                <h2 className="font-mono text-xs text-primary uppercase tracking-widest mb-6">
                  Or go direct
                </h2>
                <ul className="space-y-5">
                  {channels.map((ch) => {
                    const inner = (
                      <>
                        <span className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                          <ch.icon className="w-5 h-5 text-primary" />
                        </span>
                        <span>
                          <span className="block font-mono text-xs text-muted-foreground uppercase tracking-widest mb-1">
                            {ch.title}
                          </span>
                          <span className="font-mono text-sm break-all">{ch.value}</span>
                        </span>
                      </>
                    );

                    return (
                      <li key={ch.title}>
                        {ch.href ? (
                          <a
                            href={ch.href}
                            className="flex items-start gap-4 text-foreground hover:text-primary transition-colors"
                          >
                            {inner}
                          </a>
                        ) : (
                          <span className="flex items-start gap-4 text-foreground">{inner}</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Info cards */}
              <div className="grid grid-cols-2 gap-4">
                <div className="glass-panel p-5 flex items-start gap-3">
                  <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-1">
                      Response
                    </div>
                    <div className="font-mono text-sm text-foreground">Under 3 hours</div>
                  </div>
                </div>
                <div className="glass-panel p-5 flex items-start gap-3">
                  <Receipt className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-1">
                      Estimates
                    </div>
                    <div className="font-mono text-sm text-foreground">Free</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* FAQ */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <MessageSquare className="w-5 h-5 text-primary" />
              <h2 className="font-mono text-sm text-primary uppercase tracking-widest">
                Common questions
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {contact.faqs.map((faq, i) => (
                <motion.div
                  key={faq.q}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                  className="glass-panel p-6 group hover:border-primary/30 transition-colors"
                >
                  <h3 className="font-mono text-sm font-bold mb-2 group-hover:text-primary transition-colors">
                    {faq.q}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{faq.a}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
