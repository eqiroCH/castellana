import { site } from "@/content/site";
import { cn } from "@/lib/cn";

export function HoursTable({ className }: { className?: string }) {
  const { hours, hoursNote } = site;
  return (
    <div className={className}>
      <table className="w-full">
        <caption className="sr-only">Öffnungszeiten</caption>
        <tbody>
          {hours.map((h, i) => (
            <tr key={h.label} className={cn("border-b border-line align-top", i === 0 && "border-t")}>
              <th scope="row" className="py-3 pr-4 text-left font-[420]">
                {h.label}
              </th>
              <td className="py-3 text-right whitespace-nowrap tabular">
                {h.slots.length === 0
                  ? "geschlossen"
                  : h.slots.map(([from, to]) => (
                      <span key={from} className="block">
                        {from} bis {to}
                      </span>
                    ))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {hoursNote.enabled && <p className="mt-3 text-small text-muted">{hoursNote.text}</p>}
    </div>
  );
}
