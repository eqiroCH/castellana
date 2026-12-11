"use client";

import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";

const endpoint = process.env.NEXT_PUBLIC_NEWSLETTER_ENDPOINT;

/**
 * Newsletter sign-up. POSTs JSON to NEXT_PUBLIC_NEWSLETTER_ENDPOINT when configured,
 * otherwise falls back to a pre-filled e-mail to info@castellana.ch.
 */
export function NewsletterForm() {
  const id = useId();
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("website")) return; // honeypot
    const email = String(data.get("email") ?? "").trim();
    if (!email) return;

    if (!endpoint) {
      const subject = encodeURIComponent("Newsletter-Anmeldung");
      const body = encodeURIComponent(`Bitte nehmen Sie mich in den Newsletter auf: ${email}`);
      window.open(`${site.email.href}?subject=${subject}&body=${body}`, "_self");
      setStatus("done");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email, source: "newsletter" }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  // [PRÜFEN] Double Opt-in: erst mit NEXT_PUBLIC_NEWSLETTER_ENDPOINT und Bestätigungsmail beim Anbieter.
  return (
    <form onSubmit={onSubmit} className="max-w-[34rem] space-y-3">
      <p id={`${id}-hint`} className="text-small text-muted">
        {site.newsletter.text}
      </p>
      <div className="grid gap-2 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <label htmlFor={`${id}-email`} className="mb-1.5 block text-small font-semibold text-fg">
            E-Mail-Adresse
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            aria-describedby={`${id}-hint ${id}-privacy`}
            className="min-h-12 w-full min-w-0 border border-line-strong bg-surface px-4 text-[1rem] text-fg focus:border-fg focus:outline-none"
          />
        </div>
        <Button type="submit" variant="outline" disabled={status === "sending"}>
          Benachrichtigen
        </Button>
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <p id={`${id}-privacy`} className="text-small text-muted">
        Wir nutzen Ihre Adresse nur für diese Benachrichtigung. Mehr dazu in der{" "}
        <Link href="/datenschutz/" className="text-fg underline underline-offset-4">
          Datenschutzerklärung
        </Link>
        .
      </p>
      <p role="status" aria-live="polite" className="min-h-5 text-small text-fg">
        {status === "done" && "Danke. Wir melden uns, sobald neue Fahrzeuge eintreffen."}
        {status === "error" && "Das hat nicht geklappt. Bitte versuchen Sie es nochmals oder schreiben Sie uns an info@castellana.ch."}
      </p>
    </form>
  );
}
