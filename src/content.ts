/* ==========================================================================
   CLICKSCREW — SITE CONTENT
   --------------------------------------------------------------------------
   This is the only file you need to touch to change the site's words.
   Every heading, paragraph, project and service on the site is read from here.

   RULES OF THUMB
     • Text goes in "quotes". Keep the quotes.
     • Items in a list are separated by commas. No comma after the LAST one.
     • To hide a project, set "hidden: true" on it — no need to delete it.
     • Wrap a word in [brackets] in the hero headline to give it the accent
       gradient.
   ========================================================================== */

export type ProjectLink = { label: string; url: string };

export type Project = {
  /** Unique, lowercase, no spaces. */
  id: string;
  title: string;
  /** Who it was for — or "Internal" / "Personal". */
  client: string;
  year: string;
  /** Short category shown on the card badge. */
  kind: string;
  /** ONE sentence. Shows on the card. Keep it tight. */
  summary: string;
  /** The full story. Each string is a paragraph. Shown in the detail view. */
  body: string[];
  /** 3–6 short labels. */
  tags: string[];
  stack: string[];
  links: ProjectLink[];
  /** Any CSS colour. Drives the card's glow and accents. */
  accent: string;
  /** true = large card at the top of the grid. */
  featured?: boolean;
  /** true = keep it in this file but don't show it on the site. */
  hidden?: boolean;
};

export type Service = {
  id: string;
  index: string;
  /** Short label used on the compact home-page card. */
  short: string;
  title: string;
  blurb: string;
  points: string[];
  /** Key into the icon map in services.tsx — "code" | "shield" | "zap". */
  icon: 'code' | 'shield' | 'zap';
  /** Which theme colour this service uses. */
  accent: 'primary' | 'secondary' | 'amber';
};

/* ------------------------------------------------------------------ SITE -- */
export const site = {
  name: 'Clickscrew',
  tagline: 'IT, engineered',
  domain: 'theclickscrew.com',
  email: 'theclickscrew90@gmail.com',
  phone: '+92 337 1402275',
  location: 'Remote worldwide · based in Pakistan',
  description:
    'Clickscrew builds custom software, keeps IT running, and automates the ' +
    'work nobody should be doing by hand. Every project quoted on its own.',
  /** Nothing here yet — add them and they appear in the footer and contact page.
   *  Format: { label: "GitHub", url: "https://github.com/…" } */
  socials: [] as ProjectLink[],
};

/* ------------------------------------------------------------------ HERO -- */
export const hero = {
  eyebrow: 'Software · Support · Automation',
  /** [Brackets] mark the word that gets the accent gradient. */
  headline: 'We turn brittle IT into [infrastructure] you stop thinking about.',
  sub:
    'Clickscrew builds the software, runs the systems underneath it, and ' +
    'automates the parts of your business still held together by copy-paste. ' +
    'Remote for clients anywhere, on-site for the ones nearby.',
  ctaPrimary: { label: 'Get an estimate', href: '/contact' },
  ctaSecondary: { label: 'See the work', href: '/projects' },
  /** Facts shown in the hero terminal panel. */
  facts: [
    'Running since 2023',
    'Quoted per project',
    'Reply within 3 hours',
    'Remote worldwide',
  ],
};

/* --------------------------------------------------------- SECTION COPY -- */
export const sections = {
  work: {
    eyebrow: '01 — Selected work',
    heading: 'Things we built, and what they replaced',
    sub: 'Open any card for the full story.',
  },
  services: {
    eyebrow: '02 — What we do',
    heading: 'Three things, done to the same standard',
    sub:
      'No fixed packages and no price list — every job is scoped and quoted ' +
      "on its own. Tell us what you need and you'll get a real number.",
  },
};

/* -------------------------------------------------------------- SERVICES -- */
export const services: Service[] = [
  {
    id: 'build',
    index: '01',
    short: 'BUILD',
    title: 'Custom software & web apps',
    blurb:
      'Internal tools, client portals, dashboards, integrations — built ' +
      'properly, documented, and handed over with the keys.',
    points: [
      'Web apps & client portals',
      'Mobile apps, Android-first',
      'Dashboards and reporting',
      'API & third-party integrations',
    ],
    icon: 'code',
    accent: 'primary',
  },
  {
    id: 'run',
    index: '02',
    short: 'RUN',
    title: 'IT support & managed services',
    blurb:
      'The unglamorous layer that decides whether your week goes well. ' +
      'Monitored, patched, backed up, and answered by a human.',
    points: [
      'Helpdesk with a stated response time',
      'Network, device & account setup',
      'Backup, recovery & continuity',
      'Security hardening and reviews',
    ],
    icon: 'shield',
    accent: 'secondary',
  },
  {
    id: 'automate',
    index: '03',
    short: 'AUTOMATE',
    title: 'Automation & AI integration',
    blurb:
      'We find the repeated manual step, delete it, and give you back the ' +
      'hours — with AI only where it genuinely earns its place.',
    points: [
      'Workflow & process automation',
      'Document and data pipelines',
      'AI features inside your own tools',
      'Scripting & scheduled jobs',
    ],
    icon: 'zap',
    accent: 'amber',
  },
];

/* -------------------------------------------------------------- PROJECTS -- */
export const projects: Project[] = [
  {
    id: 'audit-platform',
    title: 'AI Financial Audit Platform',
    client: 'Project funding agency — built to brief',
    year: '2026',
    kind: 'Audit platform',
    summary:
      "Reads grant reports the way an auditor would, flags what doesn't add " +
      'up, and links every finding straight back to the page it came from.',
    body: [
      'A funding agency receives quarterly financial reports from the projects ' +
        'it funds — spreadsheets, scanned invoices, budget lines. Auditors read ' +
        'them by hand. That catches the obvious problems and misses the ones ' +
        'that matter: an invoice submitted twice a quarter apart, a purchase ' +
        'split into three to sit under an approval threshold, a vendor that only ' +
        'ever appears alongside one other vendor. None of those look wrong on ' +
        "their own page. You'd have to hold the whole portfolio in your head.",
      'The platform ingests the Excel and PDF submissions, then runs two ' +
        'passes over them. First, twelve compliance rules — eligibility, ' +
        'budget ceilings, submission windows, cash limits — all defined in a ' +
        'config file so an auditor can change a threshold without a developer. ' +
        'Then six independent anomaly detectors: duplicate matching, Benford’s ' +
        'law, an isolation forest for outliers, split-purchase detection, ' +
        'round-number bias, and vendor network analysis.',
      'Everything is scored into a 0–100 risk band and queued for a human. ' +
        'The part that makes it usable is the explainability: every flag carries ' +
        'its reasoning, its evidence, and a link to the exact source document, ' +
        'so an auditor verifies rather than trusts. It drafts the findings ' +
        'letter too — and marks it a draft, because signing off on someone’s ' +
        'funding is not a decision to hand to software.',
      'Measured against ground truth on a synthetic portfolio of ~50 projects ' +
        'with 118 planted anomalies, it found all 118 and raised 22 false ' +
        'positives — 100% recall at 85% precision. Deliberately tuned that way: ' +
        'in audit, a missed problem costs far more than one extra thing to ' +
        'check. Synthetic data throughout; no real grantee data was used.',
    ],
    tags: ['Audit tech', 'Anomaly detection', 'Explainable output', 'Python'],
    stack: ['Python', 'FastAPI', 'SQLite', 'scikit-learn', 'pandas', 'pdfplumber'],
    links: [],
    accent: '#ff5ea8',
    featured: true,
  },
  {
    id: 'edushare',
    title: 'EduShare',
    client: 'University students',
    year: '2026',
    kind: 'Web platform',
    summary:
      "Course material was trapped in a dozen WhatsApp groups. Now it's one " +
      'library, organised by professor, that students actually contribute to.',
    body: [
      'Every university runs on the same broken system: a senior shares last ' +
        "year's notes in a group chat, it scrolls away in a week, and next " +
        'semester everyone starts from nothing. Material for the same course ' +
        'under a different professor may as well not exist — nobody can find it, ' +
        'so nobody looks.',
      'EduShare gives that material somewhere permanent to live. Resources are ' +
        "filed by university, then course, then subject, so they're exactly where " +
        "you'd expect to find them. Students drag in PDFs, slides and notes, or " +
        "paste video links, and every upload carries the contributor's name.",
      'Two things make people actually use it. AI summaries and Q&A sit on top ' +
        'of any document, so a 60-page lecture PDF becomes something you can ' +
        'interrogate in seconds. And a credit system rewards uploading rather ' +
        'than lurking — teachers get analytics on who is contributing and can ' +
        'grant extra marks for it, which turns a good intention into a habit.',
      "It's free, ad-free and needs no institutional sign-off — a uni email is " +
        'the only requirement to join.',
    ],
    tags: ['Web platform', 'EdTech', 'AI features', 'Community'],
    stack: ['React', 'Vite', 'Vercel'],
    links: [{ label: 'Visit EduShare', url: 'https://edushare-wine.vercel.app/' }],
    accent: '#45e6ff',
  },
  {
    id: 'owed',
    title: 'Owed',
    client: 'Anyone with a card',
    year: '2026',
    kind: 'Web app',
    summary:
      'Works out what those unexplained card charges actually are — and ' +
      'chases the refunds you were promised and never got.',
    body: [
      'This one started as a personal irritation: charges landing on a card ' +
        "every month that couldn't be matched to anything. Some were forgotten " +
        'subscriptions. Some were refunds that had been promised and quietly ' +
        'never arrived. Both are money leaving, and neither shows up anywhere ' +
        'that makes it obvious.',
      'Owed puts both on one screen. Subscriptions are listed with what they ' +
        "cost monthly and annually, and anything you've stopped opening gets " +
        "flagged with how much it's costing to keep ignoring it. Refunds are " +
        'tracked as claims that move through pending, promised, escalated and ' +
        "resolved — so a shop that said 'five working days' three weeks ago " +
        'turns into something visible instead of something forgotten.',
      "Built with no framework and no build step: it's plain JavaScript, and " +
        "your data stays on your own device rather than on someone's server.",
    ],
    tags: ['Web app', 'Personal finance', 'Local-first'],
    stack: ['JavaScript', 'No build step', 'Local-first storage'],
    links: [{ label: 'Try Owed', url: 'https://owed-seven.vercel.app/' }],
    accent: '#5cf2a8',
  },
  {
    id: 'garagetracker',
    title: 'GarageTracker',
    client: 'Car owners',
    year: '2026',
    kind: 'Mobile app',
    summary:
      "Car maintenance you don't have to remember — every service logged, " +
      "and the next one flagged before it's overdue.",
    body: [
      'Nobody remembers when they last changed the oil. You remember roughly, ' +
        'which is how a service that should happen every six months quietly ' +
        'becomes every eleven — and how you end up paying for the difference.',
      'GarageTracker keeps the log for you: what work was done, when, where, ' +
        "and what it cost. That history is the useful part — it tells you what's " +
        'due next, and it’s worth real money when you come to sell the car and ' +
        'can actually prove how it was looked after.',
      "It also walks owners through the jobs that don't need a workshop. Not " +
        'every warning light is a garage visit, and knowing which is which is ' +
        'the difference between a five-minute fix and an afternoon and a bill.',
    ],
    tags: ['Android', 'Mobile app', 'Consumer'],
    stack: ['Android'],
    links: [],
    accent: '#ff7a5c',
  },
  {
    id: 'unipulse',
    title: 'UniPulse',
    client: 'University students',
    year: '2025',
    kind: 'Mobile app',
    summary:
      'Checks in after every class and asks what you just got assigned, so ' +
      'nothing reaches its deadline unnoticed.',
    body: [
      "University work doesn't arrive in one place. A quiz gets announced at " +
        'the end of a lecture, an assignment goes up on a portal, a deadline ' +
        'moves in a group chat. Every student has had the moment of finding out ' +
        "about something the night before it's due.",
      'UniPulse works off your timetable. It knows when each class ends, and ' +
        'it asks — right then, while you still remember — whether anything new ' +
        'was set, and how urgent it is. Capturing it takes seconds, at the one ' +
        'moment you actually have the information.',
      "From there it's a priority-ordered picture of the week ahead, with " +
        'reminders timed to leave enough room to prepare rather than pulling an ' +
        'all-nighter.',
    ],
    tags: ['Android', 'Mobile app', 'EdTech'],
    stack: ['Android', 'Java'],
    links: [],
    accent: '#ffc857',
    featured: true,
  },
];

/* --------------------------------------------------------------- PROCESS -- */
export const process = {
  eyebrow: '03 — Process',
  heading: 'How an engagement actually goes',
  intro:
    'No discovery theatre, no forty-page deck. Four steps, and you can stop ' +
    'after any of them.',
  steps: [
    {
      step: '01',
      title: 'Talk',
      text:
        'A free call to work out what you actually need. No commitment ' +
        'and no sales sequence afterwards.',
    },
    {
      step: '02',
      title: 'Estimate',
      text:
        'A written scope and a price. Every job is quoted on its own — ' +
        "if we can't estimate it confidently, we say so instead of padding.",
    },
    {
      step: '03',
      title: 'Build',
      text:
        'Short cycles, working software you can click every week. No ' +
        'six-week silences.',
    },
    {
      step: '04',
      title: 'Hand over',
      text:
        'Documentation, credentials and a walkthrough. Ongoing support ' +
        'if you want it — never a lock-in.',
    },
  ],
};

/* ----------------------------------------------------------------- ABOUT -- */
export const about = {
  eyebrow: '04 — About',
  heading: 'Small, and straight with you',
  body: [
    'Clickscrew has been running since 2023 and is deliberately small. The ' +
      'person who scopes your project is the person who builds it, so nothing ' +
      'gets handed down after the contract is signed or lost in translation.',
    'We work remotely with clients anywhere and in person with the ones ' +
      'nearby. There’s no price list and no packages: tell us what you need, ' +
      'and you’ll get a written scope and a real number back — not a bracket ' +
      'you have to squeeze yourself into.',
  ],
  stats: [
    { value: '3+', label: 'Years in business' },
    { value: '15+', label: 'Projects delivered' },
    { value: '< 3h', label: 'Median first response' },
    { value: 'Free', label: 'Scoping call & estimate' },
  ],
  /** Shown as the four cards on the About page. */
  principles: [
    {
      num: '01',
      title: 'One person, start to finish',
      body:
        'The person who scopes your project is the person who builds it. ' +
        'Nothing gets handed down after the contract is signed, and nothing ' +
        'gets lost in translation between a salesperson and a developer.',
    },
    {
      num: '02',
      title: 'A real number, in writing',
      body:
        'No price list and no packages. Every job is scoped and quoted on its ' +
        "own — and if we can't estimate something confidently, we say so " +
        'instead of padding the number to cover ourselves.',
    },
    {
      num: '03',
      title: 'Remote anywhere, on-site nearby',
      body:
        'Most of the work is async, so time zones rarely matter. For clients ' +
        'close enough to visit, we turn up in person — the two are priced the ' +
        'same way.',
    },
    {
      num: '04',
      title: 'Handover, never lock-in',
      body:
        'You finish with documentation, credentials and a walkthrough. ' +
        'Ongoing support is there if you want it, but the work is yours — ' +
        'including the freedom to take it to someone else.',
    },
  ],
};

/* --------------------------------------------------------------- CONTACT -- */
export const contact = {
  eyebrow: '05 — Contact',
  heading: "Tell us what's broken",
  body:
    'Or what you want built. A paragraph is plenty — you’ll get questions ' +
    'and an estimate back, not a sales sequence.',
  /** Live Formspree endpoint. Submissions land in the Clickscrew inbox.
   *  Empty this string and the form falls back to opening the visitor's
   *  email app instead. */
  endpoint: 'https://formspree.io/f/mdaqjzgy',
  subjects: [
    'Build something',
    'IT support / managed services',
    'Automation or AI',
    'Something else',
  ],
  note:
    'Every project is quoted on its own. Estimates are free, usually back ' +
    'within a working day.',
  faqs: [
    {
      q: 'How quickly do you respond?',
      a:
        'Median first response is under three hours, and you will hear back ' +
        'within one working day at the outside. If something is urgent, say so ' +
        'in the message.',
    },
    {
      q: 'What should I put in the message?',
      a:
        'What you need and roughly when. A paragraph is plenty — you will get ' +
        'questions back rather than a proposal template.',
    },
    {
      q: 'What does it cost?',
      a:
        'There is no price list and there are no packages. Every job is scoped ' +
        'and quoted on its own, in writing. The scoping call and the estimate ' +
        'are free.',
    },
    {
      q: 'Do you work with clients outside Pakistan?',
      a:
        'Yes — remote for clients anywhere, and on-site for the ones nearby. ' +
        'Most work is async, so time zones rarely matter.',
    },
    {
      q: 'What happens after the build?',
      a:
        'You get documentation, credentials and a walkthrough. Ongoing support ' +
        'is available if you want it, but it is never a lock-in — the work is ' +
        'yours to take elsewhere.',
    },
  ],
};
