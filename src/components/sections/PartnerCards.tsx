import { partnerLogoSizes } from "@/content/partner";
import { PhoneIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

export type PartnerCardData = {
  name: string;
  role: string;
  address: string;
  phone: { display: string; href: string };
  logo: string;
};

/**
 * Clean vector monochrome lockup for «The RE/MAX Collection» so it matches the optical scale
 * and stroke weight of the other three partner logos without any solid black rectangle block.
 */
function RemaxCollectionMark() {
  return (
    <svg
      viewBox="0 0 212 52"
      className="h-9 w-auto max-w-[140px] text-[#141413] opacity-85 transition-opacity duration-300 group-hover:opacity-100"
      role="img"
      aria-label="Logo The RE/MAX Collection"
    >
      {/* Minimal hot-air balloon crest */}
      <g fill="none" stroke="currentColor" strokeWidth="1.35">
        <path d="M22 5c-8.2 0-14 6.2-14 14.2 0 7.5 6.8 14.8 11.2 21.3h5.6c4.4-6.5 11.2-13.8 11.2-21.3C36 11.2 30.2 5 22 5Z" />
        <path d="M22 5v35.5M16.5 6.3c-2.6 4.2-3.8 9.2-3.5 14.4.3 5.8 2.6 12.2 6.2 19.8M27.5 6.3c2.6 4.2 3.8 9.2 3.5 14.4-.3 5.8-2.6 12.2-6.2 19.8" strokeOpacity="0.65" />
        <path d="M8.4 17.5h27.2M10.8 26.5h22.4" strokeOpacity="0.65" />
        <rect x="19.5" y="43" width="5" height="4" strokeWidth="1.2" />
      </g>
      {/* Editorial lockup */}
      <line x1="50" y1="11.5" x2="77" y2="11.5" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.55" />
      <text
        x="93"
        y="14"
        textAnchor="middle"
        fill="currentColor"
        fontSize="7.5"
        fontWeight="600"
        letterSpacing="2.2"
        style={{ fontFamily: "var(--font-instrument-sans), sans-serif" }}
      >
        THE
      </text>
      <line x1="109" y1="11.5" x2="204" y2="11.5" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.55" />
      <text
        x="50"
        y="32"
        fill="currentColor"
        fontSize="19.5"
        fontWeight="700"
        letterSpacing="1.4"
        style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
      >
        RE/MAX
      </text>
      <text
        x="50"
        y="45.5"
        fill="currentColor"
        fontSize="10.2"
        fontWeight="500"
        letterSpacing="2.8"
        style={{ fontFamily: "var(--font-instrument-sans), sans-serif" }}
      >
        COLLECTION
      </text>
    </svg>
  );
}

/**
 * Partner cards: warm #EBE5D9 logo tiles (h-32, 1px hairline border, zero stark #FFFFFF boxes),
 * optically normalized monochrome logos (max-h-10 max-w-[140px]), role, name, address, and phone link.
 */
export function PartnerCards({ partners }: { partners: readonly PartnerCardData[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
      {partners.map((partner, i) => {
        const size = partnerLogoSizes[partner.logo] ?? { width: 316, height: 233 };
        const isRemax = partner.logo.includes("re-max");
        return (
          <Reveal as="li" key={partner.name} delay={i * 80}>
            <article className="group flex h-full flex-col">
              <div className="flex h-32 items-center justify-center border border-[rgba(20,20,19,0.10)] bg-surface px-6">
                {isRemax ? (
                  <RemaxCollectionMark />
                ) : (
                  /* eslint-disable-next-line @next/next/no-img-element -- small original partner logo normalized via multiply blend */
                  <img
                    src={partner.logo}
                    alt={`Logo ${partner.name}`}
                    width={size.width}
                    height={size.height}
                    loading="lazy"
                    decoding="async"
                    className="h-10 max-h-10 w-auto max-w-[140px] scale-[1.18] object-contain opacity-85 mix-blend-multiply contrast-125 grayscale transition-opacity duration-300 group-hover:opacity-100"
                  />
                )}
              </div>
              <p className="mt-6 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-subtle">{partner.role}</p>
              <h3 className="mt-2 font-display text-display-sm text-fg">{partner.name}</h3>
              <address className="mt-3 text-[0.9375rem] not-italic text-muted">{partner.address}</address>
              <p className="mt-auto pt-3">
                <a
                  href={partner.phone.href}
                  className="inline-flex min-h-11 items-center gap-2.5 text-[0.9375rem] text-fg underline-offset-4 hover:underline tabular"
                >
                  <PhoneIcon className="size-4 shrink-0 text-muted" />
                  <span className="sr-only">Telefon </span>
                  {partner.phone.display}
                </a>
              </p>
            </article>
          </Reveal>
        );
      })}
    </ul>
  );
}
