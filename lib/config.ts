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

/**
 * aimanjack.com's quote endpoint: stores the request, emails jack@aimanjack.com and creates a CRM lead.
 * It accepts this site's origin explicitly (functions/v1/[[route]].js in the aimanjack-site repo).
 */
export const QUOTE_FORM_URL = "https://aimanjack.com/v1/intake";

/** Shown when a request can't be sent. */
export const CONTACT_EMAIL = "jack@aimanjack.com";
