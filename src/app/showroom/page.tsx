import type { Metadata } from "next";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { showroomDirections, showroomPhotos } from "@/content/showroom";
import { CtaBand } from "@/components/sections/CtaBand";
import { Gallery } from "@/components/sections/Gallery";
import { PageHero } from "@/components/sections/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { getStock } from "@/content/vehicles";

const description = `Showroom in Thalwil am Zürichsee: ${getStock().total} Fahrzeuge im Bestand, Lagerhalle mit über ${site.stock.warehouse} aufbereiteten Fahrzeugen, persönliche Beratung und Probefahrt.`;

export const metadata: Metadata = pageMetadata({
  title: "Showroom in Thalwil",
  description,
  path: "/showroom/",
});

const testDrive = "/kontakt/?anliegen=probefahrt";

export default function ShowroomPage() {
  return (
    <>
      <PageHero
        eyebrow="Showroom Thalwil"
        title={
          <>
            Klein, aber fein. <em>Mit heimischer Atmosphäre.</em>
          </>
        }
        lead={`In unserem Showroom in Thalwil und der angrenzenden Lagerhalle stehen ${getStock().total} aufbereitete Fahrzeuge für Sie bereit – zum Entdecken und Probefahren in Ruhe.`}
        image="showroom-mclaren"
        imagePosition="50% 55%"
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={testDrive} icon="arrow">
            Probefahrt vereinbaren
          </ButtonLink>
          <ButtonLink href="/fahrzeuge/" variant="outline">
            Bestand ansehen
          </ButtonLink>
        </div>
      </PageHero>

      {/* Gallery */}
      <Section tone="light" aria-label="Showroom-Galerie">
        <Container>
          <Gallery photos={showroomPhotos} label="Showroom-Galerie">
            <Reveal className="flex h-full flex-col justify-between gap-6 border-t border-line-strong pt-6 max-lg:mt-8 lg:ml-5 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-1">
              <div>
                <p className="font-display text-display-sm text-fg">
                  Über {site.stock.warehouse} weitere Fahrzeuge in unserer Halle vor Ort.
                </p>
                <p className="mt-3 max-w-sm text-[0.9375rem] text-muted">
                  Gerne zeigen wir Ihnen bei Ihrem Besuch auch Modelle aus unserer Lagerhalle. Aktuell sind{" "}
                  {site.stock.cars} Fahrzeuge online inseriert.
                </p>
              </div>
              <ButtonLink href="/fahrzeuge/" variant="outline" icon="arrow" className="self-start">
                Alle {site.stock.cars} Fahrzeuge
              </ButtonLink>
            </Reveal>
          </Gallery>
        </Container>
      </Section>

      {/* Arrival */}
      <Section tone="light" id="anfahrt" aria-labelledby="anfahrt-title" className="border-t border-line">
        <Container className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-12">
          <Reveal className="lg:col-span-6">
            <figure>
              <div className="relative aspect-[1170/441] overflow-hidden border border-line bg-surface">
                <Photo media="fassade-schild" sizes="(min-width: 1024px) 50vw, 100vw" className="size-full object-cover" />
              </div>
              <figcaption className="mt-3 text-sm text-muted">
                Erkennbar am beleuchteten roten Quadrat an der {site.address.street} in {site.address.city}.
              </figcaption>
            </figure>
          </Reveal>

          <Reveal className="lg:col-span-5 lg:col-start-8" delay={60}>
            <Eyebrow>Anfahrt</Eyebrow>
            <Heading id="anfahrt-title" size="md" className="mt-4">
              15 Minuten <em>von Zürich.</em>
            </Heading>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {showroomDirections.map((item) => (
                <li key={item.title} className="py-4">
                  <h3 className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-fg">{item.title}</h3>
                  <p className="mt-1.5 text-[0.9375rem] text-muted">{item.text}</p>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={site.links.googleRoute}>Route in Google Maps</ButtonLink>
              <ButtonLink href={site.links.appleMaps} variant="outline">
                Apple Karten
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </Section>

      <CtaBand
        eyebrow="Probefahrt"
        title={
          <>
            Wunschfahrzeug <em>vor Ort erleben.</em>
          </>
        }
      >
        <ButtonLink href={testDrive} icon="arrow">
          Termin vereinbaren
        </ButtonLink>
        <ButtonLink href={site.phone.href} variant="outline" className="tabular">
          {site.phone.display}
        </ButtonLink>
      </CtaBand>
    </>
  );
}
