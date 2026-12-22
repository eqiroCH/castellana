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
      <Container className="grid gap-x-6 gap-y-12 lg:grid-cols-12 lg:gap-y-20">
        <h2 id="familie-title" className="display text-d1 lg:col-span-11">
          Familie Castellana verkauft seit {history.since} Autos.
        </h2>

        <figure className="lg:col-span-8">
          <Photo media="team-gruppe" sizes="(min-width: 1600px) 980px, (min-width: 1024px) 60vw, 90vw" className="aspect-[1170/441] w-full object-cover" />
          <figcaption className="mt-3 text-small text-muted">Das Team im Showroom, vorne Wachhund Leo.</figcaption>
          <Todo kind="bild">Aktuelles Foto der Familie im Showroom, mind. 2400 px breit</Todo>
        </figure>

        <div className="self-end lg:col-span-4 lg:pl-6">
          <p>
            <span className="display block text-[clamp(4.5rem,9vw,9rem)] leading-[0.86] tracking-[-0.05em]">{rating.value.toFixed(1)}</span>
            <span className="mt-5 block text-lead">
              von 5 Sternen aus {rating.count} Google-Bewertungen
            </span>
            <span className="block text-small text-muted">Stand {rating.asOf}</span>
          </p>
          <TextLink href={site.links.googleMaps} className="mt-1">
            Bewertungen auf Google lesen
          </TextLink>
        </div>

        <div className="prose text-lead lg:col-span-7">
          <p>
            Antonio Castellana hat {history.since} mit dem Autohandel angefangen, {history.incorporated} wurde daraus die Castellana Automobile AG. Heute führen Nino, Laura und Myrta Castellana
            den Betrieb mit ihm zusammen.
          </p>
          <p>Verhandelt wird in Ihrer Sprache: auf Deutsch, Englisch, Spanisch, Französisch, Italienisch oder Portugiesisch.</p>
          <Todo>Geschichte freigeben; wer führt den Betrieb heute?</Todo>
        </div>
        <div className="self-end lg:col-span-4 lg:col-start-9 lg:pl-6">
          <TextLink href="/ueber-uns/">Das ganze Team</TextLink>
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
