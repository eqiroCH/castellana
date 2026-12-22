"use client";

import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Todo } from "@/components/ui/Todo";

const endpoint = process.env.NEXT_PUBLIC_NEWSLETTER_ENDPOINT;

/**
 * «Neu eingetroffen». POSTs JSON to NEXT_PUBLIC_NEWSLETTER_ENDPOINT when configured, otherwise opens a
 * pre-filled e-mail to info@castellana.ch.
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
      const subject = encodeURIComponent("Neu eingetroffen: Benachrichtigung");
      const body = encodeURIComponent(`Bitte benachrichtigen Sie mich, wenn neue Fahrzeuge eintreffen: ${email}`);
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

  return (
    <form onSubmit={onSubmit}>
      <label htmlFor={`${id}-email`} className="mb-2 block text-small font-[560]">
        E-Mail-Adresse
      </label>
      <div className="grid gap-3 xs:grid-cols-[minmax(0,1fr)_auto] xs:gap-0">
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="name@beispiel.ch"
          aria-describedby={`${id}-privacy`}
          className="field min-w-0"
        />
        <Button type="submit" variant="solid" disabled={status === "sending"}>
          Benachrichtigen
        </Button>
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <p id={`${id}-privacy`} className="mt-3 text-small text-muted">
        Nur für diese Benachrichtigung, jederzeit abbestellbar.{" "}
        <Link href="/datenschutz/" className="link text-fg">
          Datenschutzerklärung
        </Link>
      </p>
      <Todo>Double Opt-in beim Versandanbieter einrichten</Todo>
      <p role="status" aria-live="polite" className="mt-2 min-h-6 text-small">
        {status === "done" && "Danke. Wir melden uns, sobald neue Fahrzeuge eintreffen."}
        {status === "error" && "Das hat nicht geklappt. Bitte versuchen Sie es nochmals oder schreiben Sie an info@castellana.ch."}
      </p>
    </form>
  );
}
