export interface Dict {
  meta: {
    siteTitle: string;
    siteDescription: string;
  };
  header: {
    about: string;
    archive: string;
    events: string;
    news: string;
    quote: string;
    languageSwitchAria: string;
  };
  news: {
    heading: string;
    intro: string;
    tagIssue: string;
    tagGuide: string;
    empty: string;
  };
  // "Train your team" box at the end of every article → aimanjack.com quote and training pages.
  training: {
    eyebrow: string;
    heading: string;
    body: string;
    cta: string;
    note: string;
    labels: Record<
      "hub" | "workshop" | "sales" | "marketing" | "operations" | "leadership" | "claude" | "chatgpt" | "copilot",
      string
    >;
  };
  post: {
    notFoundTitle: string;
    notFoundBody: string;
    backHome: string;
  };
  home: {
    kicker: string;
    h1: string;
    subtitle: string;
    bullets: [string, string, string];
    cta: string;
    finePrint: string;
    latestPosts: {
      heading: string;
    };
    about: {
      heading: string;
      paragraphs: [string, string, string];
    };
    finalCta: {
      lead: string;
      cta: string;
    };
  };
  footer: {
    builtIn: string;
    quote: string;
    socialLabels: {
      xiaohongshu: string;
      twitter: string;
      linkedin: string;
      github: string;
    };
    tagline: string;
  };
}
