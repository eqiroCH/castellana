import type { FaqItem } from "@/content/site";
import { cn } from "@/lib/cn";

/** Questions and answers, all open: a handful of answers does not need an accordion. */
export function Answers({ items, className }: { items: ReadonlyArray<FaqItem>; className?: string }) {
  return (
    <dl className={cn("border-t border-fg", className)}>
      {items.map((item) => (
        <div key={item.question} className="grid gap-x-6 gap-y-3 border-b border-line py-7 lg:grid-cols-12 lg:py-9">
          <dt className="display text-d4 lg:col-span-5 lg:pr-6">{item.question}</dt>
          <dd className="max-w-[36em] lg:col-span-7">{item.answer}</dd>
        </div>
      ))}
    </dl>
  );
}

/** schema.org FAQPage for the same items (render with <JsonLd data={…} />). */
export function faqPageJsonLd(items: ReadonlyArray<FaqItem>): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
