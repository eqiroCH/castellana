import type { Metadata } from "next";
import { addressLine, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { ContactDetails } from "@/components/contact/ContactDetails";
import { ContactForm } from "@/components/forms/ContactForm";
import { JsonLd } from "@/components/layout/JsonLd";
import { PageHead } from "@/components/sections/PageHead";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/TextLink";
import { Todo } from "@/components/ui/Todo";

const title = "Kontakt und Anfahrt";

export const metadata: Metadata = pageMetadata({
  title,
  description: `Termin, Probefahrt, Rückruf oder Bewertung: So erreichen Sie die ${site.name}, ${addressLine}. Telefon ${site.phone.display}.`,
  path: "/kontakt/",
});

export default function KontaktPage() {
  return (
    <>
      <PageHead title="Reden wir über Autos." lead="Am schnellsten geht es am Telefon. Sie können uns auch schreiben, wir antworten Ihnen oder rufen zurück." />

      <section id="anfrage" data-surface="light" aria-label="Kontaktformular und Kontaktangaben" className="pb-section">
        <Container className="grid gap-x-6 gap-y-14 lg:grid-cols-12">
          <div className="border-t border-fg pt-8 lg:col-span-6 lg:pt-10">
            <ContactForm />
          </div>
          <aside aria-label="Kontaktangaben" className="border-t border-fg pt-8 max-lg:order-first lg:col-span-4 lg:col-start-9 lg:pt-10">
            <ContactDetails className="lg:sticky lg:top-28" />
          </aside>
        </Container>
      </section>

      <section id="anfahrt" data-surface="light" aria-labelledby="anfahrt-title" className="bg-concrete py-section">
        <Container className="grid gap-x-6 gap-y-10 lg:grid-cols-12">
          <h2 id="anfahrt-title" className="display text-d2 lg:col-span-5">
            So kommen Sie hin
          </h2>
          <div className="lg:col-span-7">
            <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
              <div className="border-t border-fg pt-4">
                <h3 className="display text-d4">Mit dem Auto</h3>
                <p className="mt-3">
                  Thalwil liegt am linken Ufer des Zürichsees, südlich von Zürich. Parkieren können Sie direkt bei uns.
                </p>
                <Todo>Parkplätze vor Ort?</Todo>
              </div>
              <div className="border-t border-fg pt-4">
                <h3 className="display text-d4">Mit dem Zug</h3>
                <p className="mt-3">Mit der S-Bahn bis Bahnhof Thalwil. Von dort sind es zu Fuss gut 20 Minuten.</p>
              </div>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3">
              <ButtonLink href={site.links.googleRoute} variant="solid">
                Route in Google Maps
              </ButtonLink>
              <TextLink href={site.links.appleMaps}>Route in Apple Karten</TextLink>
            </div>
            <Todo kind="bild">Statische Karte oder Foto der Einfahrt</Todo>
          </div>
        </Container>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: `${title}, ${site.name}`,
          url: `${site.url}/kontakt/`,
          inLanguage: "de-CH",
          about: { "@id": `${site.url}/#dealer` },
        }}
      />
    </>
  );
}
