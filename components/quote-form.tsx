"use client";

import { useEffect, useRef, useState } from "react";
import { CONTACT_EMAIL, QUOTE_FORM_URL, type Locale } from "@/lib/config";
import type { Dict } from "@/lib/i18n";

const fieldClass =
  "mt-2 block w-full rounded-md border border-(--color-foreground)/20 bg-(--color-muted) px-4 text-base " +
  "text-(--color-foreground) transition-[border-color,box-shadow] duration-150 " +
  "focus:border-(--color-brand-hover) focus:outline-none focus:ring-2 focus:ring-(--color-brand-hover)/40";

export function QuoteForm({ locale, t }: { locale: Locale; t: Dict["quote"] }) {
  const [status, setStatus] = useState<"idle" | "sending" | "error" | "done">("idle");
  const doneRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status === "done") doneRef.current?.focus();
  }, [status]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const data = new FormData(event.currentTarget);
    data.set("came_from", document.referrer || "direct");
    data.set("_subject", `Training quote request: ${data.get("company")}`);
    setStatus("sending");
    try {
      const response = await fetch(QUOTE_FORM_URL, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
        signal: AbortSignal.timeout(15000),
      });
      setStatus(response.ok ? "done" : "error");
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

  const select = (name: "format" | "location" | "timing", options: string[], required: boolean) => (
    <label className="block text-sm font-medium">
      {t.fields[name]}
      <select name={name} required={required} defaultValue="" className={`${fieldClass} h-12`}>
        <option value="" disabled={required}>
          {t.choose}
        </option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );

  return (
    <form action={QUOTE_FORM_URL} method="post" onSubmit={handleSubmit} className="grid gap-6 sm:grid-cols-2">
      <input type="hidden" name="language" value={locale} />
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
          name="people"
          type="number"
          required
          min={1}
          max={5000}
          inputMode="numeric"
          className={`${fieldClass} h-12`}
        />
      </label>
      {select("format", t.formats, true)}
      {select("location", t.locations, true)}
      <label className="block text-sm font-medium sm:col-span-2">
        {t.fields.work}
        <textarea
          name="work"
          required
          rows={5}
          maxLength={2000}
          aria-describedby="work-hint"
          className={`${fieldClass} py-3 leading-relaxed`}
        />
        <span id="work-hint" className="mt-2 block font-normal text-(--color-muted-foreground)">
          {t.fields.workHint}
        </span>
      </label>
      {select("timing", t.timings, false)}

      {/* Formspree drops anything that fills this in. */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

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
        <p className="mt-4 text-sm text-(--color-muted-foreground)">{t.privacy}</p>
      </div>
    </form>
  );
}
