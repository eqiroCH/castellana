"use client";

import { useState } from "react";
import { CarStage } from "@/components/intro/CarStage";
import { DEFAULT_PAINT, type PaintId } from "@/components/intro/paints";
import { PaintPicker } from "./PaintPicker";

type CarConfiguratorProps = {
  framing: "split" | "stage";
  /** Aspect classes for the stage box (must match the poster for this framing). */
  stageClassName: string;
  pickerClassName?: string;
};

/** 3D car + paint swatches directly below it. Only the paint changes. */
export function CarConfigurator({ framing, stageClassName, pickerClassName }: CarConfiguratorProps) {
  const [paint, setPaint] = useState<PaintId>(DEFAULT_PAINT);
  return (
    <>
      <CarStage framing={framing} paint={paint} className={stageClassName} />
      <PaintPicker value={paint} onChange={setPaint} className={pickerClassName} />
    </>
  );
}
