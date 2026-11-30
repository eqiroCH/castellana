import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { importFacts, importFaq } from "@/content/import";
import { site } from "@/content/site";
import { JsonLd } from "@/components/layout/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { CtaBand } from "@/components/sections/CtaBand";
import { Faq, faqPageJsonLd } from "@/components/sections/Faq";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { SectionHeader } from "@/components/sections/SectionHeader";

const title = "Luxus- und Sportwagen Import Schweiz";
const description =
  "Direktimport von Luxus- und Sportwagen aus der EU und den USA: ehrlicher Preisvergleich, Dokumente, Transport, Verzollung, MFK und schlüsselfertige Übergabe in Thalwil.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/import/" });

export default function ImportPage() {
  return (
    <>
      <JsonLd data={faqPageJsonLd(importFaq)} />

      <PageHero
        eyebrow="Direktimport"
        title={
          <>
            Ihr Wunschfahrzeug. <em>Aus der EU und den USA.</em>
          </>
        }
        lead="Wir vergleichen die Preise zuerst in der Schweiz, der EU und den USA – und übernehmen bei lohnendem Preisvorteil Dokumente, Transport, Verzollung und MFK bis zur schlüsselfertigen Übergabe."
        image="porsche-lake"
        imagePosition="50% 58%"
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/kontakt/?anliegen=import" icon="arrow">
            Wunschfahrzeug anfragen
          </ButtonLink>
          <ButtonLink href="#fragen" variant="outline">
            Häufige Fragen
          </ButtonLink>
        </div>
      </PageHero>

      {/* Process + Key Facts */}
      <Section tone="light" id="ablauf" aria-labelledby="ablauf-title">
        <Container>
          <SectionHeader
            id="ablauf-title"
            eyebrow="Ablauf"
            title={
              <>
                In vier Schritten <em>schlüsselfertig übergeben.</em>
              </>
            }
          />
          <ProcessSteps steps={site.importSteps} className="mt-12 md:mt-14" />

          <Reveal className="mt-12 border-t border-line pt-10 md:mt-16">
            <dl className="grid gap-8 sm:grid-cols-3">
              {importFacts.map((fact) => (
                <div key={fact.label} className="flex flex-col-reverse justify-end gap-2">
                  <dt className="text-[0.8125rem] leading-snug text-muted">
                    {fact.label}
                    {fact.note && (
                      <span className="mt-1 block text-fg/80">
                        {fact.note.prefix} {fact.note.value} {fact.note.unit}
                      </span>
                    )}
                  </dt>
                  <dd className="font-display text-[clamp(2.5rem,4vw,3.5rem)] leading-none tracking-tight text-fg tabular">
                    {fact.value}
                    <span className="ml-2 font-sans text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-muted">
                      {fact.unit}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </Container>
      </Section>

      {/* FAQ */}
      <Section tone="light" id="fragen" aria-labelledby="faq-title" className="border-t border-line">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--spacing-header)+2.5rem)]">
              <Eyebrow>Häufige Fragen</Eyebrow>
              <Heading id="faq-title" size="md" className="mt-4">
                Wichtige Antworten <em>vor dem Import.</em>
              </Heading>
              <p className="mt-4 max-w-sm text-[0.9375rem] text-muted">
                Gerne nennen wir Ihnen auf Anfrage auch Referenzadressen zufriedener Importkundinnen und -kunden.
              </p>
              <ButtonLink href={site.phone.href} variant="link" icon="arrow" className="mt-3 tabular">
                {site.phone.display}
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-7 lg:col-start-6" delay={60}>
            <Faq items={importFaq} name="import-faq" />
          </Reveal>
        </Container>
      </Section>

      <CtaBand
        id="import-cta-title"
        eyebrow="Import anfragen"
        title={
          <>
            Welches Fahrzeug <em>dürfen wir prüfen?</em>
          </>
        }
        lead="Nennen Sie uns Marke und Modell – wir prüfen unverbindlich, ob sich ein Import gegenüber dem Schweizer Markt lohnt."
      >
        <ButtonLink href="/kontakt/?anliegen=import" icon="arrow">
          Wunschfahrzeug anfragen
        </ButtonLink>
        <ButtonLink href="/fahrzeuge/" variant="outline">
          Bestand ansehen
        </ButtonLink>
      </CtaBand>
    </>
  );
}
