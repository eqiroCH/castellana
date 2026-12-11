import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { Todo } from "@/components/ui/Todo";

/*
 * Leistungen in three deliberately different compositions:
 * Import = numbered process strip (the numbers are a real sequence), Kommission = image/text split,
 * Finanzierung = a single text line with a link to the partner page.
 */

const importSteps = [
  { title: "Preisvergleich", text: "Wir vergleichen Angebote aus der EU und den USA mit dem Preis in der Schweiz." },
  { title: "Einkauf", text: "Wir kaufen das Fahrzeug in Ihrem Auftrag ein." },
  { title: "Transport", text: "Wir organisieren den Transport bis nach Thalwil." },
  { title: "Verzollung", text: "Zollanmeldung und Dokumente erledigen wir." },
  { title: "MFK", text: "Das Fahrzeug wird vorgeführt und auf Sie eingelöst." },
  { title: "Übergabe", text: "Sie übernehmen Ihr Auto schlüsselfertig in Thalwil." },
] as const;

function Import() {
  return (
    <section id="import" data-surface="dark" aria-labelledby="import-title" className="tone-dark bg-floor py-20 lg:py-32">
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-x-6">
          <h2 id="import-title" className="font-display text-display-xl text-fg [font-stretch:125%] lg:col-span-7">
            Ihr Wunschauto aus der EU oder den USA
          </h2>
          <p className="max-w-[44ch] text-lead text-muted lg:col-span-4 lg:col-start-9 lg:self-end">
            Sie sagen uns Marke, Modell und Ausstattung. Wir kümmern uns um alles bis zur Übergabe in Thalwil.
          </p>
        </div>

        <ol className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-6">
          {importSteps.map((step, i) => (
            <li key={step.title} className="border-t border-line-strong pt-5">
              <span className="block font-display text-[clamp(3rem,5.2vw,4.75rem)] leading-none text-fg tabular [font-stretch:125%]" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-6 text-lead font-semibold text-fg">
                <span className="sr-only">Schritt {i + 1}: </span>
                {step.title}
              </h3>
              <p className="mt-2 text-[1rem] leading-normal text-muted">{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6 lg:mt-20">
          <ButtonLink href="/kontakt/?anliegen=import" variant="primary" className="max-sm:w-full">
            Import anfragen
          </ButtonLink>
          <Link href="/import/" className="text-body text-fg underline decoration-line-strong underline-offset-[5px] hover:decoration-fg">
            So läuft ein Import im Detail
          </Link>
        </div>
      </Container>
    </section>
  );
}

function Commission() {
  return (
    <section id="kommission" data-surface="light" aria-labelledby="kommission-title" className="tone-light bg-wall py-20 lg:py-28">
      <Container className="grid items-center gap-10 lg:grid-cols-12 lg:gap-x-6">
        <div className="lg:col-span-6">
          <Photo
            media="showroom-mclaren"
            sizes="(min-width: 1360px) 632px, (min-width: 1024px) 46vw, 100vw"
            className="aspect-[3/2] w-full object-cover"
          />
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <h2 id="kommission-title" className="font-display text-display-xl text-fg [font-stretch:125%]">
            Sie möchten Ihr Auto verkaufen?
          </h2>
          <p className="mt-6 max-w-[52ch] text-lead text-fg">
            Wir verkaufen es für Sie in Kommission und übernehmen die ganze Abwicklung. Zuerst schätzen wir den Wert Ihres
            Fahrzeugs ein, dann besprechen wir mit Ihnen den Verkaufspreis.
          </p>
          <p className="mt-4">
            <Todo>Ablauf der Bewertung, Mindestdauer und Kommissionssatz</Todo>
          </p>
          <ButtonLink href="/kontakt/?anliegen=kommission" variant="primary" className="mt-8 max-sm:w-full">
            Fahrzeug bewerten lassen
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

function Financing() {
  return (
    <section id="finanzierung" data-surface="light" aria-labelledby="finanzierung-title" className="tone-light bg-wall pb-20 lg:pb-28">
      <Container>
        <div className="grid gap-3 border-t border-line pt-8 lg:grid-cols-12 lg:gap-x-6">
          <h2 id="finanzierung-title" className="font-display text-display-sm text-fg lg:col-span-4">
            Finanzierung und Leasing
          </h2>
          <p className="max-w-[60ch] text-body text-fg lg:col-span-8">
            Leasing und Finanzierung vermitteln wir über unsere Partner, zum Beispiel Alphera Financial Services.{" "}
            <Link href="/partner/" className="font-semibold underline decoration-line-strong underline-offset-[5px] hover:decoration-fg">
              Partner und Konditionen
            </Link>
          </p>
        </div>
      </Container>
    </section>
  );
}

export function Services() {
  return (
    <>
      <Import />
      <Commission />
      <Financing />
    </>
  );
}
