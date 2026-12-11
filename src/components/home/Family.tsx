import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { Todo } from "@/components/ui/Todo";

/*
 * Familie und Bewertungen. Only verifiable content: no quote, no invented reviews.
 * `reviews` stays empty until 2-3 real Google reviews are copied verbatim (first name + initial, date, link).
 */

type Review = { text: string; author: string; date: string; url: string };
const reviews: Review[] = [];

const languageNames = "Deutsch, Englisch, Französisch, Italienisch, Spanisch und Portugiesisch";

export function Family() {
  const { rating } = site;
  return (
    <section id="familie" data-surface="light" aria-labelledby="familie-title" className="tone-light bg-concrete py-20 lg:py-28">
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-x-6">
        <figure className="lg:col-span-9">
          <Photo media="team-gruppe" sizes="(min-width: 1360px) 1000px, (min-width: 1024px) 72vw, 100vw" className="aspect-[8/3] w-full object-cover" />
          <figcaption className="mt-3 flex flex-wrap items-start gap-3 text-small text-muted">
            <span>Das Team im Showroom an der Schützenstrasse, vorne Wachhund Leo.</span>
            <Todo kind="bild">Familienfoto im Showroom, mind. 2400 px breit</Todo>
          </figcaption>
        </figure>

        <div className="lg:col-span-6 lg:row-start-2">
          <h2 id="familie-title" className="font-display text-display-xl text-fg [font-stretch:125%]">
            Familie Castellana, seit {site.history.since} im Autohandel
          </h2>
          <div className="mt-5 max-w-[62ch] space-y-4 text-body text-fg">
            <p>
              {site.owner.name} handelt seit {site.history.since} mit Autos. Seit {site.history.incorporated} ist der Betrieb die
              Castellana Automobile AG, geführt von ihm und seiner Familie.
            </p>
            <p>Verhandeln Sie in Ihrer Sprache: Wir beraten auf {languageNames}.</p>
            <Todo>Geschichte freigeben; Nino Castellana als 2. Generation nennen?</Todo>
          </div>
        </div>

        <div className="lg:col-span-5 lg:col-start-8 lg:row-start-2">
          <h3 className="font-display text-display-sm text-fg">Was Kundinnen und Kunden sagen</h3>
          <p className="mt-4 text-body text-fg">
            <span className="mr-2 font-display text-[clamp(3rem,5vw,4.5rem)] leading-none tabular [font-stretch:125%]">{rating.value.toFixed(1)}</span>
            <span>von 5 Sternen bei </span>
            <span className="tabular">{rating.count}</span> Bewertungen auf Google
            <span className="block text-small text-muted">Stand {rating.asOf}</span>
          </p>

          {reviews.length > 0 ? (
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {reviews.map((r) => (
                <li key={r.url} className="py-5">
                  <blockquote className="text-body text-fg">
                    <p>«{r.text}»</p>
                  </blockquote>
                  <p className="mt-2 text-small text-muted">
                    <a href={r.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-fg">
                      {r.author}
                    </a>
                    , {r.date}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-6">
              <Todo>2 bis 3 echte Google-Rezensionen wörtlich, mit Vorname, Initiale, Datum und Link</Todo>
            </p>
          )}

          <a
            href={site.links.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-11 items-center text-body font-semibold text-fg underline decoration-line-strong underline-offset-[5px] hover:decoration-fg"
          >
            Alle Bewertungen auf Google lesen<span className="sr-only"> (öffnet in neuem Fenster)</span>
          </a>
        </div>
      </Container>
    </section>
  );
}
