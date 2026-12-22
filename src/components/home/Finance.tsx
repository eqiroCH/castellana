import { Container } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/TextLink";

export function Finance() {
  return (
    <section id="finanzierung" data-surface="light" aria-labelledby="finanzierung-title" className="bg-concrete">
      <Container className="grid gap-x-6 gap-y-5 py-14 lg:grid-cols-12 lg:items-baseline lg:py-20">
        <h2 id="finanzierung-title" className="display text-d3 lg:col-span-5">
          Leasing, Finanzierung, Eintausch
        </h2>
        <p className="max-w-[36em] text-lead lg:col-span-5">
          Wir rechnen Ihnen die Rate durch, bevor Sie sich entscheiden. Leasing läuft zum Beispiel über Alphera Financial Services, Ihr bisheriges Auto nehmen wir in
          Zahlung.
        </p>
        <TextLink href="/partner/" className="justify-self-start lg:col-span-2 lg:justify-self-end">
          Partner ansehen
        </TextLink>
      </Container>
    </section>
  );
}
