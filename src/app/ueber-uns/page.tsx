import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import {
  aboutMilestones,
  applicationMailto,
  companionMilestones,
  numberWord,
  videoDetails,
} from "@/content/ueber-uns";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { TeamGrid, type TeamCompanion } from "@/components/sections/TeamGrid";
import { VideoFacade } from "@/components/sections/VideoFacade";
import { ButtonLink, buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { ArrowUpRight } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

const description = `Familienbetrieb seit ${site.history.since}: Lernen Sie die Castellana Automobile AG in Thalwil kennen – Geschichte, Team, Videos und offene Stellen.`;

export const metadata: Metadata = pageMetadata({
  title: `Über uns – Familienbetrieb seit ${site.history.since}`,
  description,
  path: "/ueber-uns/",
});

const isCompanion = (member: (typeof site.team)[number]) => member.role.startsWith("Wachhund");
const people = site.team.filter((m) => !isCompanion(m));
const family = people.filter((m) => m.name.endsWith(` ${site.shortName}`));
const staff = people.filter((m) => !m.name.endsWith(` ${site.shortName}`));
const leo = site.team.find(isCompanion);
const companion: TeamCompanion | undefined = leo?.photo
  ? {
      name: leo.name,
      role: leo.role.split(" – ")[0],
      photo: leo.photo,
      photoAlt: `${leo.name}, ein kleiner weisser Hund, blickt in die Kamera`,
      milestones: companionMilestones,
    }
  : undefined;
const antonio = site.team.find((m) => m.name === site.owner.name);

export default function UeberUnsPage() {
  return (
    <>
      <PageHero
        eyebrow="Über uns"
        title={
          <>
            Familienbetrieb. <em>Seit {site.history.since}.</em>
          </>
        }
        lead={`${site.owner.name} ist seit ${site.history.since} in der Autobranche tätig. Gemeinsam mit seiner Familie und einem eingespielten Team führt er die Castellana Automobile AG in Thalwil – persönlich beratend in ${numberWord(site.languages.length)} Sprachen.`}
        image="team-gruppe"
        imagePosition="50% 50%"
      />

      {/* Quote + Milestones */}
      <Section tone="light" aria-label="Leitsatz und Geschichte">
        <Container>
          <Reveal className="max-w-4xl">
            <figure>
              <blockquote className="font-display text-display-lg text-fg md:text-display-xl">
                <p>«{site.quote.text}»</p>
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-4 text-sm">
                {antonio?.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element -- small original portrait
                  <img
                    src={antonio.photo}
                    alt=""
                    width={48}
                    height={48}
                    loading="lazy"
                    className="size-12 shrink-0 rounded-full object-cover object-top grayscale"
                  />
                ) : (
                  <span aria-hidden="true" className="h-px w-8 bg-fg/40" />
                )}
                <span>
                  <span className="block font-semibold text-fg">{site.quote.author}</span>
                  <span className="block text-muted">{site.quote.role}</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>

          <ol className="mt-14 grid gap-y-8 sm:grid-cols-3 sm:gap-x-8 md:mt-16">
            {aboutMilestones.map((milestone, i) => (
              <Reveal as="li" key={milestone.label} delay={i * 60} className="border-t border-line-strong pt-5">
                <p className="font-display text-display-md text-fg tabular">{milestone.label}</p>
                <p className="mt-2 max-w-xs text-[0.9375rem] text-muted">{milestone.text}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Team */}
      <Section tone="light" aria-labelledby="team-title" className="border-t border-line">
        <Container>
          <SectionHeader
            id="team-title"
            eyebrow="Das Team"
            title={
              <>
                Die Menschen <em>hinter Castellana.</em>
              </>
            }
          />
          <div className="mt-12 md:mt-16">
            <TeamGrid
              groups={[
                { title: `Familie ${site.shortName}`, members: family },
                { title: "Unser Team", members: staff },
              ]}
              companion={companion}
            />
          </div>
        </Container>
      </Section>

      {/* Videos */}
      <Section tone="light" aria-labelledby="videos-title" className="border-t border-line">
        <Container>
          <SectionHeader
            id="videos-title"
            eyebrow="Einblicke"
            title={
              <>
                Castellana <em>im Film.</em>
              </>
            }
          />
          <ul className="mt-12 grid gap-x-6 gap-y-12 md:mt-14 md:grid-cols-3">
            {site.videos.map((video, i) => {
              const details = videoDetails[video.id] ?? { title: video.title, text: "", posterScale: undefined };
              return (
                <Reveal as="li" key={video.id} delay={i * 60}>
                  <VideoFacade id={video.id} title={details.title} posterScale={details.posterScale} />
                  <h3 className="mt-5 font-display text-display-sm text-fg">{details.title}</h3>
                  {details.text && <p className="mt-2 max-w-sm text-[0.9375rem] text-muted">{details.text}</p>}
                </Reveal>
              );
            })}
          </ul>
          <p className="mt-10 max-w-2xl text-xs text-subtle">
            Videos werden erst nach Klick über YouTube (erweiterter Datenschutzmodus) geladen. Details in der{" "}
            <Link href="/datenschutz/" className="text-muted underline underline-offset-4 hover:text-fg">
              Datenschutzerklärung
            </Link>
            .
          </p>
        </Container>
      </Section>

      {/* Jobs */}
      <Section tone="light" aria-labelledby="jobs-title" className="border-t border-line">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <Eyebrow>Karriere</Eyebrow>
            <Heading id="jobs-title" size="md" className="mt-4">
              Offene Stellen <em>in Thalwil.</em>
            </Heading>
            <p className="mt-4 max-w-sm text-[0.9375rem] text-muted">
              Bewerbungen senden Sie gerne per E-Mail an{" "}
              <a href={applicationMailto()} className="text-fg underline underline-offset-4">
                {site.email.display}
              </a>
              .
            </p>
          </Reveal>

          <ul className="border-b border-line-strong lg:col-span-7 lg:col-start-6 lg:self-start">
            {site.jobs.map((job, i) => (
              <Reveal
                as="li"
                key={job.title}
                delay={i * 60}
                className="grid gap-4 border-t border-line-strong py-6 md:grid-cols-[1fr_auto] md:items-center md:gap-8"
              >
                <div>
                  <h3 className="font-display text-display-sm text-fg">{job.title}</h3>
                  <p className="mt-1 text-sm text-muted">
                    {job.pdf ? "Thalwil · Stelleninserat als PDF" : "note" in job ? job.note : "Thalwil"}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  {job.pdf && (
                    <a
                      href={job.pdf}
                      target="_blank"
                      rel="noopener"
                      className={buttonClasses({ variant: "outline", size: "sm" })}
                    >
                      <span>Inserat · PDF</span>
                      <ArrowUpRight className="size-4 shrink-0" />
                    </a>
                  )}
                  <ButtonLink href={applicationMailto(job.title)} variant="link" icon="arrow">
                    Bewerben
                  </ButtonLink>
                </div>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <CtaBand
        eyebrow="Persönlich vor Ort"
        title={
          <>
            Lernen Sie uns <em>in Thalwil kennen.</em>
          </>
        }
      >
        <ButtonLink href="/kontakt/" icon="arrow">
          Kontakt aufnehmen
        </ButtonLink>
        <ButtonLink href="/fahrzeuge/" variant="outline">
          Fahrzeuge ansehen
        </ButtonLink>
      </CtaBand>
    </>
  );
}
