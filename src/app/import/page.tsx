import type { Metadata } from "next";
import { importDetails, importFaq, importTerms } from "@/content/import";
import { pageMetadata } from "@/lib/metadata";
import { numberWordCapital } from "@/lib/words";
import { JsonLd } from "@/components/layout/JsonLd";
import { Answers, faqPageJsonLd } from "@/components/sections/Answers";
import { ExitBar } from "@/components/sections/ExitBar";
import { Sheet } from "@/components/sections/Sheet";
import { Steps } from "@/components/sections/Steps";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Render } from "@/components/ui/Render";
import { TextLink } from "@/components/ui/TextLink";
import { Todo } from "@/components/ui/Todo";

export const metadata: Metadata = pageMetadata({
  title: "Auto importieren aus der EU und den USA",
  description:
    "Direktimport von Sportwagen aus der EU und den USA nach Thalwil: Preisvergleich vorab, Einkauf, Transport, Verzollung, MFK und Übergabe. Lieferfristen und Garantie auf einen Blick.",
  path: "/import/",
});

const requestHref = "/kontakt/?anliegen=import";
const [usa, germany, ...terms] = importTerms;

export default function ImportPage() {
  return (
    <>
      <JsonLd data={faqPageJsonLd(importFaq)} />

      {/* The lower row of the container wall from the home page: the sixth one stands open, the car has arrived. */}
      <section data-surface="dark" data-hero-surface="dark" aria-labelledby="page-title" className="overflow-clip pt-16 lg:pt-0">
        <Render
          name="yard-hero"
          mobile="yard-box"
          alt="3D-Visualisierung: roter Container mit offenen Türen zwischen grauen, darin ein silbergrauer Porsche 911 GT3 RS mit Licht an"
          sizes="100vw"
          priority
          pictureClassName="ceiling"
          className="aspect-[6/5] w-full object-cover object-bottom md:aspect-[5/2] lg:max-h-[72svh] lg:object-[50%_82%]"
        />
        <Container className="grid gap-x-6 gap-y-7 pt-4 pb-16 lg:grid-cols-12 lg:items-end lg:pb-24">
          <h1 id="page-title" className="display text-d1 lg:col-span-7">
            Erst vergleichen, dann importieren.
          </h1>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-lead">Wir holen Sportwagen aus der EU und den USA. Vorher rechnen wir Ihnen aus, ob sich das lohnt.</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3">
              <ButtonLink href={requestHref} variant="brand" arrow>
                Import anfragen
              </ButtonLink>
              <TextLink href="#fristen">Fristen und Garantie</TextLink>
            </div>
          </div>
        </Container>
      </section>

      <section id="ablauf" data-surface="light" aria-labelledby="ablauf-title" className="py-section">
        <Container className="grid gap-x-6 gap-y-10 lg:grid-cols-12">
          <h2 id="ablauf-title" className="display text-d2 lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            {numberWordCapital(importDetails.length)} Schritte, und Sie warten nur auf den Schlüssel.
          </h2>
          <Steps steps={importDetails} className="lg:col-span-7 lg:col-start-6" />
        </Container>
      </section>

      <section id="fristen" data-surface="light" aria-labelledby="fristen-title" className="bg-concrete py-section">
        <Container>
          <h2 id="fristen-title" className="display text-d3">
            Fristen und Garantie
          </h2>
          <dl className="mt-10 grid gap-x-6 gap-y-10 lg:mt-14 lg:grid-cols-12">
            {[usa, germany].map((term, i) => (
              <div key={term.label} className={i === 0 ? "flex flex-col-reverse justify-end lg:col-span-7" : "flex flex-col-reverse justify-end lg:col-span-5"}>
                <dt className="mt-4 text-lead">{term.label}</dt>
                <dd className="display text-d1 whitespace-nowrap">{term.value}</dd>
              </div>
            ))}
          </dl>
          <Sheet rows={terms} className="mt-14 lg:mt-20" />
          <Todo>Lieferfristen und Garantiezeiten stammen von der alten Website, bitte bestätigen</Todo>
        </Container>
      </section>

      <section id="fragen" data-surface="light" aria-labelledby="fragen-title" className="py-section">
        <Container>
          <h2 id="fragen-title" className="display text-d2">
            Oft gefragt
          </h2>
          <Answers items={importFaq} className="mt-10 lg:mt-14" />
        </Container>
      </section>

      <ExitBar href={requestHref} note="Marke und Modell genügen für den Preisvergleich.">
        Import anfragen
      </ExitBar>
    </>
  );
}
