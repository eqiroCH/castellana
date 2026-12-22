/**
 * Contact form model: reasons, per-reason copy, validation and the mailto fallback.
 * Framework-free so it can be shared by the form and by tests. Labels are what the client reads in the e-mail,
 * keep them in sync with public/__forms.html.
 */

export const contactReasons = [
  { key: "kaufinteresse", label: "Auto kaufen" },
  { key: "probefahrt", label: "Probefahrt" },
  { key: "termin", label: "Showroom-Termin" },
  { key: "rueckruf", label: "Rückruf" },
  { key: "import", label: "Import" },
  { key: "kommission", label: "Auto verkaufen" },
  { key: "finanzierung", label: "Leasing oder Finanzierung" },
  { key: "allgemein", label: "Etwas anderes" },
] as const;

export type ContactReason = (typeof contactReasons)[number]["key"];

export function isContactReason(value: string | null | undefined): value is ContactReason {
  return contactReasons.some((r) => r.key === value);
}

export function reasonLabel(key: ContactReason): string {
  return contactReasons.find((r) => r.key === key)?.label ?? key;
}

type ReasonCopy = { vehicleLabel: string; vehiclePlaceholder: string; messagePlaceholder: string; phoneRequired: boolean };

const defaultCopy: ReasonCopy = {
  vehicleLabel: "Fahrzeug oder Link zum Inserat",
  vehiclePlaceholder: "Zum Beispiel Porsche 911 GT3",
  messagePlaceholder: "Was möchten Sie wissen?",
  phoneRequired: false,
};

const copyByReason: Partial<Record<ContactReason, Partial<ReasonCopy>>> = {
  probefahrt: { messagePlaceholder: "Wann passt es Ihnen? Am besten nennen Sie zwei oder drei Termine." },
  termin: { messagePlaceholder: "Wann möchten Sie vorbeikommen? Am besten nennen Sie zwei oder drei Termine." },
  rueckruf: { messagePlaceholder: "Worum geht es, und wann erreichen wir Sie am besten?", phoneRequired: true },
  import: {
    vehicleLabel: "Wunschauto",
    vehiclePlaceholder: "Marke, Modell, Ausstattung",
    messagePlaceholder: "Budget, Farbe, Zeitrahmen: Was ist Ihnen wichtig?",
  },
  kommission: {
    vehicleLabel: "Ihr Auto",
    vehiclePlaceholder: "Marke, Modell, Jahrgang, Kilometerstand",
    messagePlaceholder: "Zustand, Ausstattung, Service und Ihre Preisvorstellung",
  },
  finanzierung: { messagePlaceholder: "Wie viel möchten Sie anzahlen, und über welche Laufzeit?" },
};

/** Labels and hints that adapt to the selected reason. */
export function reasonCopy(reason: ContactReason): ReasonCopy {
  return { ...defaultCopy, ...copyByReason[reason] };
}

export type ContactValues = {
  anliegen: ContactReason;
  name: string;
  email: string;
  telefon: string;
  fahrzeug: string;
  nachricht: string;
  datenschutz: boolean;
  /** Honeypot, must stay empty. */
  website: string;
};

export type ContactField = Exclude<keyof ContactValues, "website">;
export type ContactErrors = Partial<Record<ContactField, string>>;

/** Order used for the error summary and for focusing the first invalid field. */
export const fieldOrder: ContactField[] = ["anliegen", "name", "email", "telefon", "fahrzeug", "nachricht", "datenschutz"];

export const limits = { name: 120, email: 200, telefon: 40, fahrzeug: 400, nachricht: 5000 } as const;

const emailPattern = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/;
const phonePattern = /^\+?[0-9\s()./-]{6,}$/;

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const phone = values.telefon.trim();
  const { phoneRequired } = reasonCopy(values.anliegen);

  if (!name) errors.name = "Bitte geben Sie Ihren Namen an.";
  else if (name.length < 2) errors.name = "Bitte geben Sie Ihren vollständigen Namen an.";

  if (!email) errors.email = "Bitte geben Sie Ihre E-Mail-Adresse an.";
  else if (!emailPattern.test(email)) errors.email = "Bitte prüfen Sie die E-Mail-Adresse, zum Beispiel name@beispiel.ch.";

  const digits = phone.replace(/\D/g, "").length;
  if (!phone && phoneRequired) errors.telefon = "Für einen Rückruf benötigen wir Ihre Telefonnummer.";
  else if (phone && (!phonePattern.test(phone) || digits < 7 || digits > 15))
    errors.telefon = "Bitte prüfen Sie die Telefonnummer, zum Beispiel +41 44 123 45 67.";

  if (!values.nachricht.trim()) errors.nachricht = "Bitte schreiben Sie uns kurz, worum es geht.";

  if (!values.datenschutz) errors.datenschutz = "Bitte bestätigen Sie, dass Sie die Datenschutzerklärung gelesen haben.";

  return errors;
}

/** Subject line used for e-mail notifications (endpoint, Netlify and mailto). */
export function contactSubject(values: Pick<ContactValues, "anliegen" | "name">): string {
  const name = values.name.trim();
  return `${reasonLabel(values.anliegen)}: Anfrage über castellana.ch${name ? ` von ${name}` : ""}`;
}

/** Flat, human-readable payload (labels instead of keys) for every transport. */
export function contactPayload(values: ContactValues): Record<string, string> {
  return {
    subject: contactSubject(values),
    anliegen: reasonLabel(values.anliegen),
    name: values.name.trim(),
    email: values.email.trim(),
    telefon: values.telefon.trim(),
    fahrzeug: values.fahrzeug.trim(),
    nachricht: values.nachricht.trim(),
    datenschutz: values.datenschutz ? "akzeptiert" : "",
  };
}

/** Last resort: a pre-filled e-mail in the visitor's own mail program. */
export function contactMailto(to: string, values: ContactValues): string {
  const lines = [`Anliegen: ${reasonLabel(values.anliegen)}`, `Name: ${values.name.trim()}`, `E-Mail: ${values.email.trim()}`];
  if (values.telefon.trim()) lines.push(`Telefon: ${values.telefon.trim()}`);
  if (values.fahrzeug.trim()) lines.push(`Fahrzeug: ${values.fahrzeug.trim()}`);
  lines.push("", values.nachricht.trim());
  const params = `subject=${encodeURIComponent(contactSubject(values))}&body=${encodeURIComponent(lines.join("\n"))}`;
  return `mailto:${to}?${params}`;
}
