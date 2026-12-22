import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { TextLink } from "@/components/ui/TextLink";
import { Todo } from "@/components/ui/Todo";

/*
 * Only verifiable content: no quote, no invented reviews. `reviews` stays empty until 2 or 3 real Google reviews
 * are copied verbatim (first name + initial, date, link).
 */
type Review = { text: string; author: string; date: string; url: string };
const reviews: Review[] = [];

export function Family() {
  const { rating, history } = site;
  return (
    <section id="familie" data-surface="light" aria-labelledby="familie-title" className="bg-concrete py-section">
      <Container className="grid grid-cols-1 gap-x-6 gap-y-10 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
        <h2 id="familie-title" className="display text-d2 lg:col-span-5">
          Familie Castellana verkauft seit {history.since} Autos.
        </h2>

        <div className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
          <figure>
            <div className="max-sm:-mx-gutter">
              <Photo media="team-gruppe" sizes="(min-width: 1600px) 860px, (min-width: 1120px) 53vw, (min-width: 640px) 90vw, 100vw" className="aspect-[1170/441] w-full object-cover" />
            </div>
            <figcaption className="mt-3 text-small text-muted">Das Team im Showroom, vorne Wachhund Leo.</figcaption>
            <Todo kind="bild">Aktuelles Foto der Familie im Showroom, mind. 2400 px breit</Todo>
          </figure>
          <div className="mt-10 grid grid-cols-[auto_minmax(0,1fr)] items-end gap-x-5 sm:gap-x-6 lg:mt-14">
            <p className="display text-[clamp(5rem,10.5vw,11rem)] leading-[0.76] tracking-[-0.05em] sm:row-span-2">{rating.value.toFixed(1)}</p>
            <div className="leading-snug max-sm:-mb-1">
              <p className="max-w-[12em] text-lead">
                von 5 Sternen aus {rating.count} <span className="min-[22.5rem]:whitespace-nowrap">Google-Bewertungen</span>
              </p>
              <p className="mt-1 text-small text-muted">Stand {rating.asOf}</p>
            </div>
            <TextLink href={site.links.googleMaps} className="justify-self-start max-sm:col-span-2 max-sm:mt-4 sm:-mb-2">
              Bewertungen auf Google lesen
            </TextLink>
          </div>
        </div>

        <div className="prose text-lead lg:col-span-5 lg:pr-6">
          <p>
            Antonio Castellana ist seit {history.since} in der Autobranche, {history.incorporated} wurde aus der Einzelfirma die Castellana Automobile AG. Heute arbeiten Nino, Myrta und Laura
            Castellana mit ihm im Betrieb.
          </p>
          <p>Verhandelt wird in Ihrer Sprache: auf Deutsch, Englisch, Spanisch, Französisch, Italienisch oder Portugiesisch.</p>
          <Todo>Geschichte freigeben; wer führt den Betrieb heute?</Todo>
          <TextLink href="/ueber-uns/" className="mt-4">
            Das ganze Team
          </TextLink>
        </div>

        {reviews.length > 0 ? (
          <ul className="grid gap-x-6 gap-y-10 lg:col-span-12 lg:grid-cols-3">
            {reviews.map((r) => (
              <li key={r.url} className="border-t border-line-strong pt-5">
                <blockquote>
                  <p>«{r.text}»</p>
                </blockquote>
                <p className="mt-3 text-small text-muted">
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="link">
                    {r.author}
                  </a>
                  , {r.date}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <div data-todo="pruefen" className="lg:col-span-12">
            <Todo>2 bis 3 echte Google-Rezensionen, wörtlich, mit Vorname, Initiale, Datum und Link</Todo>
          </div>
        )}
      </Container>
    </section>
  );
}
