import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { TextLink } from "@/components/ui/TextLink";
import type { MediaSlug } from "@/content/media";

const small: { media: MediaSlug; alt: string }[] = [
  { media: "showroom-maserati", alt: "Zwei blaue Maserati vor dem Castellana-Schild im Showroom" },
  { media: "showroom-detail", alt: "Rücklicht eines roten Ferrari aus der Nähe" },
];

/** The real room behind the renderings, photographed. One big picture, two small ones, all 3:2. */
export function Showroom() {
  return (
    <section id="showroom" data-surface="light" aria-labelledby="showroom-title" className="py-section">
      <Container>
        <div className="grid gap-x-6 gap-y-6 lg:grid-cols-12 lg:items-end">
          <h2 id="showroom-title" className="display text-d1 lg:col-span-7">
            Den Raum gibt es wirklich.
          </h2>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-lead">Oben haben wir ihn in 3D nachgebaut. Das hier sind Fotos von der Schützenstrasse in Thalwil.</p>
            <TextLink href="/showroom/" className="mt-2">
              Mehr Fotos und Videos
            </TextLink>
          </div>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:grid-rows-2">
          <Photo
            media="showroom-mclaren"
            alt="Oranger McLaren mit offenen Flügeltüren unter dem Leuchtschild «castellana.ch»"
            sizes="(min-width: 1600px) 950px, (min-width: 1120px) 60vw, 90vw"
            className="aspect-[3/2] size-full object-cover sm:col-span-2 lg:row-span-2"
          />
          {small.map((p) => (
            <Photo key={p.media} media={p.media} alt={p.alt} sizes="(min-width: 1600px) 465px, (min-width: 1120px) 30vw, (min-width: 640px) 45vw, 90vw" className="aspect-[3/2] size-full object-cover" />
          ))}
        </div>
      </Container>
    </section>
  );
}
