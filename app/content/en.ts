// Every word on the landing page. A pt-BR or es page is a copy of this file with the
// same shape, translated. Facts here are checked against the app (../cvsapiens):
// plans in subscription.constants.ts, job-match wording in messages/en.json,
// template checks in utils/pdf/parseability, document strings in utils/document-locale.ts.
// Keep them in step when the app changes.

import type { Content } from "./types";

export type { Content } from "./types";

export const APP_URLS = {
  builder: "https://app.cvsapiens.com/builder",
  signUp: "https://app.cvsapiens.com/auth/signup",
  logIn: "https://app.cvsapiens.com/auth/signin",
  terms: "https://app.cvsapiens.com/terms",
  privacy: "https://app.cvsapiens.com/privacy",
} as const;

export const content: Content = {
  meta: {
    title: "CV Sapiens | Create your resume free and tailor it to every job",
    description:
      "Build your resume free with no account, then paste a job description to tailor it in the job's own words. 22 templates, free PDF download, no card needed.",
    ogImageAlt:
      "CV Sapiens — Paste the job. Get your resume tailored to it. 22 ATS-tested templates and free PDF download.",
  },

  nav: {
    skip: "Skip to content",
    mainLabel: "Main",
    languageLabel: "Language",
    items: {
      templates: "Templates",
      examples: "Examples",
      jobMatch: "Job match",
      blog: "Blog",
      pricing: "Pricing",
    },
    links: [
      { label: "How it works", href: "#how-it-works" },
      { label: "Templates", href: "#templates" },
      { label: "Pricing", href: "#pricing" },
      { label: "FAQ", href: "#faq" },
    ],
    logIn: "Log in",
    createResume: "Create resume",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    home: "CV Sapiens home",
  },

  hero: {
    title: "Paste the job. Get your resume tailored to it.",
    lead: "Build your resume free with no account, then paste any posting to tailor it in the job's own words.",
    primary: "Create your resume",
    secondary: "See how it works",
    trustLabel: "Included free",
    trust: ["No account needed", "22 templates", "Free PDF download"],
  },

  // Kept for the legacy SVG progress scene (kit-scene.tsx).
  example: {
    scene: {
      label: "The application kit being made from the sample posting",
      steps: [
        "Tailoring your resume to the job",
        "Writing the cover letter",
        "Adding the application to your board",
      ],
      done: "Kit ready: resume, cover letter and a card on your board",
      replay: "Play again",
      applied: "Applied",
      company: "Fieldnote",
    },
  },

  // The hero's demo film: the real app, recorded with the sample posting.
  demo: {
    label:
      "Product demo, 40 seconds: a job posting is pasted into CV Sapiens and becomes a tailored resume, a cover letter, a card on the board and interview prep",
    watch: "Watch demo",
    length: "0:40",
    pause: "Pause the demo",
    play: "Play the demo",
    mute: "Mute",
    unmute: "Unmute",
    captions: "English",
  },

  howItWorks: {
    title: "One posting in. A tailored resume out.",
    lead: "Start from your free base resume, then tailor a copy in three steps.",
    steps: [
      {
        title: "Paste the job description",
        body: "CV Sapiens reads what the role asks for — titles, tools and requirements.",
      },
      {
        title: "Keep the changes that are true",
        body: "Each suggestion uses the job's own words. Nothing changes until you say yes.",
      },
      {
        title: "Download in any template",
        body: "Export as PDF or Word. Your original base resume stays untouched.",
      },
    ],
    paste: {
      label: "Job description",
      text: "Customer Success Manager, Fieldnote (Remote). What you'll need: 3+ years in customer success, onboarding new customers, HubSpot or Salesforce, renewals and upsells…",
      counts: "161 words pasted",
    },
    suggestion: {
      where: "Employment · Bookwell",
      before: "Helped new clients get started with the platform.",
      after: "Ran customer onboarding for 40+ new accounts a quarter.",
      why: "Matches “onboarding new customers” using facts already in your summary.",
      keep: "Keep",
      skip: "Skip",
      undo: "Undo",
      kept: "Kept",
      skipped: "Skipped",
      matchLabel: "Job match",
      matchOf: "of 6 required shown",
      groupLabel: "Suggested change",
    },
    download: {
      label: "Tailored copy",
      file: "Rachel-Morgan-Fieldnote.pdf",
      formats: ["PDF", "DOCX", "TXT"],
    },
  },

  // Real pages from the app's templates (public/showcase).
  showcase: {
    title: "A resume that looks the part.",
    lead: "22 templates tested so hiring software reads back every word. Customise colours, fonts and spacing.",
    points: [
      "22 templates, classic to bold",
      "PDF & Word, under 2.5 MB",
      "All 22 free — no account to start",
    ],
    primary: "Create your resume",
    browseAll: "Browse all 22 templates",
    sample: "Download sample PDF",
    switcherLabel: "Preview resume templates",
    showTemplatePrefix: "Show template:",
    templates: [
      {
        id: "slant",
        name: "Slant",
        tag: "Navy professional",
        src: "/showcase/rachel-morgan-slant-navy.png",
        width: 1800,
        height: 2546,
        alt: "Rachel Morgan's one-page resume for Customer Success Manager in the Slant template with a navy header",
      },
      {
        id: "poster",
        name: "Poster",
        tag: "Bold editorial",
        src: "/showcase/rachel-morgan-poster.png",
        width: 1800,
        height: 2546,
        alt: "Rachel Morgan's one-page resume for Customer Success Manager in the Poster template",
      },
    ],
    pdf: "/showcase/rachel-morgan-slant-navy.pdf",
    thumbCaption: "Slant template · 1 page",
  },

  kit: {
    title: "Everything else that job needs",
    lead: "On a paid plan, every posting becomes one organised application kit.",
    tabsLabel: "Application kit features",
    matchCta: "Try the free Job Match checker",
    items: [
      {
        id: "match",
        title: "Job match",
        body: "Counts which requirements your resume shows — exact words or synonyms, without AI guesswork.",
      },
      {
        id: "letter",
        title: "Cover letter",
        body: "Written for the role from your resume, ready to edit and export.",
      },
      {
        id: "board",
        title: "Job tracker",
        body: "Track every role from Applied to Final round next to the exact files you sent.",
      },
      {
        id: "prep",
        title: "Interview prep",
        body: "Likely questions, stories from your resume, and practice answers with feedback.",
      },
    ],
    match: {
      title: "Job match",
      found: "5",
      of: "of 6 required shown",
      rows: [
        { requirement: "Account management", label: "Found as a synonym", status: "found" },
        { requirement: "Customer onboarding", label: "Found", status: "found" },
        { requirement: "HubSpot", label: "Found", status: "found" },
        { requirement: "Renewals and upsells", label: "Not found as written", status: "missing" },
      ],
      footnote: "Matched on the job's own words and known synonyms, without AI.",
    },
    letter: {
      title: "Cover letter · Fieldnote",
      greeting: "Dear Fieldnote team,",
      body: "For the last three years I have looked after 120 small-business accounts at a scheduling software company, running customer onboarding for 40+ new accounts each quarter.",
      signoff: "Best, Rachel Morgan",
    },
    board: {
      title: "Application pipeline",
      stagesLabel: "Pipeline stages",
      stages: ["Saved", "Applied", "Screening", "Final round"],
      activeStage: "Applied",
      company: "Fieldnote",
      role: "Customer Success Manager",
      meta: "Tailored resume · Cover letter · Interview notes",
      exports: ["PDF", "DOCX", "Packet"],
    },
    prep: {
      title: "Interview prep",
      question: "Tell us about an account that was about to leave. What did you do?",
      tip: "Story from your resume: monthly churn and retention reports that flagged at-risk accounts early.",
    },
  },

  trust: [
    {
      title: "You stay the author",
      body: "Every suggestion builds on your resume, and nothing changes until you approve it.",
    },
    {
      title: "No surprise renewals",
      body: "The 5-day pass is one payment and ends on its own.",
    },
    {
      title: "Private by default",
      body: "Your resume is never sold or used to train AI models.",
    },
  ],

  pricing: {
    title: "Create your resume free. Pay when you're applying.",
    lead: "Build and download your PDF free. Unlock application kits when you have jobs to apply to.",
    trustLabel: "Our commitments",
    perDay: "a day",
    plans: [
      {
        id: "free",
        name: "Free",
        price: "$0",
        cadence: "forever",
        summary: "Build your base resume and cover letter.",
        cta: "Create your resume",
        terms: "No account to start · no card",
      },
      {
        id: "pass",
        name: "5-Day Pass",
        price: "$9.90",
        cadence: "one-time payment",
        summary: "Full access for five days. Built for a week of applications.",
        cta: "Get the 5-day pass",
        terms: "One payment · doesn't renew",
        perDay: "$1.98",
        badge: "Easiest way to try",
      },
      {
        id: "monthly",
        name: "Monthly",
        price: "$24.90",
        cadence: "per month",
        summary: "For a search that runs for weeks.",
        cta: "Choose Monthly",
        terms: "Renews monthly · cancel anytime",
        perDay: "$0.83",
      },
      {
        id: "quarterly",
        name: "3 Months",
        price: "$59.90",
        cadence: "/ 3 months",
        summary: "$19.97/mo — 20% less than Monthly.",
        cta: "Choose 3 Months",
        terms: "Renews every 3 months · cancel anytime",
        perDay: "$0.67",
        badge: "Lowest per month",
      },
    ],
    freeIncludesTitle: "Free includes",
    freeIncludes: [
      "1 resume & 1 cover letter",
      "All 22 templates & custom styling",
      "PDF & TXT downloads",
      "No account needed to build",
    ],
    premiumTitle: "Every paid plan, pass included",
    premiumIncludes: [
      "Tailored resume & cover letter per job",
      "Job match for every posting",
      "Interview prep with practice feedback",
      "Import existing resume (PDF)",
      "Unlimited resumes & cover letters",
      "Word (DOCX), packets & 40 AI actions/day",
    ],
    note: "Create a free account only when you're ready to download your PDF or upgrade. Prices in USD.",
  },

  faq: {
    title: "Common questions",
    items: [
      {
        question: "Is the PDF download really free?",
        answer:
          "Yes. Build your resume with no account, then create a free account — no card needed — to save it and download as PDF or TXT. Application kits, Word files and AI need a paid plan.",
      },
      {
        question: "Does the 5-day pass renew?",
        answer:
          "No. It's one payment of $9.90 and ends after five days. Monthly and 3-month plans can be cancelled anytime from your account.",
      },
      {
        question: "Can I choose which tailoring suggestions to keep?",
        answer:
          "Yes. Every suggested change builds on what your resume already says, and nothing changes unless you click Keep.",
      },
      {
        question: "Will my resume pass an ATS?",
        answer:
          "No tool can guarantee interviews, but all 22 templates are tested in CI so parsers read back every word, and the job match checks your resume against the posting's exact terms.",
      },
      {
        question: "What about privacy and other languages?",
        answer:
          "We never sell your data or train AI models on your resume (AI features use OpenAI's API). Both documents and the app support English, Brazilian Portuguese and Spanish.",
      },
    ],
    privacyLink: "Read the privacy policy",
  },

  finalCta: {
    title: "Build your resume free. Tailor it to every job.",
    body: "Start in the editor right now — no account needed until you download your PDF.",
    primary: "Create your resume",
    reassurance: "Free PDF · No card needed.",
  },

  stickyCta: {
    text: "Free PDF · no account to start",
    action: "Create resume",
  },

  footer: {
    tagline: "Create your resume free. Tailor it to every job.",
    cast: "The CV Sapiens cast",
    navLabel: "Footer",
    columns: {
      product: {
        title: "Product",
        howItWorks: "How it works",
        pricing: "Pricing",
        faq: "FAQ",
        builder: "Resume builder",
        logIn: "Log in",
      },
      templatesAndExamples: {
        title: "Templates & examples",
        allTemplates: "All 22 templates",
        allExamples: "Resume examples",
        templateClassic: "Classic template",
        templateModern: "Modern template",
        templateSlant: "Slant template",
        templatePoster: "Poster template",
        exampleProjectManager: "Project Manager resume",
        exampleDataAnalyst: "Data Analyst resume",
      },
      toolsAndBlog: {
        title: "Free tools & guides",
        jobMatch: "Free ATS & job match checker",
        blog: "Job search guides",
      },
      languages: {
        title: "Languages",
      },
    },
    links: [
      { label: "How it works", href: "#how-it-works" },
      { label: "Templates", href: "#templates" },
      { label: "Pricing", href: "#pricing" },
      { label: "FAQ", href: "#faq" },
      { label: "Log in", href: APP_URLS.logIn },
    ],
    legal: [
      { label: "Terms", href: APP_URLS.terms },
      { label: "Privacy", href: APP_URLS.privacy },
    ],
    copyright: "© 2026 CV Sapiens",
  },
};
