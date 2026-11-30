import type { ReactNode } from "react";
import type { MediaSlug } from "@/content/media";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";

type CtaBandProps = {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  /** Actions, typically one primary and one outline <ButtonLink>. */
  children: ReactNode;
  /** Optional background photo (darkened) for a cinematic closing band. */
  image?: MediaSlug;
  imagePosition?: string;
  /** Optional direct contact line below actions (default false to avoid repeating Footer contact details). */
  showContact?: boolean;
  id?: string;
  className?: string;
};

/**
 * Closing call-to-action band (dark surface). Concise serif headline + clear actions.
 * Contact details live once in the global Footer directly underneath unless explicitly opted in.
 */
export function CtaBand({ title, lead, children, image, imagePosition, showContact = false, id = "cta-title", className }: CtaBandProps) {
  return (
    <section
      data-surface="dark"
      className={cn("tone-dark relative isolate overflow-hidden border-t border-line", className)}
      aria-labelledby={id}
    >
      {image && (
        <div className="absolute inset-0 -z-10">
          <Photo media={image} alt="" sizes="100vw" position={imagePosition} className="size-full object-cover opacity-42 saturate-[0.82]" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(18, 17, 16, 0.92) 0%, rgba(18, 17, 16, 0.78) 58%, rgba(18, 17, 16, 0.65) 100%)",
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#121110] to-transparent" />
        </div>
      )}
      <Container className="py-20 lg:py-26">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          <Reveal className="lg:col-span-8">
            <Heading id={id} size="xl">
              {title}
            </Heading>
            {lead && <div className="mt-5 max-w-xl text-lead text-muted">{lead}</div>}
          </Reveal>
          <Reveal delay={90} className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:col-span-4 lg:flex-col lg:items-stretch">
            {children}
          </Reveal>
        </div>

        {showContact && (
          <Reveal delay={120} className="mt-12 border-t border-line pt-6">
            <div className="flex flex-col gap-x-10 gap-y-1 text-[0.9375rem] sm:flex-row sm:flex-wrap sm:items-center">
              <span className="text-muted">Direktkontakt:</span>
              <a href={site.phone.href} className="inline-flex min-h-11 items-center text-fg underline-offset-4 hover:underline tabular">
                {site.phone.display}
              </a>
              <a href={site.email.href} className="inline-flex min-h-11 items-center text-fg underline-offset-4 hover:underline">
                {site.email.display}
              </a>
            </div>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
