import Link from "next/link";
import { addressLine, legalNavigation, navigation, site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { Render } from "@/components/ui/Render";
import { NewsletterForm } from "./NewsletterForm";

const item = "link inline-flex min-h-11 items-center py-1.5 leading-snug decoration-transparent";

/**
 * The last car of the page is still under its cover: that is where «Neu eingetroffen» signs people up.
 * Below: navigation and short contact. Address details and hours live in «Besuch» and on /kontakt/.
 */
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer data-surface="dark" aria-labelledby="footer-title" className="overflow-clip">
      <h2 id="footer-title" className="sr-only">
        Fusszeile
      </h2>

      <div className="footer-stage relative">
        <Render
          name="cover-desk"
          mobile="cover-mob"
          alt="3D-Visualisierung: ein Sportwagen unter einem Abdecktuch im dunklen Showroom"
          sizes="100vw"
          className="aspect-[1170/900] w-full object-cover md:aspect-[2400/1000] md:min-h-[34rem] md:object-left"
        />
        <Container className="md:absolute md:inset-0 md:grid md:grid-cols-12 md:items-center md:gap-x-6">
          <div className="max-md:-mt-2 md:col-span-6 md:col-start-7 lg:col-span-5 lg:col-start-8">
            <h3 className="display text-d3">Was neu eintrifft, erfahren Sie zuerst.</h3>
            <p className="mt-4 mb-7 max-w-[32em] text-fg">Wir schreiben Ihnen, sobald ein neues Fahrzeug im Showroom steht.</p>
            <NewsletterForm />
          </div>
        </Container>
      </div>

      <Container className="mt-14 grid gap-x-6 gap-y-10 border-line pb-12 md:mt-0 md:grid-cols-12 md:pt-16 lg:pb-16">
        <div className="md:col-span-5">
          <Link href="/" className="-m-2 inline-flex min-h-11 items-center p-2" aria-label="Castellana Automobile AG, zur Startseite">
            <Logo className="h-5 w-auto" />
          </Link>
          <address className="mt-4 text-small not-italic">
            <span className="block text-muted">{addressLine}</span>
            <a href={site.phone.href} className={`${item} mr-6`}>
              {site.phone.display}
            </a>
            <a href={site.email.href} className={item}>
              {site.email.display}
            </a>
          </address>
        </div>

        <nav aria-label="Fusszeilennavigation" className="md:col-span-7">
          <ul className="grid grid-cols-2 items-start gap-x-6 text-small sm:grid-cols-3">
            {navigation.map((entry) => (
              <li key={entry.href}>
                <Link href={entry.href} className={item}>
                  {entry.href === "/partner/" ? "Partner und Finanzierung" : entry.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={site.links.autoscout} target="_blank" rel="noopener noreferrer" className={item}>
                AutoScout24
                <span className="sr-only"> (öffnet in neuem Fenster)</span>
              </a>
            </li>
          </ul>
        </nav>

        <div className="flex flex-col gap-x-10 gap-y-1 border-t border-line pt-4 text-small text-muted md:col-span-12 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.legal.company}, <span className="whitespace-nowrap">UID {site.legal.uid}</span>
          </p>
          <ul className="flex flex-wrap items-center gap-x-7">
            {legalNavigation.map((entry) => (
              <li key={entry.href}>
                <Link href={entry.href} className={item}>
                  {entry.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={site.links.eqiro} target="_blank" rel="noopener noreferrer" className={item}>
                Website: Eqiro
                <span className="sr-only"> (öffnet in neuem Fenster)</span>
              </a>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
