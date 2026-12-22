import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/TextLink";
import { ImportScene } from "./ImportScene";

export function Import() {
  return (
    <section id="import" data-surface="dark" aria-labelledby="import-title">
      <Container className="grid gap-x-6 gap-y-8 pt-section pb-10 lg:grid-cols-12 lg:pb-6">
        <h2 id="import-title" className="display text-d1 lg:col-span-9">
          Steht Ihr Auto in Texas, holen wir es nach Thalwil.
        </h2>
        <div className="flex flex-col items-start gap-6 lg:col-span-12 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-[36em] text-lead text-muted">
            Wir importieren Sportwagen aus der EU und den USA. Vom Preisvergleich bis zur Übergabe sind es sechs Schritte, und alle sechs übernehmen wir.
          </p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <ButtonLink href="/kontakt/?anliegen=import" variant="solid">
              Import anfragen
            </ButtonLink>
            <TextLink href="/import/">Preise, Fristen und Garantie</TextLink>
          </div>
        </div>
      </Container>
      <ImportScene />
    </section>
  );
}
