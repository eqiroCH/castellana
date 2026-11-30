import type { CSSProperties, ReactNode } from "react";
import type { MediaSlug } from "@/content/media";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Photo } from "@/components/ui/Photo";

const fade = (ms: number) => ({ "--fade-delay": `${ms}ms` }) as CSSProperties;

type PageHeroProps = {
  eyebrow: string;
  /** Use <em> for the italic editorial accent. */
  title: ReactNode;
  lead?: ReactNode;
  /** Optional right-column editorial photograph (slug from src/content/media.ts). */
  image?: MediaSlug;
  /** object-position for the photo, e.g. "50% 60%" */
  imagePosition?: string;
  /** Actions below the lead (buttons). */
  children?: ReactNode;
  /** Optional full-width row below the split (e.g. key figures), above the 1px container rule. */
  footer?: ReactNode;
};

/**
 * Unified Swiss Editorial Split-Header on #F3EFE6 Bone-Alabaster.
 */
export function PageHero({ eyebrow, title, lead, image, imagePosition, children, footer }: PageHeroProps) {
  return (
    <section data-surface="light" className="tone-light relative isolate overflow-hidden pt-28 md:pt-34" aria-labelledby="page-title">
      <Container>
        <div className="border-b border-line pb-12 md:pb-16">
          <div className={cn("grid gap-10 lg:grid-cols-12 lg:gap-12", image && "lg:items-center")}>
            <div className={cn(image ? "lg:col-span-6" : "lg:col-span-9")}>
              <Eyebrow className="hero-fade">{eyebrow}</Eyebrow>
              <h1
                id="page-title"
                style={fade(60)}
                className={cn(
                  "hero-fade mt-4 font-display not-italic text-fg md:mt-5 [&_em]:not-italic",
                  image ? "text-display-lg xl:text-display-xl" : "max-w-4xl text-display-xl",
                )}
              >
                {title}
              </h1>
              {lead && (
                <div className="hero-fade mt-5 max-w-xl text-lead text-muted" style={fade(120)}>
                  {lead}
                </div>
              )}
              {children && (
                <div className="hero-fade mt-7" style={fade(180)}>
                  {children}
                </div>
              )}
            </div>

            {image && (
              <div className="hero-fade lg:col-span-6" style={fade(100)}>
                <div className="relative aspect-[16/10] overflow-hidden border border-line bg-surface">
                  <Photo
                    media={image}
                    sizes="(min-width: 1360px) 620px, (min-width: 1024px) 46vw, 100vw"
                    priority
                    position={imagePosition}
                    className="size-full object-cover"
                  />
                </div>
              </div>
            )}
          </div>

          {footer && (
            <div className="hero-fade mt-10 border-t border-line pt-6 md:mt-12" style={fade(220)}>
              {footer}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
