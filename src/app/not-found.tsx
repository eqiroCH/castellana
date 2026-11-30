import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Photo } from "@/components/ui/Photo";

export const metadata: Metadata = {
  title: "Seite nicht gefunden",
  description: "Die gesuchte Seite existiert nicht (mehr). Entdecken Sie unsere Fahrzeuge oder kontaktieren Sie uns.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section
      data-surface="dark"
      data-hero-surface="dark"
      className="tone-dark relative isolate flex min-h-[100svh] items-end overflow-hidden"
      aria-labelledby="nf-title"
    >
      <div className="absolute inset-0 -z-10">
        {/* Not `priority`: the root not-found tree ships in every page's payload. */}
        <Photo media="ferrari-wheel-wide" alt="" sizes="100vw" position="60% 50%" className="size-full object-cover opacity-80" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(18, 17, 16, 0.92) 0%, rgba(18, 17, 16, 0.65) 55%, rgba(18, 17, 16, 0.35) 100%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#121110]/90 to-transparent" />
      </div>

      <Container className="relative pb-20 pt-40 md:pb-28">
        <Eyebrow className="hero-fade">404 · Seite nicht gefunden</Eyebrow>
        <h1 id="nf-title" className="hero-fade mt-6 max-w-3xl font-display text-display-xl text-fg">
          Diese Seite ist nicht mehr verfügbar.
        </h1>
        <p className="mt-6 max-w-xl text-lead text-muted">
          Vielleicht wurde sie verschoben – oder das gesuchte Fahrzeug hat bereits einen neuen Besitzer gefunden.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <ButtonLink href="/fahrzeuge/" icon="arrow">
            Fahrzeuge entdecken
          </ButtonLink>
          <ButtonLink href="/" variant="outline">
            Startseite
          </ButtonLink>
          <ButtonLink href="/kontakt/" variant="link" className="sm:ml-3">
            Kontakt
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
