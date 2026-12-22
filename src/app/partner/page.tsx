import type { Metadata } from "next";
import { financePoints, leasingExamples } from "@/content/partner";
import { site } from "@/content/site";
import { leasingNotice } from "@/content/vehicles";
import { formatChf } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { ExitBar } from "@/components/sections/ExitBar";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Render } from "@/components/ui/Render";

export const metadata: Metadata = pageMetadata({
  title: "Leasing, Finanzierung und Partner",
  description:
    "Leasing über Alphera Financial Services, Finanzierung und Eintausch bei Castellana in Thalwil. Mit Beispielraten aus dem Bestand und allen Partnern samt Adresse und Telefon.",
  path: "/partner/",
});

const requestHref = "/kontakt/?anliegen=finanzierung";

export default function PartnerPage() {
  return (
    <>
      <section data-surface="dark" data-hero-surface="dark" aria-labelledby="page-title" className="grid overflow-clip pt-16 lg:min-h-[min(100svh,56vw)] lg:grid-cols-2 lg:pt-header">
        <div className="flex items-end px-gutter pt-8 pb-14 lg:pt-16 lg:pr-10 lg:pb-20 2xl:pl-[max(var(--spacing-gutter),calc((100vw-100rem)/2+var(--spacing-gutter)))]">
          <div>
            <h1 id="page-title" className="display text-d2">
              Bar, in Raten oder mit Ihrem alten Auto.
            </h1>
            <p className="mt-7 max-w-[26em] text-lead">Wie Sie bezahlen, entscheiden Sie. Wir rechnen Ihnen jede Variante durch.</p>
            <ButtonLink href={requestHref} variant="brand" arrow className="mt-8">
              Rate berechnen lassen
            </ButtonLink>
          </div>
        </div>
        <Render
          name="wheel"
          alt="3D-Visualisierung: Vorderrad eines silbergrauen Porsche 911 GT3 RS mit rotem Bremssattel"
          sizes="(min-width: 1120px) 50vw, 100vw"
          priority
          pictureClassName="block max-lg:order-first"
          className="size-full object-cover object-[74%_50%] max-lg:aspect-square sm:max-lg:aspect-[16/9]"
        />
      </section>

      <section id="finanzierung" data-surface="light" aria-labelledby="finanzierung-title" className="py-section">
        <Container>
          <h2 id="finanzierung-title" className="sr-only">
            Leasing, Finanzierung, Eintausch
          </h2>
          <ul className="grid gap-x-6 gap-y-10 lg:grid-cols-3">
            {financePoints.map((point) => (
              <li key={point.title} className="border-t border-fg pt-5 lg:pr-8">
                <h3 className="display text-d3">{point.title}</h3>
                <p className="mt-4 max-w-[34em]">{point.text}</p>
              </li>
            ))}
          </ul>

          <div className="mt-section grid gap-x-6 gap-y-8 lg:grid-cols-12">
            <h2 className="display text-d3 lg:col-span-4">So sieht das bei Autos aus unserem Bestand aus</h2>
            <div className="lg:col-span-8">
              <table className="w-full text-left">
                <caption className="sr-only">Beispiele für Leasingraten aus aktuellen Inseraten</caption>
                <thead>
                  <tr className="border-b border-fg text-small text-muted">
                    <th scope="col" className="pb-3 font-[420]">
                      Fahrzeug
                    </th>
                    <th scope="col" className="pr-4 pb-3 text-right font-[420] max-sm:hidden">
                      Kaufpreis
                    </th>
                    <th scope="col" className="pb-3 text-right font-[420]">
                      Leasing pro Monat*
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {leasingExamples.map((v) => (
                    <tr key={v.id} className="border-b border-line align-middle">
                      <th scope="row" className="py-5 pr-4 font-[420]">
                        <span className="block text-small text-muted">{v.make}</span>
                        <span className="text-d4 font-[560]">{v.model}</span>
                        <span className="mt-1 block text-small text-muted tabular sm:hidden">Kaufpreis {formatChf(v.priceChf)}</span>
                      </th>
                      <td className="py-5 pr-4 text-right whitespace-nowrap tabular max-sm:hidden">{formatChf(v.priceChf)}</td>
                      <td className="display py-5 text-right text-d3 whitespace-nowrap tabular">ab {formatChf(v.leasingFromChf)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-6 max-w-[40em] text-small text-muted">* {leasingNotice}</p>
            </div>
          </div>
        </Container>
      </section>

      <section id="partner-netzwerk" data-surface="light" aria-labelledby="partner-title" className="bg-concrete py-section">
        <Container>
          <h2 id="partner-title" className="display text-d2">
            Unsere Partner
          </h2>
          <ul className="mt-10 border-t border-fg lg:mt-14">
            {site.partners.map((partner) => (
              <li key={partner.name} className="grid gap-x-6 gap-y-1 border-b border-line py-6 sm:grid-cols-2 lg:grid-cols-12 lg:items-baseline lg:py-8">
                <h3 className="display text-d3 sm:col-span-2 lg:col-span-6">{partner.name}</h3>
                <p className="text-muted lg:col-span-3">{partner.role}</p>
                <address className="not-italic lg:col-span-3">
                  {partner.address}
                  <br />
                  <a href={partner.phone.href} className="link inline-flex min-h-11 items-center">
                    {partner.phone.display}
                  </a>
                </address>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ExitBar href={requestHref} note="Mit Fahrzeug, Anzahlung und Laufzeit geht es am schnellsten.">
        Rate berechnen lassen
      </ExitBar>
    </>
  );
}
