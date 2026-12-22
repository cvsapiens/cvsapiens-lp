export type KitItemId = "match" | "letter" | "board" | "prep";
export type MatchRowStatus = "found" | "missing";
export type PlanId = "free" | "pass" | "monthly" | "quarterly";

export interface NavLink {
  label: string;
  href: string;
}

export interface ShowcaseTemplate {
  id: string;
  name: string;
  tag: string;
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface KitTabItem {
  id: KitItemId;
  title: string;
  body: string;
}

export interface MatchRow {
  requirement: string;
  label: string;
  status: MatchRowStatus;
}

export interface PlanItem {
  id: PlanId;
  name: string;
  price: string;
  cadence: string;
  summary: string;
  cta: string;
  terms: string;
  perDay?: string;
  badge?: string;
}

export interface Content {
  meta: {
    title: string;
    description: string;
    ogImageAlt: string;
  };
  nav: {
    skip: string;
    mainLabel: string;
    languageLabel: string;
    items: {
      templates: string;
      examples: string;
      jobMatch: string;
      blog: string;
      pricing: string;
    };
    links: NavLink[];
    logIn: string;
    createResume: string;
    openMenu: string;
    closeMenu: string;
    home: string;
  };
  hero: {
    title: string;
    lead: string;
    primary: string;
    secondary: string;
    trustLabel: string;
    trust: string[];
  };
  example: {
    scene: {
      label: string;
      steps: [string, string, string];
      done: string;
      replay: string;
      applied: string;
      company: string;
    };
  };
  demo: {
    label: string;
    watch: string;
    length: string;
    pause: string;
    play: string;
    mute: string;
    unmute: string;
    captions: string;
  };
  howItWorks: {
    title: string;
    lead: string;
    steps: [
      { title: string; body: string },
      { title: string; body: string },
      { title: string; body: string },
    ];
    paste: {
      label: string;
      text: string;
      counts: string;
    };
    suggestion: {
      where: string;
      before: string;
      after: string;
      why: string;
      keep: string;
      skip: string;
      undo: string;
      kept: string;
      skipped: string;
      matchLabel: string;
      matchOf: string;
      groupLabel: string;
    };
    download: {
      label: string;
      file: string;
      formats: string[];
    };
  };
  showcase: {
    title: string;
    lead: string;
    points: string[];
    primary: string;
    browseAll: string;
    sample: string;
    switcherLabel: string;
    showTemplatePrefix: string;
    templates: [ShowcaseTemplate, ShowcaseTemplate];
    pdf: string;
    thumbCaption: string;
  };
  kit: {
    title: string;
    lead: string;
    tabsLabel: string;
    matchCta: string;
    items: KitTabItem[];
    match: {
      title: string;
      found: string;
      of: string;
      rows: MatchRow[];
      footnote: string;
    };
    letter: {
      title: string;
      greeting: string;
      body: string;
      signoff: string;
    };
    board: {
      title: string;
      stagesLabel: string;
      stages: string[];
      activeStage: string;
      company: string;
      role: string;
      meta: string;
      exports: string[];
    };
    prep: {
      title: string;
      question: string;
      tip: string;
    };
  };
  trust: Array<{ title: string; body: string }>;
  pricing: {
    title: string;
    lead: string;
    trustLabel: string;
    perDay: string;
    plans: [PlanItem, PlanItem, PlanItem, PlanItem];
    freeIncludesTitle: string;
    freeIncludes: string[];
    premiumTitle: string;
    premiumIncludes: string[];
    note: string;
  };
  faq: {
    title: string;
    items: Array<{ question: string; answer: string }>;
    privacyLink: string;
  };
  finalCta: {
    title: string;
    body: string;
    primary: string;
    reassurance: string;
  };
  stickyCta: {
    text: string;
    action: string;
  };
  footer: {
    tagline: string;
    cast: string;
    navLabel: string;
    columns: {
      product: {
        title: string;
        howItWorks: string;
        pricing: string;
        faq: string;
        builder: string;
        logIn: string;
      };
      templatesAndExamples: {
        title: string;
        allTemplates: string;
        allExamples: string;
        templateClassic: string;
        templateModern: string;
        templateSlant: string;
        templatePoster: string;
        exampleProjectManager: string;
        exampleDataAnalyst: string;
      };
      toolsAndBlog: {
        title: string;
        jobMatch: string;
        blog: string;
      };
      languages: {
        title: string;
      };
    };
    links: NavLink[];
    legal: NavLink[];
    copyright: string;
  };
}
