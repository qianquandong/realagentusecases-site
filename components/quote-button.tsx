import { quoteUrl, type Locale } from "@/lib/config";
import { cn } from "@/lib/utils";

const sizeClasses = {
  sm: "h-8 px-3 text-xs sm:h-9 sm:px-4 sm:text-sm",
  lg: "h-12 px-6 text-base",
};

/**
 * The site's one call to action: the training quote page. A plain link, not next/link,
 * so the quote form can read the page the visitor came from in document.referrer.
 */
export function QuoteButton({
  locale,
  size = "lg",
  className,
  children,
}: {
  locale: Locale;
  size?: keyof typeof sizeClasses;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={quoteUrl(locale)}
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap rounded-md font-medium",
        "bg-(--color-brand) text-white hover:bg-(--color-brand-hover)",
        "transition-all duration-150 hover:-translate-y-px active:translate-y-0",
        sizeClasses[size],
        className,
      )}
    >
      {children}
    </a>
  );
}
