import { site } from "@/content/site";
import { HoursTable } from "@/components/contact/HoursTable";
import { OpenStatus } from "@/components/home/OpenStatus";

/** Phone, e-mail, address and hours next to the form. */
export function ContactDetails({ className }: { className?: string }) {
  const { address, phone, email, languages } = site;
  return (
    <div className={className}>
      <OpenStatus className="font-[560]" />
      <a href={phone.href} className="link display mt-4 flex min-h-11 w-fit items-center text-d3 whitespace-nowrap">
        {phone.display}
      </a>
      <a href={email.href} className="link mt-1 flex min-h-11 w-fit items-center text-lead">
        {email.display}
      </a>
      <address className="mt-6 text-lead not-italic">
        {site.name}
        <br />
        {address.street}
        <br />
        {address.zip} {address.city}
      </address>
      <HoursTable className="mt-8" />
      <p className="mt-6 text-small text-muted">
        Wir beraten Sie auf {languages.slice(0, -1).join(", ")} und {languages.at(-1)}.
      </p>
    </div>
  );
}
