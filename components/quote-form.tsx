"use client";

import { useEffect, useRef, useState } from "react";
import { CONTACT_EMAIL, QUOTE_FORM_URL, SITE_CONFIG, type Locale } from "@/lib/config";
import type { Dict } from "@/lib/i18n";

const fieldClass =
  "mt-2 block w-full rounded-md border border-(--color-foreground)/20 bg-(--color-muted) px-4 text-base " +
  "text-(--color-foreground) transition-[border-color,box-shadow] duration-150 " +
  "focus:border-(--color-brand-hover) focus:outline-none focus:ring-2 focus:ring-(--color-brand-hover)/40";

// Same order as `formats` in the dictionaries; the values aimanjack.com's endpoint knows.
const FORMAT_VALUES = ["workshop_90", "onsite_day", "four_session", "workflow_build", "not_sure"];

/** The page the visitor came from: a path on this site, or another site's address. */
function cameFrom() {
  if (!document.referrer) return { path: "", host: "" };
  const url = new URL(document.referrer);
  return url.host === location.host ? { path: url.pathname, host: "" } : { path: "", host: url.host };
}

export function QuoteForm({ locale, t }: { locale: Locale; t: Dict["quote"] }) {
  const [status, setStatus] = useState<"idle" | "sending" | "error" | "done">("idle");
  const doneRef = useRef<HTMLHeadingElement>(null);
  const openedAt = useRef(0);

  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status === "done") doneRef.current?.focus();
  }, [status]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const data = new FormData(event.currentTarget);
    const { path, host } = cameFrom();
    // The endpoint has no fields for place and time, so they go at the end of the message.
    const details = [
      `Where: ${data.get("location")}`,
      data.get("timing") && `When: ${data.get("timing")}`,
      `Sent from: ${SITE_CONFIG.domain}${path}`,
    ];
    const body = {
      ...Object.fromEntries(data),
      workflows: `${data.get("workflows")}\n\n${details.filter(Boolean).join("\n")}`,
      consent_request: data.get("consent_request") === "yes",
      fill_ms: String(Date.now() - openedAt.current),
      page: path || location.pathname,
      ft_utm_source: "realagentusecases",
      ft_utm_medium: "website",
      ft_ref: host,
    };
    setStatus("sending");
    try {
      const response = await fetch(QUOTE_FORM_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(15000),
      });
      // Only a receipt means the request was stored.
      const result = await response.json();
      setStatus(response.ok && result.receipt_id ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-xl border border-(--color-brand) px-6 py-8 sm:px-8" role="status">
        <h2 ref={doneRef} tabIndex={-1} className="text-2xl font-semibold tracking-tight focus:outline-none">
          {t.doneHeading}
        </h2>
        <p className="mt-3 text-(--color-muted-foreground)">{t.doneBody}</p>
        <a href={`/${locale}/`} className="mt-6 inline-block text-sm underline underline-offset-4">
          {t.doneBack}
        </a>
      </div>
    );
  }

  const select = (name: "format" | "location" | "timing", options: string[], required: boolean, values = options) => (
    <label className="block text-sm font-medium">
      {t.fields[name]}
      <select name={name} required={required} defaultValue="" className={`${fieldClass} h-12`}>
        <option value="" disabled={required}>
          {t.choose}
        </option>
        {options.map((option, i) => (
          <option key={option} value={values[i]}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );

  return (
    <form action={QUOTE_FORM_URL} method="post" onSubmit={handleSubmit} className="grid gap-6 sm:grid-cols-2">
      <input type="hidden" name="kind" value="quick" />
      <input type="hidden" name="tool" value="general" />
      <input type="hidden" name="lang" value={locale} />
      <input type="hidden" name="form_version" value="intake-2026-12-11" />
      <label className="block text-sm font-medium">
        {t.fields.name}
        <input name="name" required maxLength={100} autoComplete="name" className={`${fieldClass} h-12`} />
      </label>
      <label className="block text-sm font-medium">
        {t.fields.email}
        <input
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          className={`${fieldClass} h-12`}
        />
      </label>
      <label className="block text-sm font-medium">
        {t.fields.company}
        <input name="company" required maxLength={120} autoComplete="organization" className={`${fieldClass} h-12`} />
      </label>
      <label className="block text-sm font-medium">
        {t.fields.people}
        <input
          name="attendees"
          type="number"
          required
          min={1}
          max={500}
          inputMode="numeric"
          className={`${fieldClass} h-12`}
        />
      </label>
      {select("format", t.formats, true, FORMAT_VALUES)}
      {select("location", t.locations, true)}
      <label className="block text-sm font-medium sm:col-span-2">
        {t.fields.work}
        <textarea
          name="workflows"
          required
          rows={5}
          maxLength={1500}
          aria-describedby="work-hint"
          className={`${fieldClass} py-3 leading-relaxed`}
        />
        <span id="work-hint" className="mt-2 block font-normal text-(--color-muted-foreground)">
          {t.fields.workHint}
        </span>
      </label>
      {select("timing", t.timings, false)}

      {/* Left empty by people; the endpoint drops anything that fills it in. */}
      <input type="text" name="company_url" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <label className="flex items-start gap-3 text-sm sm:col-span-2">
        <input
          type="checkbox"
          name="consent_request"
          value="yes"
          required
          className="mt-0.5 size-4 shrink-0 accent-(--color-brand-hover)"
        />
        {t.consent}
      </label>

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex h-12 w-full items-center justify-center rounded-md bg-(--color-brand) px-8 text-base font-medium text-white transition-colors hover:bg-(--color-brand-hover) disabled:opacity-60 sm:w-auto"
        >
          {status === "sending" ? t.sending : t.submit}
        </button>
        <p role="alert" className={status === "error" ? "mt-4 text-sm text-red-300" : "hidden"}>
          {status === "error" && (
            <>
              {t.error}{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-4">
                {CONTACT_EMAIL}
              </a>
            </>
          )}
        </p>
        <p className="mt-4 text-sm text-(--color-muted-foreground)">
          {t.privacy}{" "}
          <a
            href={`https://aimanjack.com${locale === "zh" ? "/zh" : ""}/privacy`}
            className="underline underline-offset-4"
          >
            {t.privacyLink}
          </a>
        </p>
      </div>
    </form>
  );
}
