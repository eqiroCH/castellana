import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Cut } from "@/components/ui/Cut";
import { TextLink } from "@/components/ui/TextLink";
import { Todo } from "@/components/ui/Todo";

const fields = [
  { name: "fahrzeug", label: "Marke und Modell", placeholder: "Porsche 911 Carrera S", inputMode: "text", maxLength: 120 },
  { name: "jahrgang", label: "Jahrgang", placeholder: "2019", inputMode: "numeric", maxLength: 10 },
  { name: "km", label: "Kilometer", placeholder: "45’000", inputMode: "numeric", maxLength: 12 },
] as const;

/**
 * For sellers, not buyers. A room in two colours, white wall and slate floor, with a real car from the showroom photos.
 * The three fields on the floor are a plain GET form: they open the contact form with everything filled in, also
 * without JavaScript handling here.
 */
export function Commission() {
  return (
    <section id="kommission" data-surface="light" aria-labelledby="kommission-title" className="sell">
      <Container className="sell-wall">
        <div className="sell-text">
          <h2 id="kommission-title" className="display text-d1">
            Sie möchten Ihr Auto verkaufen?
          </h2>
          <p className="mt-6 text-lead lg:mt-8">
            Wir bereiten es auf, fotografieren und inserieren es, beantworten die Anrufe und fahren mit den Interessenten Probe.
          </p>
          <p className="mt-4 text-muted">Leasing, Garantie und Eintausch gibt es beim Privatverkauf nicht. Bei uns schon, und damit kommen mehr Käufer in Frage.</p>
          <Todo>Ablauf der Bewertung, Mindestdauer und Kommissionssatz</Todo>
        </div>
        <div className="sell-car">
          <Cut name="mclaren" alt="Oranger McLaren mit offenen Flügeltüren, fotografiert im Showroom in Thalwil" sizes="(min-width: 1600px) 943px, (min-width: 1120px) 60vw, 100vw" className="h-auto w-full" />
        </div>
      </Container>
      <div data-surface="dark" className="sell-floor">
        <Container>
          <form action="/kontakt/" method="get" aria-label="Fahrzeug bewerten lassen" className="sell-form">
            <input type="hidden" name="anliegen" value="kommission" />
            {fields.map(({ name, label, ...field }) => (
              <div key={name} className={`sell-field sell-${name}`}>
                <label htmlFor={`verkauf-${name}`} className="mb-2 block text-small font-[560]">
                  {label}
                </label>
                <input id={`verkauf-${name}`} name={name} type="text" autoComplete="off" required={name === "fahrzeug"} className="field" {...field} />
              </div>
            ))}
            <Button type="submit" variant="brand" className="sell-submit">
              Fahrzeug bewerten lassen
            </Button>
          </form>
          <TextLink href="/kommission/" className="mt-3">
            So läuft der Verkauf ab
          </TextLink>
        </Container>
      </div>
    </section>
  );
}
