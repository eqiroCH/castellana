import { cn } from "@/lib/cn";

/** Numbered steps. The figures are allowed here because the order is real. */
export function Steps({ steps, className }: { steps: ReadonlyArray<{ title: string; text: string }>; className?: string }) {
  return (
    <ol className={cn("border-t border-fg", className)}>
      {steps.map((step, i) => (
        <li key={step.title} className="grid grid-cols-[3.25rem_minmax(0,1fr)] border-b border-line py-7 sm:grid-cols-[6rem_minmax(0,1fr)] lg:py-9">
          <span aria-hidden="true" className="display text-d2 leading-none">
            {i + 1}
          </span>
          <div>
            <h3 className="display text-d3">{step.title}</h3>
            <p className="mt-3 max-w-[36em]">{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
