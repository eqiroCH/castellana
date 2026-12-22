import type { Metadata } from "next";
import { showroomRows, type ShowroomPhoto } from "@/content/showroom";
import { site } from "@/content/site";
import { getStock, stockHref } from "@/content/vehicles";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/metadata";
import { ExitBar } from "@/components/sections/ExitBar";
import { PageHead } from "@/components/sections/PageHead";
import { Films } from "@/components/showroom/Films";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { TextLink } from "@/components/ui/TextLink";
import { Todo } from "@/components/ui/Todo";

export const metadata: Metadata = pageMetadata({
  title: "Showroom in Thalwil",
  description: `Der Showroom der Castellana Automobile AG an der ${site.address.street} in Thalwil: Fotos, drei Filme und eine Halle mit über ${site.stock.hall} weiteren Autos.`,
  path: "/showroom/",
});

function Picture({ photo, large, className, priority }: { photo: ShowroomPhoto; large?: boolean; className?: string; priority?: boolean }) {
  return (
    <Photo
      media={photo.media}
      alt={photo.alt}
      priority={priority}
      sizes={large ? "(min-width: 1600px) 950px, (min-width: 1024px) 60vw, 90vw" : "(min-width: 1600px) 465px, (min-width: 1024px) 30vw, 45vw"}
      className={cn("aspect-[3/2] size-full object-cover", className)}
    />
  );
}

export default function ShowroomPage() {
  const { total } = getStock();
  return (
    <>
      <PageHead
        wide
        title="Weisse Wand, schwarze Platten, rotes Quadrat."
        lead={`So sieht unser Showroom an der ${site.address.street} in Thalwil aus. Die Autos darin wechseln laufend, der Rest bleibt.`}
      />

      <section data-surface="light" aria-label="Fotos aus dem Showroom" className="pb-section">
        <Container className="grid grid-cols-2 gap-x-6 gap-y-6 max-sm:gap-3 lg:grid-cols-3">
          {showroomRows.map((row, r) => (
            <div key={row.large.media} className="contents">
              <Picture photo={row.large} large priority={r === 0} className={cn("col-span-2 lg:row-span-2", r % 2 === 1 && "lg:col-start-2")} />
              {row.small.map((photo, i) => (
                <Picture key={photo.media} photo={photo} className={cn(r % 2 === 1 && "lg:col-start-1", r % 2 === 1 && (i === 0 ? "lg:row-start-3" : "lg:row-start-4"))} />
              ))}
            </div>
          ))}
        </Container>
      </section>

      <section id="halle" data-surface="light" aria-labelledby="halle-title" className="bg-concrete py-14 lg:py-20">
        <Container className="grid gap-x-6 gap-y-5 lg:grid-cols-12 lg:items-baseline">
          <h2 id="halle-title" className="display text-d2 lg:col-span-7">
            In der Halle stehen über {site.stock.hall} weitere.
          </h2>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-lead">Aufbereitet und bereit zum Anschauen. Sagen Sie uns vorher, welches Auto Sie interessiert, dann holen wir es nach vorne.</p>
            <TextLink href={stockHref()} className="mt-3">
              Alle {total} Fahrzeuge ansehen
            </TextLink>
            <Todo>Sind die über {site.stock.hall} Autos in der Halle Teil der {total} im Bestand?</Todo>
          </div>
        </Container>
      </section>

      <section id="filme" data-surface="dark" aria-labelledby="filme-title" className="py-section">
        <Container>
          <h2 id="filme-title" className="display text-d2">
            Drei Filme über uns
          </h2>
          <div className="mt-10 lg:mt-14">
            <Films />
          </div>
        </Container>
      </section>

      <ExitBar href="/kontakt/?anliegen=termin" note={`${site.address.street}, ${site.address.zip} ${site.address.city}`}>
        Showroom-Termin vereinbaren
      </ExitBar>
    </>
  );
}
