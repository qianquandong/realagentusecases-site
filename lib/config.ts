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

/** Training quote page on aimanjack.com, in the reader's language and tagged with where they clicked. */
export function quoteUrl(locale: Locale, placement: string): string {
  return (
    `https://aimanjack.com${locale === "zh" ? "/zh" : ""}/contact/quote/` +
    `?utm_source=realagentusecases&utm_medium=referral&utm_campaign=get_quote&utm_content=${encodeURIComponent(placement)}`
  );
}
