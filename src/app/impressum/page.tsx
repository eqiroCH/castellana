import type { Metadata } from "next";
import type { ReactNode } from "react";
import { addressLine, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { LegalFacts, LegalSection, LegalSubheading } from "@/components/legal/Legal";
import { PageHead } from "@/components/sections/PageHead";
import { Container } from "@/components/ui/Container";

const title = "Impressum";
const description = `Impressum der ${site.legal.company}, ${addressLine}: Kontakt, Handelsregister, UID, Haftungsausschluss und Bildnachweis.`;

export const metadata: Metadata = pageMetadata({ title, description, path: "/impressum/" });

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} {...external}>
      {children}
      <span className="sr-only"> (öffnet in neuem Fenster)</span>
    </a>
  );
}

export default function ImpressumPage() {
  return (
    <>
      <PageHead title="Impressum" />

      <section data-surface="light" aria-label="Angaben" className="pb-section">
        <Container>
          <LegalSection id="betreiberin" title="Betreiberin">
            <address className="not-italic">
              <strong>{site.legal.company}</strong>
              <br />
              {site.address.street}
              <br />
              {site.address.zip} {site.address.city}
              <br />
              {site.address.country}
            </address>
            <LegalFacts
              rows={[
                {
                  label: "Telefon",
                  value: (
                    <a href={site.phone.href} className="whitespace-nowrap">
                      {site.phone.display}
                    </a>
                  ),
                },
                { label: "E-Mail", value: <a href={site.email.href}>{site.email.display}</a> },
                { label: "Website", value: site.domain },
              ]}
            />
          </LegalSection>

          <LegalSection id="vertretung" title="Vertretungsberechtigte Person">
            <p>
              <strong>{site.owner.name}</strong>, Geschäftsführer
            </p>
          </LegalSection>

          <LegalSection id="handelsregister" title="Handelsregister">
            <LegalFacts
              rows={[
                { label: "Rechtsform", value: site.legal.form },
                { label: "Sitz", value: site.legal.seat },
                {
                  label: "Eintrag",
                  value: (
                    <>
                      {site.legal.commercialRegister.office}, <span className="whitespace-nowrap">{site.legal.commercialRegister.number}</span>
                    </>
                  ),
                },
                { label: "UID", value: <span className="tabular">{site.legal.uid}</span> },
              ]}
            />
          </LegalSection>

          <LegalSection id="haftung" title="Haftungsausschluss">
            <LegalSubheading>Inhalte dieser Website</LegalSubheading>
            <p>
              Wir erstellen die Inhalte dieser Website mit grösster Sorgfalt. Für die Richtigkeit, Vollständigkeit und
              Aktualität der Informationen übernehmen wir jedoch keine Gewähr. Fahrzeugangaben, Preise, Leasingbeispiele
              und Verfügbarkeiten sind unverbindlich; Irrtümer, Preisänderungen und Zwischenverkauf bleiben vorbehalten.
              Massgebend sind ausschliesslich die Angaben im Kaufvertrag.
            </p>
            <p>
              Haftungsansprüche für Schäden materieller oder immaterieller Art, die aus dem Zugriff auf diese Website, der
              Nutzung oder Nichtnutzung der veröffentlichten Informationen, durch Missbrauch der Verbindung oder durch
              technische Störungen entstehen, sind ausgeschlossen, soweit das gesetzlich zulässig ist. Wir behalten uns vor,
              Inhalte jederzeit ohne Ankündigung zu ändern, zu ergänzen oder zu entfernen.
            </p>
            <LegalSubheading>Leasing und Finanzierung</LegalSubheading>
            <p>
              Angegebene Leasingraten sind unverbindliche Beispiele. Massgebend sind die Konditionen und der Vertrag der
              finanzierenden Gesellschaft. Die Kreditvergabe ist verboten, falls sie zur Überschuldung der Konsumentin
              oder des Konsumenten führt.
            </p>
            <LegalSubheading>Links auf andere Websites</LegalSubheading>
            <p>
              Diese Website enthält Links zu Websites Dritter, etwa zu AutoScout24, zu Kartendiensten oder zu unseren
              Partnern. Diese liegen ausserhalb unseres Verantwortungsbereichs; für deren Inhalte und Datenbearbeitung
              sind ausschliesslich die jeweiligen Betreiber verantwortlich. Der Zugriff und die Nutzung solcher Websites
              erfolgen auf eigene Gefahr.
            </p>
          </LegalSection>

          <LegalSection id="urheberrecht" title="Urheberrechte">
            <p>
              Texte, Fotos, Grafiken und das Design dieser Website sind urheberrechtlich geschützt. Die Rechte liegen bei
              der {site.legal.company} oder bei den ausdrücklich genannten Rechteinhaberinnen und Rechteinhabern. Jede
              Vervielfältigung oder Verwendung ausserhalb dieser Website bedarf der vorgängigen schriftlichen Zustimmung.
            </p>
            <p>
              Genannte Marken- und Produktnamen wie Porsche, Ferrari oder Mercedes-AMG sind Eigentum der jeweiligen
              Inhaber. Ihre Nennung dient ausschliesslich der Beschreibung unseres Angebots.
            </p>
          </LegalSection>

          <LegalSection id="bildnachweis" title="Bildnachweis">
            <p>Fotos von Showroom, Fassade und Team: {site.legal.company}.</p>
            <p>
              Die Bilder und der Film vom Porsche im leeren Showroom sind 3D-Visualisierungen von Eqiro. Der Raum ist nach Fotos des echten Showrooms gebaut. Das Automodell
              «<ExternalLink href="https://sketchfab.com/3d-models/porsche-911-gt3-rs-2016-cace16e81cac4b0ea99e6757003a2dbf">Porsche 911 GT3 RS 2016</ExternalLink>» stammt von hokiikawaii und steht unter der
              Lizenz <ExternalLink href="https://creativecommons.org/licenses/by/4.0/deed.de">CC BY 4.0</ExternalLink>. Wir haben Lack, Räder und Beschriftung angepasst.
            </p>
            <LegalSubheading>Schrift</LegalSubheading>
            <p>
              Castellana Sans ist ein eigener Schnitt der <ExternalLink href="https://github.com/github/mona-sans">Mona Sans</ExternalLink> von GitHub, Lizenz{" "}
              <ExternalLink href="https://openfontlicense.org">SIL Open Font License 1.1</ExternalLink>.
            </p>
          </LegalSection>

          <LegalSection id="umsetzung" title="Konzept, Design und Umsetzung">
            <p>
              <ExternalLink href={site.links.eqiro}>Eqiro, eqiro.ch</ExternalLink>
            </p>
          </LegalSection>
        </Container>
      </section>
    </>
  );
}
