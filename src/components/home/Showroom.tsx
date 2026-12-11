import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";

/*
 * Picture row: the colour on this page comes from the cars, so here they get the room.
 * Own showroom photos only (no Unsplash). Same format (3:2) and same top edge.
 */
export function Showroom() {
  return (
    <section id="showroom" data-surface="light" aria-labelledby="showroom-title" className="tone-light bg-concrete py-20 lg:py-28">
      <Container>
        <div className="grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-x-6">
          <h2 id="showroom-title" className="font-display text-display-xl text-fg [font-stretch:125%] lg:col-span-7">
            Anschauen, reinsetzen, Probe fahren
          </h2>
          <p className="max-w-[44ch] text-lead text-muted lg:col-span-4 lg:col-start-9">
            Die Fahrzeuge stehen in unserem Showroom und in der Lagerhalle an der Schützenstrasse in Thalwil.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16">
          <Photo media="showroom-aston-martin" sizes="(min-width: 1360px) 620px, (min-width: 640px) 48vw, 100vw" className="aspect-[3/2] w-full object-cover" />
          <Photo media="showroom-maserati" sizes="(min-width: 1360px) 620px, (min-width: 640px) 48vw, 100vw" className="aspect-[3/2] w-full object-cover" />
        </div>
        <p className="mt-6">
          <Link href="/showroom/" className="inline-flex min-h-11 items-center text-body font-semibold text-fg underline decoration-line-strong underline-offset-[5px] hover:decoration-fg">
            Fotos und Videos aus dem Showroom
          </Link>
        </p>
      </Container>
    </section>
  );
}
