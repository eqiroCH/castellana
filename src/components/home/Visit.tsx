import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HoursTable } from "@/components/contact/HoursTable";
import { Photo } from "@/components/ui/Photo";
import { OpenStatus } from "./OpenStatus";

/** Besuch: the façade over the full width of the container, below it the three things people need. */
export function Visit() {
  const { address, phone, email, links } = site;
  return (
    <section id="besuch" data-surface="light" aria-labelledby="besuch-title" className="py-section">
      <Container>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-baseline lg:justify-between">
          <h2 id="besuch-title" className="display text-d2">
            Kommen Sie vorbei.
          </h2>
          <OpenStatus className="text-d4 font-[560]" />
        </div>
        {/* The façade is a panorama. Phones get the view into the lit showroom instead of half a sign. */}
        <Photo
          media="showroom-nacht"
          alt="Blick von der Strasse in den beleuchteten Showroom bei Nacht"
          sizes="150vw"
          className="mt-10 aspect-[3/2] w-full object-cover sm:hidden"
        />
        <Photo
          media="fassade-schild"
          alt="Fassade der Castellana Automobile AG an der Schützenstrasse in Thalwil"
          sizes="(min-width: 1600px) 1440px, 90vw"
          className="mt-10 aspect-[1170/441] w-full object-cover max-sm:hidden lg:mt-12"
        />
        <div className="mt-10 grid gap-x-6 gap-y-10 lg:mt-12 lg:grid-cols-12">
          <address className="text-lead not-italic lg:col-span-4">
            Castellana Automobile AG
            <br />
            {address.street}
            <br />
            {address.zip} {address.city}
            <span className="mt-4 block">
              <a href={phone.href} className="link flex min-h-11 w-fit items-center">
                {phone.display}
              </a>
              <a href={email.href} className="link flex min-h-11 w-fit items-center">
                {email.display}
              </a>
            </span>
          </address>
          <HoursTable className="lg:col-span-4" />
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-3 lg:col-start-10 lg:flex-col">
            <ButtonLink href="/kontakt/?anliegen=termin" variant="solid">
              Termin vereinbaren
            </ButtonLink>
            <ButtonLink href={links.googleRoute} variant="outline">
              Route planen
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
