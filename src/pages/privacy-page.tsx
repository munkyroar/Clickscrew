import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { SpatialBackground } from "@/components/spatial-background";
import { FloatingOrbs } from "@/components/floating-orbs";
import { site } from "@/content";
import { Link } from "wouter";

// ============================================================================
// PRIVACY POLICY
//
// Legal text, so it lives here rather than in content.ts.
//
// IMPORTANT — two things to check before this goes live:
//   1. "Hosting" below does not name a provider. If you want to name one
//      (Vercel, Replit, wherever this ends up), edit that paragraph.
//   2. This build loads NO analytics script at all, which is what the
//      "Analytics" paragraph says. If you add analytics later, update it.
// ============================================================================

const LAST_UPDATED = "30 July 2026";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="text-xl md:text-2xl font-bold tracking-tight mb-4 text-foreground">
        {title}
      </h2>
      <div className="space-y-4 text-muted-foreground leading-relaxed font-light">
        {children}
      </div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <div className="relative min-h-[100dvh] w-full text-foreground flex flex-col">
      <SpatialBackground />
      <FloatingOrbs />
      <Nav />

      <main className="flex-1 pt-32 pb-24">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="h-[1px] w-12 bg-primary" />
              <span className="font-mono text-primary text-sm tracking-widest uppercase">
                Legal
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tighter mb-6">Privacy</h1>
            <p className="text-muted-foreground text-lg font-light leading-relaxed mb-16">
              The short version: we collect what you type into the contact form, and
              nothing else that identifies you. No advertising, no data sold, no
              tracking cookies.
            </p>

            <div className="glass-panel p-8 md:p-12">
              <Section title="Who we are">
                <p>
                  This site is run by {site.name} ({site.domain}). If you want anything
                  on this page explained, or want your data removed, email{" "}
                  <a
                    href={`mailto:${site.email}`}
                    className="text-primary hover:underline break-all"
                  >
                    {site.email}
                  </a>{" "}
                  and a human will answer.
                </p>
              </Section>

              <Section title="What we collect">
                <h3 className="font-mono text-sm text-foreground uppercase tracking-widest pt-2">
                  When you use the contact form
                </h3>
                <p>
                  We receive the name, email address, subject and message you type in.
                  That's it — we don't ask for anything else, and there are no hidden
                  fields. We use it to answer you and, if we end up working together, to
                  keep a record of what was discussed.
                </p>
                <p>
                  The form is delivered by{" "}
                  <a
                    href="https://formspree.io/legal/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    Formspree
                  </a>
                  , which processes the submission on our behalf and forwards it to our
                  inbox. Your message passes through their systems on the way to us.
                </p>

                <h3 className="font-mono text-sm text-foreground uppercase tracking-widest pt-4">
                  Analytics
                </h3>
                <p>
                  This site loads no analytics or tracking script of any kind. We don't
                  count you, profile you, or follow you between sites.
                </p>

                <h3 className="font-mono text-sm text-foreground uppercase tracking-widest pt-4">
                  Hosting
                </h3>
                <p>
                  Our host keeps standard server logs for security and reliability, as
                  every web host does. We don't use those logs to build a picture of
                  individual visitors.
                </p>

                <h3 className="font-mono text-sm text-foreground uppercase tracking-widest pt-4">
                  Fonts
                </h3>
                <p>
                  Typefaces are loaded from Google Fonts, which means Google's servers
                  see the request your browser makes for them.
                </p>
              </Section>

              <Section title="Cookies">
                <p>
                  This site sets no cookies. That's why there's no cookie banner —
                  there's nothing to consent to.
                </p>
              </Section>

              <Section title="How long we keep things">
                <p>
                  Contact form submissions are kept for as long as the enquiry is live,
                  and for up to two years afterwards in case you come back to us. Ask us
                  to delete your enquiry sooner and we will.
                </p>
              </Section>

              <Section title="Who else sees your data">
                <p>
                  Only the services above — Formspree to deliver the form, our host to
                  serve the site, Google to serve fonts. We don't sell data, we don't
                  share it with advertisers, and we don't pass it to anyone else unless
                  the law requires it.
                </p>
              </Section>

              <Section title="Your rights">
                <p>
                  You can ask us what we hold about you, ask for it to be corrected, or
                  ask for it to be deleted. Email us and we'll do it — no forms, no
                  process. If you're in the UK or EU, the GDPR gives you these rights
                  formally; we apply them to everyone regardless of where you are.
                </p>
              </Section>

              <Section title="Changes">
                <p>
                  If this policy changes materially we'll update the date below. We won't
                  quietly start collecting more than what's described here.
                </p>
              </Section>

              <p className="font-mono text-xs text-muted-foreground/60 tracking-widest uppercase">
                Last updated {LAST_UPDATED}
              </p>
            </div>

            <div className="mt-12">
              <Link href="/">
                <span className="group inline-flex items-center gap-2 px-6 py-3 font-mono font-bold text-sm glass-panel text-foreground hover:text-primary hover:border-primary/50 transition-colors cursor-pointer uppercase tracking-wider">
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                  Back to the site
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
