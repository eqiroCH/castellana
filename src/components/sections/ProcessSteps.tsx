import { cn } from "@/lib/cn";
import { Reveal } from "@/components/ui/Reveal";

export type ProcessStep = { title: string; text: string };

type ProcessStepsProps = {
  steps: ReadonlyArray<ProcessStep>;
  headingLevel?: "h3" | "h4";
  className?: string;
};

/**
 * Clean Swiss numbered 4-step grid — instant readability, zero per-frame scroll layout reads.
 */
export function ProcessSteps({ steps, headingLevel: Title = "h3", className }: ProcessStepsProps) {
  return (
    <ol className={cn("grid border-t border-line sm:grid-cols-2 lg:grid-cols-4", className)}>
      {steps.map((step, i) => {
        const last = i === steps.length - 1;
        return (
          <Reveal
            as="li"
            key={step.title}
            delay={i * 60}
            className={cn(
              "py-8 sm:px-6 sm:first:pl-0 sm:nth-[2n+1]:pl-0 lg:px-7 lg:first:pl-0 lg:last:pr-0",
              i > 0 && "max-sm:border-t max-sm:border-line",
              i >= 2 && "sm:max-lg:border-t sm:max-lg:border-line",
              i % 2 === 1 && "sm:max-lg:border-l sm:max-lg:border-line",
              i > 0 && "lg:border-l lg:border-line",
            )}
          >
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className={cn("size-[6px]", last ? "bg-brand" : "border border-fg/55 bg-transparent")}
              />
              <span className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-subtle tabular" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <Title className="mt-4 font-display text-display-sm text-fg">
              <span className="sr-only">Schritt {i + 1}: </span>
              {step.title}
            </Title>
            <p className="mt-2.5 max-w-xs text-[0.9375rem] leading-relaxed text-muted">{step.text}</p>
          </Reveal>
        );
      })}
    </ol>
  );
}
