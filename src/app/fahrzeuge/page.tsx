import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { AutoScoutWidget } from "@/components/vehicles/AutoScoutWidget";

const title = "Sportwagen & Luxusautos kaufen in Thalwil";
const description = `Rund ${site.stock.cars} Premium-, Luxus- und Sportfahrzeuge live im Bestand: Porsche, Ferrari, Mercedes-AMG, Lamborghini und mehr – garantiert unfallfrei, ab MFK, mit Werksgarantie oder 12 Monaten Garantie.`;

export const metadata: Metadata = pageMetadata({ title, description, path: "/fahrzeuge/" });

export default function FahrzeugePage() {
  return (
    <>
      <section data-surface="light" className="tone-light pt-28 pb-10 md:pt-34 md:pb-12" aria-labelledby="page-title">
        <Container>
          <div className="flex flex-col gap-6 border-b border-line pb-8 lg:flex-row lg:items-end lg:justify-between lg:pb-10">
            <div className="max-w-3xl">
              <Eyebrow className="hero-fade">Fahrzeugbestand</Eyebrow>
              <h1 id="page-title" className="hero-fade mt-4 font-display text-display-lg text-fg md:text-display-xl">
                {site.stock.cars} Fahrzeuge in Thalwil.
              </h1>
              <p className="hero-fade mt-4 max-w-2xl text-lead text-muted">
                {site.quality.statement}
              </p>
            </div>
            <div className="hero-fade flex flex-wrap items-center gap-4">
              <ButtonLink href="/kontakt/?anliegen=probefahrt" variant="outline" size="sm">
                Probefahrt vereinbaren
              </ButtonLink>
            </div>
          </div>

          <AutoScoutWidget className="mt-8 md:mt-10" />
        </Container>
      </section>

      <Section tone="light" aria-label="Import und Finanzierung" className="border-t border-line">
        <Container className="grid gap-10 md:grid-cols-2 md:gap-12">
          <Reveal className="flex flex-col justify-between border-t border-line-strong pt-6">
            <div>
              <Eyebrow>Direktimport</Eyebrow>
              <Heading size="sm" className="mt-3">
                Wunschfahrzeug nicht im Bestand?
              </Heading>
              <p className="mt-3 max-w-lg text-[0.9375rem] leading-relaxed text-muted">
                Wir beschaffen Ihr Wunschmodell aus der EU oder den USA – inklusive Preisvergleich, Transport,
                Verzollung und MFK bis zur schlüsselfertigen Übergabe in Thalwil.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <ButtonLink href="/kontakt/?anliegen=import" size="sm" icon="arrow">
                Wunschfahrzeug anfragen
              </ButtonLink>
              <ButtonLink href="/import/" variant="link">
                Ablauf ansehen
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={60} className="flex flex-col justify-between border-t border-line-strong pt-6">
            <div>
              <Eyebrow>Finanzierung & Eintausch</Eyebrow>
              <Heading size="sm" className="mt-3">
                Leasing, Finanzierung & Inzahlungnahme
              </Heading>
              <p className="mt-3 max-w-lg text-[0.9375rem] leading-relaxed text-muted">
                Massgeschneiderte Offerten über Alphera Financial Services (BMW Group). Ihr bisheriges Fahrzeug nehmen
                wir gerne in Zahlung.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <ButtonLink href="/partner/#finanzierung" variant="outline" size="sm" icon="arrow">
                Konditionen & Beispiele
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
