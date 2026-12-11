"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { openStatus, type OpenStatus as Status } from "@/lib/opening";
import { cn } from "@/lib/cn";

/** Live «Heute geöffnet bis 18:30» in Europe/Zurich. Rendered after mount (static export), space reserved. */
export function OpenStatus({ className }: { className?: string }) {
  const [status, setStatus] = useState<Status | null>(null);
  useEffect(() => {
    const update = () => setStatus(openStatus(site.hours));
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <p className={cn("flex min-h-7 items-center gap-2.5 text-body font-semibold text-fg", className)} aria-live="polite">
      {status && (
        <>
          <span aria-hidden="true" className={cn("size-2.5 shrink-0", status.open ? "bg-[#2f7a46]" : "bg-line-strong")} />
          {status.text}
        </>
      )}
    </p>
  );
}
