"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { isContactReason, limits, type ContactReason } from "./contact-schema";

export type Prefill = { anliegen: ContactReason | null; fahrzeug: string | null };

/**
 * Reads `?anliegen=` and `?fahrzeug=` and hands them to the form. The short form for sellers on the home page adds
 * `jahrgang` and `km`, both end up in the same field: «Porsche 911, Jahrgang 2019, 45’000 km».
 * Renders nothing. Must sit inside <Suspense> (static export): only this tiny
 * boundary is client-rendered, the form itself stays in the prerendered HTML.
 *
 *   /kontakt/?anliegen=probefahrt&fahrzeug=Porsche%20911%20GT3
 *   anliegen: see contactReasons in contact-schema.ts
 */
export function QueryPrefill({ onPrefill }: { onPrefill: (prefill: Prefill) => void }) {
  const params = useSearchParams();
  const rawReason = params.get("anliegen");
  const year = params.get("jahrgang")?.trim();
  const km = params.get("km")?.replace(/\s*km$/i, "").trim();
  const rawVehicle = [params.get("fahrzeug")?.trim(), year && `Jahrgang ${year}`, km && `${km} km`].filter(Boolean).join(", ");

  useEffect(() => {
    const anliegen = rawReason?.trim().toLowerCase() ?? null;
    const fahrzeug = rawVehicle.slice(0, limits.fahrzeug) || null;
    if (!anliegen && !fahrzeug) return;
    onPrefill({ anliegen: isContactReason(anliegen) ? anliegen : null, fahrzeug });
  }, [rawReason, rawVehicle, onPrefill]);

  return null;
}
