import type { Locale } from "@/lib/config";

/** AI Man Jack wordmark, top left on every page. Links to Jack's main site. */
export function Logo({ locale }: { locale: Locale }) {
  return (
    <a
      href={`https://aimanjack.com${locale === "zh" ? "/zh" : ""}/`}
      aria-label="AI Man Jack"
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
    </a>
  );
}
