import { importSteps } from "@/content/home";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Render } from "@/components/ui/Render";
import { TextLink } from "@/components/ui/TextLink";
import { YardLight } from "./YardLight";

const scene = "3D-Visualisierung: Wand aus grauen Containern, der rote steht offen, darin ein silbergrauer Porsche 911 GT3 RS mit Licht an";
const skins = ["a", "b", "c", "b", "a"] as const;

/**
 * Six steps, six containers. From 1120px on it is one picture from the 3D scene (scripts/showroom-3d/yard.py) with the
 * figures 1 to 5 painted on the doors, the text lies on top. Below that the same containers stack up as a tower: closed
 * ends as nine-slice skins that grow with their text, the open one as a picture. No scroll effect: the light in the red
 * container goes on once when it comes into view (YardLight).
 */
export function Import() {
  const last = importSteps.length - 1;
  return (
    <section id="import" data-surface="dark" aria-labelledby="import-title" className="yard">
      <Container className="yard-head">
        <h2 id="import-title" className="display text-d1">
          Steht Ihr Auto in Texas, holen wir es nach Thalwil.
        </h2>
        <p className="max-w-[36em] text-lead text-muted">
          Wir importieren Sportwagen aus der EU und den USA. Vom Preisvergleich bis zur Übergabe sind es sechs Schritte, und alle sechs übernehmen wir.
        </p>
      </Container>

      <div className="yard-wall">
        <div className="yard-plate">
          <Render name="yard-aus" alt="" sizes="min(167vw, 2660px)" />
          <Render name="yard" alt={scene} sizes="min(167vw, 2660px)" pictureClassName="yard-lit" />
        </div>
        <ol role="list" className="yard-steps">
          {importSteps.map((step, i) => (
            <li key={step.title} className="yard-step" data-skin={skins[i]}>
              {i === last && (
                <div className="yard-box">
                  <Render name="yard-box-aus" alt="" sizes="(min-width: 768px) 26rem, min(100vw, 32rem)" />
                  <Render name="yard-box" alt={scene} sizes="(min-width: 768px) 26rem, min(100vw, 32rem)" pictureClassName="yard-lit" />
                </div>
              )}
              <span aria-hidden="true" className="yard-figure display">
                {i + 1}
              </span>
              <div className="yard-text">
                <h3 className="display text-d4">{step.title}</h3>
                <p className="mt-2">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="yard-foot">
          <ButtonLink href="/kontakt/?anliegen=import" variant="solid">
            Import anfragen
          </ButtonLink>
          <TextLink href="/import/">Ablauf, Fristen und Garantie</TextLink>
        </div>
      </div>
      <YardLight />
    </section>
  );
}
