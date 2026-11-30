import type { Metadata } from "next";
import { Fragment } from "react";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { creditNotice, financePoints, leasingExamples } from "@/content/partner";
import { formatChf, formatChfRound, formatNumber } from "@/lib/format";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { PartnerCards } from "@/components/sections/PartnerCards";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

const description =
  "Leasing und Finanzierung über Alphera Financial Services (BMW Group) sowie unsere Partner Mercedes-Benz Automobile AG, The RE/MAX Collection und SEESICHT Media AG.";

export const metadata: Metadata = pageMetadata({
  title: "Partner, Leasing & Finanzierung",
  description,
  path: "/partner/",
});

const lowestRate = leasingExamples[0]?.leasingFromChf;
const offerHref = "/kontakt/?anliegen=kaufinteresse";

export default function PartnerPage() {
  return (
    <>
      <PageHero
        eyebrow="Partner & Finanzierung"
        title={
          <>
            Bequem finanziert. <em>Stark vernetzt.</em>
          </>
        }
        lead="Leasing und Finanzierung über Alphera Financial Services (BMW Group) sowie ausgewählte Partner aus der Region Zürichsee."
        image="porsche-cockpit-wide"
        imagePosition="50% 40%"
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={offerHref} icon="arrow">
            Offerte anfragen
          </ButtonLink>
          <ButtonLink href="#partner-netzwerk" variant="outline">
            Unsere Partner
          </ButtonLink>
        </div>
      </PageHero>

      {/* Finance */}
      <Section tone="light" id="finanzierung" aria-labelledby="finance-title">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <Reveal>
              <Eyebrow>Finanzierung & Leasing</Eyebrow>
              <Heading id="finance-title" className="mt-4 md:mt-5">
                Massgeschneiderte <em>Konditionen.</em>
              </Heading>
            </Reveal>
            <ul className="mt-8 border-b border-line">
              {financePoints.map((point, i) => (
                <Reveal
                  as="li"
                  key={point.title}
                  delay={i * 60}
                  className="grid gap-2 border-t border-line py-5 sm:grid-cols-[9rem_1fr] sm:gap-6"
                >
                  <h3 className="font-display text-[1.4375rem] leading-tight text-fg">{point.title}</h3>
                  <p className="max-w-md text-[0.9375rem] text-muted">{point.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal className="lg:col-span-5 lg:col-start-8" delay={80}>
            <div className="border border-line bg-surface p-6 sm:p-8">
              <Eyebrow>Beispiele aus dem Bestand</Eyebrow>
              {lowestRate !== undefined && (
                <p className="mt-6 flex flex-wrap items-baseline gap-x-2.5 text-sm text-muted">
                  <span>Leasing ab CHF</span>
                  <span className="font-display text-[clamp(3.25rem,5vw,4.5rem)] leading-none tracking-tight text-fg tabular">
                    {formatNumber(lowestRate)}.–
                  </span>
                  <span>/ Monat</span>
                </p>
              )}

              <table className="mt-8 w-full text-[0.9375rem]" aria-label="Beispiele für Leasingraten aus aktuellen Inseraten">
                <thead>
                  <tr className="text-left text-[0.6875rem] uppercase tracking-[0.18em] text-subtle">
                    <th scope="col" className="pb-3 font-semibold">
                      Fahrzeug
                    </th>
                    <th scope="col" className="pb-3 text-right font-semibold max-sm:hidden">
                      Preis
                    </th>
                    <th scope="col" className="pb-3 text-right font-semibold">
                      Leasing ab
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {leasingExamples.map((vehicle) => (
                    <tr key={vehicle.id} className="border-t border-line align-top">
                      <th scope="row" className="py-3.5 pr-4 text-left font-normal">
                        <span className="block text-[0.75rem] text-subtle">{vehicle.make}</span>
                        <span className="text-fg">
                          {vehicle.model.split(" ").map((word, w) => (
                            <Fragment key={w}>
                              {w > 0 && " "}
                              <span className="whitespace-nowrap">{word}</span>
                            </Fragment>
                          ))}
                        </span>
                      </th>
                      <td className="py-3.5 pr-4 text-right text-muted tabular max-sm:hidden">{formatChf(vehicle.priceChf)}</td>
                      <td className="whitespace-nowrap py-3.5 text-right text-fg tabular">{formatChfRound(vehicle.leasingFromChf)}/Mt.</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <p className="mt-5 border-t border-line pt-5 text-[0.8125rem] leading-relaxed text-subtle">
                Beispielraten abhängig von Laufzeit, Anzahlung und Bonität. {creditNotice}
              </p>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Network */}
      <Section tone="light" id="partner-netzwerk" aria-labelledby="network-title" className="border-t border-line">
        <Container>
          <SectionHeader
            id="network-title"
            eyebrow="Netzwerk"
            title={
              <>
                Unsere <em>Partner.</em>
              </>
            }
          />
          <div className="mt-12 md:mt-14">
            <PartnerCards partners={site.partners} />
          </div>
        </Container>
      </Section>

      <CtaBand
        eyebrow="Individuelle Offerte"
        title={
          <>
            Unverbindlich <em>berechnen lassen.</em>
          </>
        }
      >
        <ButtonLink href={offerHref} icon="arrow">
          Offerte anfragen
        </ButtonLink>
        <ButtonLink href="/fahrzeuge/" variant="outline">
          Fahrzeuge ansehen
        </ButtonLink>
      </CtaBand>
    </>
  );
}
