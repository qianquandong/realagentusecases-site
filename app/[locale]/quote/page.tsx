import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { QuoteForm } from "@/components/quote-form";
import { getDict } from "@/lib/i18n";
import { SITE_CONFIG, type Locale } from "@/lib/config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!SITE_CONFIG.locales.includes(locale as Locale)) return {};
  const t = getDict(locale as Locale).quote;
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: {
      canonical: `/${locale}/quote/`,
      languages: { en: "/en/quote/", "zh-CN": "/zh/quote/", "x-default": "/en/quote/" },
    },
    openGraph: {
      title: t.metaTitle,
      description: t.metaDescription,
      url: `/${locale}/quote/`,
      type: "website",
      siteName: SITE_CONFIG.name,
      images: ["/opengraph-image"],
      locale: locale === "zh" ? "zh_CN" : "en_US",
      alternateLocale: locale === "zh" ? ["en_US"] : ["zh_CN"],
    },
  };
}

export default async function QuotePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!SITE_CONFIG.locales.includes(locale as Locale)) notFound();
  const typed = locale as Locale;
  const t = getDict(typed).quote;

  return (
    <section className="mx-auto max-w-5xl px-6 pt-14 pb-12 sm:pt-20">
      <header className="max-w-2xl">
        <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight">{t.heading}</h1>
        <p className="mt-4 text-lg leading-relaxed text-(--color-muted-foreground)">{t.intro}</p>
      </header>
      <div className="mt-12 grid gap-14 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-16">
        <QuoteForm locale={typed} t={t} />
        <aside>
          <h2 className="text-lg font-semibold">{t.nextHeading}</h2>
          <ol className="mt-5 space-y-4 text-(--color-muted-foreground)">
            {t.nextSteps.map((step, i) => (
              <li key={step} className="flex gap-4">
                <span className="font-mono text-(--color-foreground)">{i + 1}</span>
                <span className="leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </section>
  );
}
