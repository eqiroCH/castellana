"use client";

import Link from "next/link";
import { Suspense, useCallback, useEffect, useRef, useState, type FormEvent, type MouseEvent, type RefObject } from "react";
import { site } from "@/content/site";
import { stockHref } from "@/content/vehicles";
import { Button, ButtonLink } from "@/components/ui/Button";
import {
  contactMailto,
  contactPayload,
  contactReasons,
  contactSubject,
  fieldOrder,
  limits,
  reasonCopy,
  reasonLabel,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactReason,
  type ContactValues,
} from "./contact-schema";
import { Choice, Field, FieldError, TextArea, TextInput, describedBy } from "./fields";
import { QueryPrefill, type Prefill } from "./QueryPrefill";
import { NETLIFY_FORMS_PATH, submitForm } from "./submit";

/** Inlined at build time. Empty → Netlify Forms. */
const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT?.trim() || undefined;

/** Netlify form name, keep in sync with public/__forms.html. */
export const CONTACT_FORM_NAME = "kontakt";

type Status = "idle" | "sending" | "success" | "error";

const emptyValues = (anliegen: ContactReason): ContactValues => ({
  anliegen,
  name: "",
  email: "",
  telefon: "",
  fahrzeug: "",
  nachricht: "",
  datenschutz: false,
  website: "",
});

const id = (field: string) => `kontakt-${field}`;

/**
 * Contact form with progressive enhancement:
 * - Without JS it is a normal POST form (Formspree endpoint or Netlify Forms).
 * - With JS: German inline validation, error summary, async submit without reload,
 *   success and error states and a pre-filled mailto: fallback.
 */
export function ContactForm({ defaultReason = "kaufinteresse" }: { defaultReason?: ContactReason }) {
  const formRef = useRef<HTMLFormElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  const [values, setValues] = useState<ContactValues>(() => emptyValues(defaultReason));
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [failure, setFailure] = useState<"network" | "server" | null>(null);
  const [focusTarget, setFocusTarget] = useState<{ el: "summary" | "success" | "first"; n: number } | null>(null);

  const copy = reasonCopy(values.anliegen);
  const invalidFields = fieldOrder.filter((field) => errors[field]);

  // JS is running → take over validation (native bubbles stay as no-JS fallback).
  useEffect(() => {
    if (formRef.current) formRef.current.noValidate = true;
  }, []);

  // Move focus after the DOM reflects the new state.
  useEffect(() => {
    if (!focusTarget) return;
    if (focusTarget.el === "summary") summaryRef.current?.focus();
    if (focusTarget.el === "success") successRef.current?.focus();
    if (focusTarget.el === "first") document.getElementById(id("name"))?.focus();
  }, [focusTarget]);

  const onPrefill = useCallback((prefill: Prefill) => {
    setValues((prev) => ({
      ...prev,
      anliegen: prefill.anliegen ?? prev.anliegen,
      fahrzeug: prefill.fahrzeug ?? prev.fahrzeug,
    }));
  }, []);

  function update<K extends keyof ContactValues>(key: K, value: ContactValues[K]) {
    const next = { ...values, [key]: value };
    setValues(next);
    // After the first submit attempt, errors update live while typing.
    if (submitted) setErrors(validateContact(next));
    else if (errors[key as ContactField]) setErrors((prev) => ({ ...prev, [key]: validateContact(next)[key as ContactField] }));
  }

  /** Validate a single field on blur, but only once something was entered. */
  function onBlur(field: ContactField) {
    if (!submitted && !String(values[field]).trim()) return;
    setErrors((prev) => ({ ...prev, [field]: validateContact(values)[field] }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const nextErrors = validateContact(values);
    setErrors(nextErrors);
    setSubmitted(true);
    setFailure(null);

    if (fieldOrder.some((field) => nextErrors[field])) {
      setStatus("idle");
      setFocusTarget({ el: "summary", n: Date.now() });
      return;
    }

    // Honeypot filled → most likely a bot. Pretend success, send nothing.
    const honeypot = event.currentTarget.elements.namedItem("website");
    if (honeypot instanceof HTMLInputElement && honeypot.value) {
      setStatus("success");
      setFocusTarget({ el: "success", n: Date.now() });
      return;
    }

    setStatus("sending");
    const result = await submitForm(contactPayload(values), { endpoint, formName: CONTACT_FORM_NAME });
    if (result.ok) {
      setStatus("success");
      setFocusTarget({ el: "success", n: Date.now() });
    } else {
      setStatus("error");
      setFailure(result.reason);
    }
  }

  function reset() {
    setValues(emptyValues(values.anliegen));
    setErrors({});
    setSubmitted(false);
    setFailure(null);
    setStatus("idle");
    setFocusTarget({ el: "first", n: Date.now() });
  }

  function focusField(event: MouseEvent<HTMLAnchorElement>, field: ContactField) {
    event.preventDefault();
    const el = document.getElementById(id(field));
    el?.focus({ preventScroll: true });
    el?.scrollIntoView({ block: "center" });
  }

  const sending = status === "sending";

  return (
    <div>
      <div role="status" aria-live="polite">
        {status === "success" && <SuccessPanel headingRef={successRef} reason={values.anliegen} onReset={reset} />}
      </div>

      {status !== "success" && (
        <form ref={formRef} name={CONTACT_FORM_NAME} method="post" action={endpoint ?? NETLIFY_FORMS_PATH} onSubmit={onSubmit} className="relative grid gap-7">
          {/* Netlify routes the submission by this name (registered via public/__forms.html). */}
          {!endpoint && <input type="hidden" name="form-name" value={CONTACT_FORM_NAME} />}
          <input type="hidden" name="subject" value={contactSubject(values)} />

          <Suspense fallback={null}>
            <QueryPrefill onPrefill={onPrefill} />
          </Suspense>

          {submitted && invalidFields.length > 0 && (
            <div ref={summaryRef} tabIndex={-1} aria-labelledby={id("summary-title")} className="border border-brand px-6 py-5">
              <h3 id={id("summary-title")} className="display text-d4">
                {invalidFields.length === 1 ? "Eine Angabe fehlt noch." : `${invalidFields.length} Angaben fehlen noch.`}
              </h3>
              <ul className="mt-2">
                {invalidFields.map((field) => (
                  <li key={field}>
                    <a href={`#${id(field)}`} onClick={(event) => focusField(event, field)} className="link inline-flex min-h-8 items-center">
                      {errors[field]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <fieldset>
            <legend className="mb-2 font-[560]">Worum geht es?</legend>
            <div className="grid grid-cols-2 gap-x-6">
              {contactReasons.map((reason) => (
                <Choice
                  key={reason.key}
                  type="radio"
                  name="anliegen"
                  value={reason.label}
                  checked={values.anliegen === reason.key}
                  onChange={() => update("anliegen", reason.key)}
                >
                  {reason.label}
                </Choice>
              ))}
            </div>
          </fieldset>

          <Field id={id("name")} label="Name" error={errors.name}>
            <TextInput
              id={id("name")}
              name="name"
              type="text"
              required
              autoComplete="name"
              maxLength={limits.name}
              value={values.name}
              invalid={!!errors.name}
              aria-describedby={describedBy(id("name"), { error: errors.name })}
              onChange={(e) => update("name", e.target.value)}
              onBlur={() => onBlur("name")}
            />
          </Field>

          <Field id={id("email")} label="E-Mail" error={errors.email}>
            <TextInput
              id={id("email")}
              name="email"
              type="email"
              required
              autoComplete="email"
              inputMode="email"
              spellCheck={false}
              maxLength={limits.email}
              value={values.email}
              invalid={!!errors.email}
              aria-describedby={describedBy(id("email"), { error: errors.email })}
              onChange={(e) => update("email", e.target.value)}
              onBlur={() => onBlur("email")}
            />
          </Field>

          <Field id={id("telefon")} label="Telefon" optional={!copy.phoneRequired} hint={copy.phoneRequired ? "Damit wir Sie zurückrufen können." : undefined} error={errors.telefon}>
            <TextInput
              id={id("telefon")}
              name="telefon"
              type="tel"
              required={copy.phoneRequired}
              autoComplete="tel"
              inputMode="tel"
              maxLength={limits.telefon}
              value={values.telefon}
              invalid={!!errors.telefon}
              aria-describedby={describedBy(id("telefon"), { hint: copy.phoneRequired || undefined, error: errors.telefon })}
              onChange={(e) => update("telefon", e.target.value)}
              onBlur={() => onBlur("telefon")}
            />
          </Field>

          <Field id={id("fahrzeug")} label={copy.vehicleLabel} optional>
            <TextInput
              id={id("fahrzeug")}
              name="fahrzeug"
              type="text"
              autoComplete="off"
              maxLength={limits.fahrzeug}
              placeholder={copy.vehiclePlaceholder}
              value={values.fahrzeug}
              onChange={(e) => update("fahrzeug", e.target.value)}
            />
          </Field>

          <Field id={id("nachricht")} label="Nachricht" error={errors.nachricht}>
            <TextArea
              id={id("nachricht")}
              name="nachricht"
              required
              rows={6}
              maxLength={limits.nachricht}
              placeholder={copy.messagePlaceholder}
              value={values.nachricht}
              invalid={!!errors.nachricht}
              aria-describedby={describedBy(id("nachricht"), { error: errors.nachricht })}
              onChange={(e) => update("nachricht", e.target.value)}
              onBlur={() => onBlur("nachricht")}
            />
          </Field>

          {/* Honeypot: off-screen, skipped by keyboard and assistive tech, ignored by autofill. */}
          <div aria-hidden="true" className="pointer-events-none absolute -left-[9999px] top-0 h-px w-px overflow-hidden">
            <label htmlFor={id("website")}>Website (bitte leer lassen)</label>
            <input id={id("website")} type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
          </div>

          <div>
            <Choice
              id={id("datenschutz")}
              type="checkbox"
              name="datenschutz"
              value="akzeptiert"
              required
              checked={values.datenschutz}
              aria-invalid={errors.datenschutz ? true : undefined}
              aria-describedby={errors.datenschutz ? `${id("datenschutz")}-error` : undefined}
              onChange={(e) => update("datenschutz", e.target.checked)}
            >
              Ich habe die{" "}
              <Link href="/datenschutz/" className="link inline-block py-0.5">
                Datenschutzerklärung
              </Link>{" "}
              gelesen. Sie dürfen meine Angaben verwenden, um mir zu antworten.
            </Choice>
            <FieldError id={id("datenschutz")} error={errors.datenschutz} />
          </div>

          {status === "error" && (
            <div role="alert" className="border border-brand px-6 py-5">
              <p className="display text-d4">{failure === "network" ? "Keine Verbindung zum Server." : "Das hat leider nicht geklappt."}</p>
              <p className="mt-2">
                Ihre Anfrage ist nicht bei uns angekommen. Versuchen Sie es noch einmal, oder schicken Sie sie per E-Mail. Ihre Angaben sind schon eingetragen.
              </p>
              <div className="mt-2 flex flex-wrap gap-x-8">
                <a href={contactMailto(site.email.display, values)} className="link inline-flex min-h-11 items-center font-[560]">
                  Per E-Mail senden
                </a>
                <a href={site.phone.href} className="link inline-flex min-h-11 items-center font-[560]">
                  {site.phone.display}
                </a>
              </div>
            </div>
          )}

          <Button type="submit" variant="brand" arrow={!sending} aria-disabled={sending || undefined} className="justify-self-start aria-disabled:cursor-progress max-sm:w-full">
            {sending ? "Wird gesendet …" : status === "error" ? "Noch einmal senden" : "Anfrage senden"}
          </Button>
        </form>
      )}
    </div>
  );
}

function SuccessPanel({ headingRef, reason, onReset }: { headingRef: RefObject<HTMLHeadingElement | null>; reason: ContactReason; onReset: () => void }) {
  return (
    <div className="border-t border-fg pt-8">
      <h3 ref={headingRef} tabIndex={-1} className="display text-d2 outline-none">
        Danke, Ihre Anfrage ist bei uns.
      </h3>
      <p className="mt-5 max-w-[34em] text-lead">Thema: {reasonLabel(reason)}. Wir melden uns so rasch wie möglich bei Ihnen.</p>
      <p className="mt-4">
        Wenn es eilt, rufen Sie uns an:{" "}
        <a href={site.phone.href} className="link">
          {site.phone.display}
        </a>
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href={stockHref()}>Fahrzeuge ansehen</ButtonLink>
        <Button variant="outline" onClick={onReset}>
          Weitere Anfrage schreiben
        </Button>
      </div>
    </div>
  );
}
