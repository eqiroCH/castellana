import type { CSSProperties } from "react";
import { site } from "@/content/site";
import { CarStage } from "@/components/intro/CarStage";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

const trust = [
  { value: `${site.rating.value}`, suffix: "★", label: "Google-Bewertung" },
  { value: `${site.rating.count}`, label: "Bewertungen" },
  { value: `${site.stock.cars}`, label: "Fahrzeuge im Bestand" },
  { value: "Garantie", label: "Unfallfrei & ab MFK" },
];

/** Simultaneous gentle stagger right from 0s alongside the rolling-in 3D Porsche. */
const at = (ms: number) => ({ "--copy-delay": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section
      data-hero=""
      data-surface="light"
      aria-labelledby="hero-title"
      className="tone-light relative isolate flex min-h-[100svh] flex-col overflow-hidden"
      style={{
        background:
          "radial-gradient(76% 66% at 84% 12%, #FAF7F0 0%, rgba(250, 247, 240, 0) 68%), linear-gradient(135deg, #F8F5EE 0%, #F3EFE6 48%, #E7E0D3 100%)",
      }}
    >
      <CarStage />

      {/* Subtle architectural daylight falloff behind copy without dimming the 3D Porsche */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1]">
        <div className="absolute inset-x-0 bottom-0 h-[50%] bg-gradient-to-t from-[#F3EFE6] from-28% via-[#F3EFE6]/80 to-transparent md:hidden" />
        <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(243,239,230,0.9)_0%,rgba(243,239,230,0.58)_28%,rgba(243,239,230,0)_50%)] md:block" />
      </div>

      <Container className="relative z-10 flex flex-1 flex-col justify-end pb-8 pt-56 md:justify-center md:pb-14 md:pt-32">
        <div className="max-w-xl md:max-w-[36rem]">
          <div data-copy="" style={at(60)}>
            <Eyebrow>Thalwil am Zürichsee</Eyebrow>
          </div>
          <h1 id="hero-title" data-copy="" style={at(130)} className="mt-4 font-display text-display-xl text-fg md:mt-6 md:text-display-2xl">
            <span className="block">Automobile</span>
            <span className="block">Leidenschaft.</span>
            <em className="block italic text-[#AD3021]">Seit {site.history.since}.</em>
          </h1>
          <p data-copy="" style={at(210)} className="mt-4 max-w-md text-lead text-muted md:mt-6">
            Premium-, Luxus- und Sportfahrzeuge von Porsche bis Ferrari – rund {site.stock.onSite} Fahrzeuge vor Ort,
            Direktimport und Kommissionsverkauf. Persönlich beraten von der Familie Castellana.
          </p>
          <div data-copy="" style={at(290)} className="mt-6 flex flex-col gap-3 sm:flex-row md:mt-9">
            <ButtonLink href="/fahrzeuge/" icon="arrow" className="max-sm:w-full">
              Fahrzeuge entdecken
            </ButtonLink>
            <ButtonLink href="/kontakt/" variant="outline" className="max-sm:w-full">
              Termin vereinbaren
            </ButtonLink>
          </div>
        </div>

        <dl data-copy="" style={at(370)} className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-5 md:mt-16 md:grid-cols-4 md:pt-6">
          {trust.map((item, i) => (
            <div key={item.label} className={`${i < 2 ? "flex" : "hidden md:flex"} flex-col-reverse justify-end gap-1.5`}>
              <dt className="text-[0.75rem] text-muted">{item.label}</dt>
              <dd className="font-display text-[1.75rem] leading-none tracking-tight text-fg tabular md:text-[2rem]">
                {item.value}
                {item.suffix && (
                  <span aria-hidden="true" className="ml-1 align-[0.35em] text-[0.55em] text-brand">
                    {item.suffix}
                  </span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
