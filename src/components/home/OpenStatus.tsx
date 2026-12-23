"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { openStatus, type OpenStatus as Status } from "@/lib/opening";
import { cn } from "@/lib/cn";

/** Live «Heute geöffnet bis 18:30» in Europe/Zurich. Rendered after mount (static export), space is reserved. */
export function OpenStatus({ className }: { className?: string }) {
  const [status, setStatus] = useState<Status | null>(null);
  useEffect(() => {
    const update = () => setStatus(openStatus(site.hours, site.specialDays));
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <p className={cn("flex min-h-[1.5em] items-baseline gap-3", className)} aria-live="polite">
      {status && (
        <>
          <span aria-hidden="true" className={cn("size-[0.55em] shrink-0", status.open ? "bg-brand" : "border-2 border-line-strong")} />
          <span>{status.text}</span>
        </>
      )}
    </p>
  );
}
