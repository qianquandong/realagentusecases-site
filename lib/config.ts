export const SITE_CONFIG = {
  name: "Real Agent Use Cases",
  host: "Jack Qian",
  domain: "realagentusecases.com",
  defaultLocale: "en" as const,
  locales: ["en", "zh"] as const,
  social: {
    xiaohongshu: "",
    twitter: "https://x.com/AIManJack_",
    linkedin: "https://www.linkedin.com/in/jackqiandallas/",
    github: "https://github.com/qianquandong",
    youtube: "https://www.youtube.com/@JackBuildAI",
    xiaoyuzhou: "",
  },
} as const;

export type Locale = (typeof SITE_CONFIG.locales)[number];

/** The site's own training quote page. */
export function quoteUrl(locale: Locale): string {
  return `/${locale}/quote/`;
}

/** Receives quote requests and emails them to Jack (Formspree, free plan: 50 a month). */
export const QUOTE_FORM_URL = "https://formspree.io/f/xkoypjdo";

/** Shown when a request can't be sent. */
export const CONTACT_EMAIL = "jack@aimanjack.com";
