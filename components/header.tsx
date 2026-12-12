import Link from "next/link";
import { LanguageSwitch } from "./language-switch";
import { Logo } from "./logo";
import { QuoteButton } from "./quote-button";
import { getDict } from "@/lib/i18n";
import type { Locale } from "@/lib/config";

export function Header({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  return (
    <header className="sticky top-0 z-40 border-b border-(--color-border) bg-background/80 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
        <Logo locale={locale} />
        {/* Phones show News, language and the quote button; the footer has the rest. */}
        <nav className="flex items-center gap-4 sm:gap-6">
          <Link
            href={locale === "zh" ? "/agent-101/" : "/en/agent-101/"}
            className="hidden sm:inline text-sm whitespace-nowrap text-(--color-muted-foreground) hover:text-(--color-brand) transition-colors"
          >
            Agent 101
          </Link>
          <Link
            href={`/${locale}/news`}
            className="text-[13px] sm:text-sm whitespace-nowrap text-(--color-muted-foreground) hover:text-(--color-brand) transition-colors"
          >
            {t.header.news}
          </Link>
          <Link
            href="/jack.html"
            className="hidden sm:inline text-sm whitespace-nowrap text-(--color-muted-foreground) hover:text-(--color-brand) transition-colors"
          >
            Jack
          </Link>
          <LanguageSwitch locale={locale} />
          <QuoteButton locale={locale} placement="header" size="sm">
            {t.header.quote}
          </QuoteButton>
        </nav>
      </div>
    </header>
  );
}
