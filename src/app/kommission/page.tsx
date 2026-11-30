import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { commissionArguments, commissionSteps } from "@/content/kommission";
import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { SectionHeader } from "@/components/sections/SectionHeader";

const title = "Auto auf Kommission verkaufen in Thalwil";
const description =
  "Kommissionsverkauf in Thalwil am Zürichsee: Wir verkaufen Ihr Fahrzeug professionell – mit Leasing, Garantie und Eintausch für Ihre Käuferschaft.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/kommission/" });

const offerHref = "/kontakt/?anliegen=kommission";

export default function KommissionPage() {
  return (
    <>
      <PageHero
        eyebrow="Kommissionsverkauf"
        title={
          <>
            Wir verkaufen Ihr Fahrzeug. <em>Von A bis Z.</em>
          </>
        }
        lead="Wie ein Immobilienbroker beim Hausverkauf übernehmen wir Aufbereitung, Vermarktung, Anfragen und Probefahrten – mit Leasing, Garantie und Eintausch, die ein Privatverkauf nicht bieten kann."
        image="amg-gt-wide"
        imagePosition="50% 62%"
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={offerHref} icon="arrow">
            Fahrzeug anbieten
          </ButtonLink>
          <ButtonLink href="#ablauf" variant="outline">
            Ablauf ansehen
          </ButtonLink>
        </div>
      </PageHero>

      {/* Five arguments */}
      <Section tone="light" aria-labelledby="vorteile-title">
        <Container className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-12">
          <Reveal className="lg:sticky lg:top-28 lg:col-span-5">
            <Eyebrow>Vorteile gegenüber Privatverkauf</Eyebrow>
            <Heading id="vorteile-title" className="mt-4 md:mt-5">
              Fünf Gründe, <em>uns den Verkauf zu überlassen.</em>
            </Heading>
            <blockquote className="mt-8 border-t border-line pt-6 font-display text-2xl text-fg">
              «{site.commission.quote.text}»
              <footer className="mt-2 font-sans text-xs font-medium uppercase tracking-[0.14em] text-muted">
                — {site.commission.quote.author}
              </footer>
            </blockquote>
          </Reveal>

          <ol className="divide-y divide-line border-y border-line lg:col-span-6 lg:col-start-7">
            {commissionArguments.map((item, i) => (
              <Reveal
                as="li"
                key={item.title}
                delay={i * 50}
                className="grid gap-2 py-6 sm:grid-cols-[3rem_1fr] sm:gap-5"
              >
                <span aria-hidden="true" className="font-display text-xl text-subtle tabular">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-display-sm text-fg">{item.title}</h3>
                  <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted">
                    <strong className="font-medium text-fg">{item.lead}</strong> {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Process */}
      <Section tone="light" id="ablauf" aria-labelledby="ablauf-title" className="border-t border-line">
        <Container>
          <SectionHeader
            id="ablauf-title"
            eyebrow="Ablauf"
            title={
              <>
                Vom ersten Gespräch <em>bis zur Auszahlung.</em>
              </>
            }
          />
          <ProcessSteps steps={commissionSteps} className="mt-12 md:mt-14" />
        </Container>
      </Section>

      <CtaBand
        id="kommission-cta-title"
        eyebrow="Fahrzeug anbieten"
        title={
          <>
            Bereit für den Verkauf? <em>Senden Sie uns die Eckdaten.</em>
          </>
        }
        lead="Marke, Modell, Jahrgang und Kilometerstand genügen für eine erste Einschätzung."
      >
        <ButtonLink href={offerHref} icon="arrow">
          Fahrzeug anbieten
        </ButtonLink>
        <ButtonLink href={site.phone.href} variant="outline" className="tabular">
          {site.phone.display}
        </ButtonLink>
      </CtaBand>
    </>
  );
}
