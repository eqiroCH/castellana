import Link from "next/link";
import type { ReactNode } from "react";
import { addressLine, legalNavigation, navigation, site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { NewsletterForm } from "./NewsletterForm";

const linkClass = "inline-flex min-h-11 items-center text-muted underline-offset-4 transition-colors duration-200 hover:text-fg hover:underline";

function ColumnTitle({ children }: { children: ReactNode }) {
  return <h2 className="mb-3 text-small font-semibold text-fg">{children}</h2>;
}

/**
 * Light footer on deep concrete (the page's single dark band is the import section). Short contact only: address and hours live in
 * the «Besuch» section right above on the home page and on /kontakt/.
 */
export function Footer() {
  const year = new Date().getFullYear();
  const footerNav = [...navigation.filter((item) => item.href !== "/partner/"), { label: "Partner und Finanzierung", href: "/partner/" }];
  return (
    <footer data-surface="light" className="tone-light bg-concrete-2" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">
        Fusszeile
      </h2>
      <Container className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-x-6 lg:py-20">
        <div className="lg:col-span-4">
          <Link href="/" className="inline-flex min-h-11 items-center text-fg" aria-label="Castellana Automobile AG, zur Startseite">
            <Logo className="h-[19px] w-auto" />
          </Link>
          <address className="mt-5 space-y-1 text-small not-italic">
            <p className="text-muted">{addressLine}</p>
            <p>
              <a href={site.phone.href} className={`${linkClass} min-h-9 tabular text-fg`}>
                {site.phone.display}
              </a>
            </p>
            <p>
              <a href={site.email.href} className={`${linkClass} min-h-9 text-fg`}>
                {site.email.display}
              </a>
            </p>
          </address>
        </div>

        <nav aria-label="Fusszeilennavigation" className="lg:col-span-3">
          <ColumnTitle>Seiten</ColumnTitle>
          <ul className="text-small">
            {footerNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={`${linkClass} min-h-9`}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={site.links.autoscout} target="_blank" rel="noopener noreferrer" className={`${linkClass} min-h-9`}>
                Bestand auf AutoScout24
                <span className="sr-only"> (öffnet in neuem Fenster)</span>
              </a>
            </li>
          </ul>
        </nav>

        <div className="md:col-span-2 lg:col-span-5">
          <ColumnTitle>Neu eingetroffen</ColumnTitle>
          <NewsletterForm />
        </div>
      </Container>

      <div className="border-t border-line">
        <Container className="flex flex-col gap-2 py-5 text-small text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.legal.company}, UID {site.legal.uid}
          </p>
          <ul className="flex flex-wrap items-center gap-x-6">
            {legalNavigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={site.links.eqiro} target="_blank" rel="noopener noreferrer" className={linkClass}>
                Website: Eqiro
                <span className="sr-only"> (öffnet in neuem Fenster)</span>
              </a>
            </li>
          </ul>
        </Container>
      </div>
    </footer>
  );
}
