import Link from "next/link";
import type { Locale } from "@/lib/config";

/** AI Man Jack wordmark, top left on every page. Links to this site's home page. */
export function Logo({ locale }: { locale: Locale }) {
  return (
    <Link
      href={`/${locale}/`}
      aria-label={locale === "zh" ? "AI Man Jack 首页" : "AI Man Jack home"}
      className="shrink-0"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logo/ai-man-jack-white.svg"
        alt=""
        width={1506}
        height={205}
        className="block h-[15px] w-auto sm:h-[22px]"
      />
    </Link>
  );
}
