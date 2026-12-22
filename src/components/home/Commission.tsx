import { ButtonLink } from "@/components/ui/Button";
import { Render } from "@/components/ui/Render";
import { TextLink } from "@/components/ui/TextLink";
import { Todo } from "@/components/ui/Todo";

/** For sellers, not buyers: an empty, lit spot in the showroom and a data sheet that is still blank. */
export function Commission() {
  return (
    <section id="kommission" data-surface="light" aria-labelledby="kommission-title" className="grid overflow-x-clip lg:grid-cols-2">
      <div className="flex items-center px-gutter py-section lg:pr-16 xl:pr-24 2xl:pl-[max(var(--spacing-gutter),calc((100vw-100rem)/2+var(--spacing-gutter)))]">
        <div className="max-w-[38rem]">
          <h2 id="kommission-title" className="display text-d2">
            Sie möchten Ihr Auto verkaufen?
          </h2>
          <p className="mt-7 text-lead">
            Der Platz im Showroom ist frei. Wir bereiten Ihr Auto auf, fotografieren und inserieren es, beantworten die Anrufe und fahren mit den Interessenten
            Probe.
          </p>
          <p className="mt-5 text-muted">Leasing, Garantie und Eintausch gibt es beim Privatverkauf nicht. Bei uns schon, und damit kommen mehr Käufer in Frage.</p>
          <Todo>Ablauf der Bewertung, Mindestdauer und Kommissionssatz</Todo>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3">
            <ButtonLink href="/kontakt/?anliegen=kommission" variant="solid">
              Fahrzeug bewerten lassen
            </ButtonLink>
            <TextLink href="/kommission/">So läuft der Verkauf ab</TextLink>
          </div>
        </div>
      </div>
      <Render
        name="stand"
        alt="3D-Visualisierung: leerer, beleuchteter Platz im Showroom, davor ein Ständer mit einem unausgefüllten Datenblatt für «Ihr Auto»"
        sizes="(min-width: 1120px) 50vw, 100vw"
        pictureClassName="block max-lg:order-first lg:min-h-[46rem]"
        className="size-full object-cover max-lg:aspect-[4/5] sm:max-lg:aspect-[16/9]"
      />
    </section>
  );
}
