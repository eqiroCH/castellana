import type { ReactNode } from "react";

/** Typography for the legal pages: heading on the left, copy on the right, one line per section. */

const copy =
  "space-y-5 [&_a]:underline [&_a]:decoration-line-strong [&_a]:underline-offset-4 [&_a:hover]:decoration-current [&_strong]:font-[600]";

type LegalSectionProps = { id: string; number?: number; title: ReactNode; children: ReactNode };

export function LegalSection({ id, number, title, children }: LegalSectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="grid gap-x-6 gap-y-5 border-t border-line py-10 lg:grid-cols-12 lg:py-14">
      <h2 id={`${id}-title`} className="display text-d4 lg:sticky lg:top-28 lg:col-span-4 lg:self-start lg:pr-6">
        {number && <>{number}. </>}
        {title}
      </h2>
      <div className={`${copy} max-w-[37em] lg:col-span-7 lg:col-start-6`}>{children}</div>
    </section>
  );
}

/** Sub-heading inside a section. */
export function LegalSubheading({ children }: { children: ReactNode }) {
  return <h3 className="pt-3 font-[600] first:pt-0">{children}</h3>;
}

export function LegalList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="relative pl-6">
          <span aria-hidden="true" className="absolute top-[0.6em] left-0 size-1.5 bg-line-strong" />
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Label and value pairs (company facts). */
export function LegalFacts({ rows }: { rows: Array<{ label: string; value: ReactNode }> }) {
  return (
    <dl className="border-t border-line">
      {rows.map((row) => (
        <div key={row.label} className="grid gap-x-6 border-b border-line py-3 last:border-b-0 sm:grid-cols-[10rem_minmax(0,1fr)]">
          <dt className="text-muted">{row.label}</dt>
          <dd>{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Table of contents. */
export function LegalToc({ items }: { items: Array<{ id: string; title: string }> }) {
  return (
    <nav aria-labelledby="toc-title" className="grid gap-x-6 gap-y-5 border-t border-fg py-10 lg:grid-cols-12 lg:py-14">
      <h2 id="toc-title" className="display text-d4 lg:col-span-4">
        Inhalt
      </h2>
      <ol className="grid gap-x-6 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
        {items.map((item, i) => (
          <li key={item.id}>
            <a href={`#${item.id}`} className="link inline-flex min-h-11 items-center gap-3 decoration-transparent">
              <span className="w-6 text-muted tabular">{i + 1}</span>
              {item.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
