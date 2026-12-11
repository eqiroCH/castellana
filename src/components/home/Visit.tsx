import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { OpenStatus } from "./OpenStatus";

/** Besuch: info split 5/7. Left: status, address, contact. Right: facade photo, hours, actions. */
export function Visit() {
  const { address, phone, email, hours, hoursNote, links } = site;
  return (
    <section id="besuch" data-surface="light" aria-labelledby="besuch-title" className="tone-light bg-wall py-20 lg:py-28">
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-x-6">
        <div className="lg:col-span-5">
          <h2 id="besuch-title" className="font-display text-display-xl text-fg [font-stretch:125%]">
            Besuchen Sie uns in Thalwil
          </h2>
          <OpenStatus className="mt-5" />
          <address className="mt-6 text-lead not-italic text-fg">
            Castellana Automobile AG
            <br />
            {address.street}
            <br />
            {address.zip} {address.city}
          </address>
          <ul className="mt-6 space-y-1 text-body">
            <li>
              <a href={phone.href} className="inline-flex min-h-11 items-center font-semibold text-fg tabular underline decoration-line-strong underline-offset-[5px] hover:decoration-fg">
                {phone.display}
              </a>
            </li>
            <li>
              <a href={email.href} className="inline-flex min-h-11 items-center text-fg underline decoration-line-strong underline-offset-[5px] hover:decoration-fg">
                {email.display}
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-7">
          <Photo media="fassade-schild" sizes="(min-width: 1360px) 736px, (min-width: 1024px) 54vw, 100vw" className="aspect-[8/3] w-full object-cover" />

          <div className="mt-8 grid gap-8 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
            <table className="w-full max-w-md text-body text-fg">
              <caption className="sr-only">Öffnungszeiten</caption>
              <tbody>
                {hours.map((h) => (
                  <tr key={h.label} className="border-b border-line align-top">
                    <th scope="row" className="py-2.5 pr-4 text-left font-normal text-muted">
                      {h.label.replace(" – ", " bis ")}
                    </th>
                    <td className="py-2.5 text-right tabular">
                      {h.slots.length === 0
                        ? "geschlossen"
                        : h.slots.map(([from, to]) => (
                            <span key={from} className="block">
                              {from} bis {to}
                            </span>
                          ))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="flex flex-col gap-3">
              <ButtonLink href="/kontakt/?anliegen=termin" variant="primary">
                Termin vereinbaren
              </ButtonLink>
              <ButtonLink href={links.googleRoute} variant="outline">
                Route planen
              </ButtonLink>
            </div>
          </div>
          {hoursNote.enabled && <p className="mt-4 text-small text-muted">{hoursNote.text}</p>}
        </div>
      </Container>
    </section>
  );
}
