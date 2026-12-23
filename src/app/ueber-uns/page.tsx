import type { Metadata } from "next";
import { site } from "@/content/site";
import { applicationMailto, dogStory, milestones, spokenLanguages } from "@/content/ueber-uns";
import { pageMetadata } from "@/lib/metadata";
import { numberWordCapital } from "@/lib/words";
import { ExitBar } from "@/components/sections/ExitBar";
import { PageHead } from "@/components/sections/PageHead";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { TextLink } from "@/components/ui/TextLink";
import { Todo } from "@/components/ui/Todo";

export const metadata: Metadata = pageMetadata({
  title: `Über uns: Familienbetrieb seit ${site.history.since}`,
  description: `Familie Castellana und ihr Team in Thalwil: wer Sie berät, in welchen Sprachen, wie es ${site.history.since} angefangen hat und welche Stellen gerade offen sind.`,
  path: "/ueber-uns/",
});

const family = site.team.filter((m) => m.name.endsWith(` ${site.shortName}`));
const staff = site.team.filter((m) => !family.includes(m));

export default function UeberUnsPage() {
  const { dog } = site;
  return (
    <>
      <PageHead
        title={`${numberWordCapital(site.team.length)} Leute und ein Hund.`}
        lead={`Antonio Castellana ist seit ${site.history.since} in der Autobranche. Seine Familie arbeitet mit, im Verkauf, in der Buchhaltung und im Marketing.`}
      />

      <section data-surface="light" aria-label="Team und Geschichte" className="pb-section">
        <Container>
          <div className="grid gap-x-6 gap-y-10 lg:grid-cols-12">
            <div className="max-lg:-mx-gutter lg:col-span-9">
              {/* 1170×441 is all we have of this photo: nine columns stay below that. */}
              <Photo media="team-gruppe" priority sizes="(min-width: 1600px) 1086px, (min-width: 1120px) 68vw, 100vw" className="aspect-[1170/441] w-full object-cover" />
              <Todo kind="bild">Aktuelles Teamfoto, mind. 2400 px breit</Todo>
            </div>
            <ol className="flex flex-col justify-between lg:col-span-3">
              {milestones.map((m) => (
                <li key={m.label} className="border-t border-line py-4 first:border-fg lg:pt-3 lg:pb-0">
                  <span className="display block text-d2 lg:text-d3">{m.label}</span>
                  <p className="mt-1.5 lg:mt-1 lg:text-small">{m.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <Todo>Geschichte freigeben; führt Antonio Castellana heute noch selbst oder die nächste Generation?</Todo>
        </Container>
      </section>

      <section id="team" data-surface="light" aria-labelledby="familie-title" className="bg-concrete pt-section">
        <Container>
          <h2 id="familie-title" className="display text-d2">
            Die Familie
          </h2>
          <ul className="mt-10 grid gap-x-6 border-t border-fg md:grid-cols-2 lg:mt-14">
            {family.map((m) => (
              <li key={m.name} className="flex gap-5 border-b border-line py-6 sm:gap-7 lg:py-8">
                {m.photo && (
                  // eslint-disable-next-line @next/next/no-img-element -- 180×249 original from the old site, shown below its native size
                  <img src={m.photo} alt={`Porträt von ${m.name}`} width={180} height={249} loading="lazy" decoding="async" className="h-auto w-28 shrink-0 self-start grayscale sm:w-36" />
                )}
                <div className="min-w-0">
                  <h3 className="display text-d3 max-sm:text-d4">{m.name}</h3>
                  <p className="mt-2 text-pretty hyphens-auto">{m.role}</p>
                  <p className="mt-3 text-small text-muted">Spricht {spokenLanguages(m.languages)}</p>
                </div>
              </li>
            ))}
          </ul>
          <Todo kind="bild">Neue Porträts aller Mitarbeitenden, mind. 800 px breit</Todo>

          <h2 className="display mt-section text-d2">Das Team</h2>
          <ul className="mt-10 grid gap-x-6 border-t border-fg md:grid-cols-2 lg:mt-14">
            {staff.map((m) => (
              <li key={m.name} className="border-b border-line py-6">
                <h3 className="display text-d4">{m.name}</h3>
                <p className="mt-1">{m.role}</p>
                <p className="mt-2 text-small text-muted">Spricht {spokenLanguages(m.languages)}</p>
              </li>
            ))}
          </ul>
          <Todo>Teamliste aktuell? Portugiesisch steht bei niemandem, wird aber als Beratungssprache genannt</Todo>

          {/* Leo stands on the edge of the next section. */}
          <div className="mt-16 flex items-end gap-6 sm:gap-10 lg:mt-24">
            {/* eslint-disable-next-line @next/next/no-img-element -- small cut-out, native size */}
            <img src={dog.photo.src} alt={`${dog.name}, ein kleiner weisser Hund`} width={dog.photo.width} height={dog.photo.height} loading="lazy" decoding="async" className="shrink-0" />
            <p className="max-w-[30em] pb-8">
              <span className="display block text-d4">{dog.name}, Wachhund</span>
              <span className="mt-1 block">{dogStory}</span>
            </p>
          </div>
        </Container>
      </section>

      <section id="jobs" data-surface="light" aria-labelledby="jobs-title" className="py-section">
        <Container className="grid gap-x-6 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="jobs-title" className="display text-d2">
              Offene Stellen
            </h2>
            <p className="mt-5 max-w-[26em]">Schicken Sie uns Ihre Bewerbung einfach per E-Mail.</p>
            <Todo>Sind alle {site.jobs.length} Stellen noch offen?</Todo>
          </div>
          <ul className="border-t border-fg lg:col-span-7 lg:col-start-6">
            {site.jobs.map((job) => (
              <li key={job.title} className="grid gap-x-8 gap-y-1 border-b border-line py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center lg:py-6">
                <h3 className="display text-d4 text-balance">{job.title}</h3>
                <div className="flex gap-x-7">
                  {job.pdf && (
                    <a href={job.pdf} target="_blank" rel="noopener" className="link inline-flex min-h-11 items-center">
                      Inserat als PDF
                      <span className="sr-only">
                        : {job.title} (öffnet in neuem Fenster)
                      </span>
                    </a>
                  )}
                  <TextLink href={applicationMailto(job.title)}>
                    Bewerben<span className="sr-only"> als {job.title}</span>
                  </TextLink>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ExitBar href="/kontakt/?anliegen=termin" note="Am liebsten lernen wir Sie persönlich kennen.">
        Showroom-Termin vereinbaren
      </ExitBar>
    </>
  );
}
