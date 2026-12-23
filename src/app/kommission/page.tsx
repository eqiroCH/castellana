import type { Metadata } from "next";
import { commissionComparison, commissionSteps } from "@/content/kommission";
import { pageMetadata } from "@/lib/metadata";
import { ExitBar } from "@/components/sections/ExitBar";
import { Stage } from "@/components/sections/Stage";
import { Steps } from "@/components/sections/Steps";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Render } from "@/components/ui/Render";
import { Todo } from "@/components/ui/Todo";

export const metadata: Metadata = pageMetadata({
  title: "Auto in Kommission verkaufen",
  description:
    "Sie möchten Ihr Auto verkaufen? Castellana in Thalwil bereitet es auf, inseriert es, übernimmt Anrufe und Probefahrten und bietet Käufern Leasing, Garantie und Eintausch.",
  path: "/kommission/",
});

const requestHref = "/kontakt/?anliegen=kommission";

export default function KommissionPage() {
  return (
    <>
      <Stage
        desk="desk-leer-nacht"
        mob="mob-leer-nacht"
        alt="3D-Visualisierung: leerer, beleuchteter Platz unter dem Castellana-Schild im Showroom"
        title={
          <>
            Dieser Platz <br />
            ist frei für <br />
            Ihr Auto.
          </>
        }
        lead="Wir verkaufen es in Ihrem Auftrag, im Showroom in Thalwil und auf AutoScout24."
        actions={
          <>
            <ButtonLink href={requestHref} variant="brand" arrow>
              Fahrzeug bewerten lassen
            </ButtonLink>
            <ButtonLink href="#ablauf" variant="outline" className="hero-second">
              Ablauf ansehen
            </ButtonLink>
          </>
        }
      />

      <section data-surface="light" aria-labelledby="vergleich-title" className="py-section">
        <Container>
          <h2 id="vergleich-title" className="display max-w-[16em] text-d2">
            Privat verkaufen oder über uns?
          </h2>
          <table className="mt-10 w-full border-collapse text-left max-sm:text-[1rem] max-[22.5rem]:text-small lg:mt-14">
            <thead>
              <tr className="align-bottom">
                <td className="w-[43%] border-b border-fg sm:w-[40%] lg:w-[44%]" />
                <th scope="col" className="w-[26%] border-b border-fg px-2 pb-4 max-[22.5rem]:px-1 font-[420] sm:w-[28%] sm:px-6">
                  Privat
                </th>
                <th scope="col" className="border-b border-slate-line bg-slate px-3 pt-5 pb-4 max-[22.5rem]:px-2 font-[560] text-on-slate sm:px-6">
                  <span className="mr-3 inline-block size-2.5 bg-brand max-sm:mb-2 max-sm:block" aria-hidden="true" />
                  Castellana
                </th>
              </tr>
            </thead>
            <tbody>
              {commissionComparison.map((row) => (
                <tr key={row.label}>
                  <th scope="row" className="border-b border-line py-5 pr-2 max-[22.5rem]:pr-1 font-[420] text-pretty hyphens-manual lg:text-lead">
                    {row.label}
                  </th>
                  <td className="border-b border-line px-2 py-5 text-muted max-[22.5rem]:px-1 sm:px-6 lg:text-lead">{row.private}</td>
                  <td className="display border-b border-slate-line bg-slate px-3 py-5 text-d4 max-[22.5rem]:px-2 text-on-slate sm:px-6 lg:text-d3">{row.us}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Container>
      </section>

      <section id="ablauf" data-surface="light" aria-labelledby="ablauf-title" className="grid bg-concrete lg:grid-cols-2">
        <Render
          name="stand"
          alt="3D-Visualisierung: Ständer mit einem unausgefüllten Datenblatt für «Ihr Auto», dahinter der leere Platz im Showroom"
          sizes="(min-width: 1120px) 50vw, 100vw"
          pictureClassName="block"
          className="w-full object-cover max-lg:aspect-[4/5] sm:max-lg:aspect-[16/9] lg:sticky lg:top-0 lg:h-svh"
        />
        <div className="px-gutter py-section lg:pl-16 xl:pl-24 2xl:pr-[max(var(--spacing-gutter),calc((100vw-100rem)/2+var(--spacing-gutter)))]">
          <h2 id="ablauf-title" className="display text-d2">
            So läuft der Verkauf ab
          </h2>
          <Steps steps={commissionSteps} className="mt-10 lg:mt-14" />
          <Todo>Ablauf der Bewertung, Mindestdauer, Kommissionssatz und Zeitpunkt der Auszahlung</Todo>
        </div>
      </section>

      <ExitBar href={requestHref} note="Marke, Modell, Jahrgang und Kilometerstand genügen für den Anfang.">
        Fahrzeug bewerten lassen
      </ExitBar>
    </>
  );
}
