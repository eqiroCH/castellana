import type { Metadata } from "next";
import { addressLine, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { ContactDetails } from "@/components/contact/ContactDetails";
import { LocationSection } from "@/components/contact/LocationSection";
import { ContactForm } from "@/components/forms/ContactForm";
import { JsonLd } from "@/components/layout/JsonLd";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

const title = "Kontakt & Anfahrt";
const description = `Probefahrt, Rückruf oder Beratung: Schreiben Sie uns oder besuchen Sie die ${site.name}, ${addressLine}. Telefon ${site.phone.display}.`;

export const metadata: Metadata = pageMetadata({ title, description, path: "/kontakt/" });

export default function KontaktPage() {
  return (
    <>
      <section data-surface="light" className="tone-light pt-28 pb-16 md:pt-34 md:pb-22" aria-labelledby="page-title">
        <Container>
          <div className="border-b border-line pb-8 md:pb-10">
            <Eyebrow className="hero-fade">Kontakt</Eyebrow>
            <h1 id="page-title" className="hero-fade mt-4 font-display text-display-lg text-fg md:text-display-xl">
              Wir freuen uns auf Ihre Nachricht.
            </h1>
          </div>

          <div id="anfrage" className="mt-10 grid gap-14 lg:mt-14 lg:grid-cols-12 lg:gap-10">
            <Reveal className="lg:col-span-7">
              <ContactForm />
            </Reveal>

            <aside aria-label="Kontaktangaben" className="lg:col-span-4 lg:col-start-9">
              <div className="lg:sticky lg:top-28">
                <ContactDetails />
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <LocationSection />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: `${title} – ${site.name}`,
          url: `${site.url}/kontakt/`,
          inLanguage: "de-CH",
          about: { "@id": `${site.url}/#dealer` },
        }}
      />
    </>
  );
}
