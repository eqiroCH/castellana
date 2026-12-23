import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HoursTable } from "@/components/contact/HoursTable";
import { Photo } from "@/components/ui/Photo";
import { TextLink } from "@/components/ui/TextLink";
import { Todo } from "@/components/ui/Todo";
import { OpenStatus } from "./OpenStatus";

/**
 * Besuch: the page ends where the hero began, in front of the lit hall, this time as a real photo from the street. It is
 * only 1170px wide and never shown larger; its dark sides melt into the slate. Below it everything you need to get there.
 */
export function Visit() {
  const { address, phone, email, links } = site;
  return (
    <section id="besuch" data-surface="dark" aria-labelledby="besuch-title" className="visit">
      <div className="visit-photo">
        <Photo media="showroom-nacht" alt="Der Showroom an der Schützenstrasse bei Nacht, von der Strasse aus: Ferrari und Porsche in der beleuchteten Halle, darüber die Büros" sizes="(min-width: 1170px) 1170px, (min-width: 820px) 100vw, 806px" position="48% 50%" />
      </div>
      <Container className="grid gap-x-6 gap-y-12 pb-section lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 id="besuch-title" className="display text-d1">
            Kommen Sie vorbei.
          </h2>
          <OpenStatus className="mt-6 text-d4 font-[560] lg:mt-8" />
          <div className="mt-9 grid gap-3 xs:flex xs:flex-wrap">
            <ButtonLink href="/kontakt/?anliegen=termin" variant="solid">
              Termin vereinbaren
            </ButtonLink>
            <ButtonLink href={links.googleRoute} variant="outline">
              Route planen
            </ButtonLink>
          </div>
          <TextLink href="/showroom/" className="mt-5">
            Fotos und Videos aus dem Showroom
          </TextLink>
          <Todo kind="bild">Aktuelles Foto der Halle bei Dämmerung, mind. 2400 px breit</Todo>
        </div>
        <div className="lg:col-span-5">
          <div className="flex flex-wrap justify-between gap-x-10 gap-y-4 text-lead">
            <address className="not-italic">
              {address.street}
              <br />
              {address.zip} {address.city}
            </address>
            <p>
              <a href={phone.href} className="link flex min-h-11 w-fit items-center lg:min-h-8">
                {phone.display}
              </a>
              <a href={email.href} className="link flex min-h-11 w-fit items-center lg:min-h-8">
                {email.display}
              </a>
            </p>
          </div>
          <HoursTable className="mt-8" />
        </div>
      </Container>
    </section>
  );
}
