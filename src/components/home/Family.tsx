import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Cut } from "@/components/ui/Cut";
import { TextLink } from "@/components/ui/TextLink";
import { Todo } from "@/components/ui/Todo";

/*
 * Only verifiable content: no quote, no invented reviews. `reviews` stays empty until 2 or 3 real Google reviews
 * are copied verbatim (first name + initial, date, link).
 */
type Review = { text: string; author: string; date: string; url: string };
const reviews: Review[] = [];

/** The team stands behind the counter. On the counter: history, languages and what other customers say. */
export function Family() {
  const { rating, history } = site;
  return (
    <section id="familie" data-surface="light" aria-labelledby="familie-title" className="crew">
      <Container className="crew-wall">
        <h2 id="familie-title" className="display text-d1">
          Familie Castellana verkauft seit {history.since} Autos.
        </h2>
        <Cut
          name="team"
          alt="Das Team von Castellana, acht Personen nebeneinander, die vorderste hält Wachhund Leo auf dem Arm"
          sizes="(min-width: 1360px) 1137px, (min-width: 768px) 84vw, 132vw"
          className="crew-photo"
        />
      </Container>
      <div className="crew-counter">
        <Container className="grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-x-6">
          <div className="md:max-lg:row-span-2 lg:col-span-4 lg:pr-6">
            <p>
              Antonio Castellana ist seit {history.since} in der Autobranche, {history.incorporated} wurde aus der Einzelfirma die Castellana Automobile AG. Heute arbeiten Nino,
              Myrta und Laura Castellana mit ihm im Betrieb.
            </p>
            <TextLink href="/ueber-uns/" className="mt-3">
              Das ganze Team
            </TextLink>
            <Todo kind="bild">Aktuelles Teamfoto, mind. 2400 px breit; Geschichte freigeben</Todo>
          </div>
          <p className="text-lead lg:col-span-3 lg:col-start-5 lg:pr-4">
            Verhandelt wird in Ihrer Sprache: auf Deutsch, Englisch, Spanisch, Französisch, Italienisch oder Portugiesisch.
          </p>
          <div className="crew-rating lg:col-span-5 lg:col-start-8">
            <p className="display crew-stars">{rating.value.toFixed(1)}</p>
            <div>
              <p className="max-w-[12em] text-lead">
                von 5 Sternen aus {rating.count} <span className="min-[22.5rem]:whitespace-nowrap">Google-Bewertungen</span>
              </p>
              <p className="mt-1 text-small text-muted">Stand {rating.asOf}</p>
              <TextLink href={site.links.googleMaps} className="mt-1">
                Bewertungen lesen
              </TextLink>
            </div>
          </div>

          {reviews.length > 0 ? (
            <ul className="grid gap-x-6 gap-y-10 md:col-span-2 lg:col-span-12 lg:grid-cols-3">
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
            <div data-todo="pruefen" className="md:col-span-2 lg:col-span-12">
              <Todo>2 bis 3 echte Google-Rezensionen, wörtlich, mit Vorname, Initiale, Datum und Link</Todo>
            </div>
          )}
        </Container>
      </div>
    </section>
  );
}
