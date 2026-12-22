import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "@/components/ui/Icons";
import { Container } from "@/components/ui/Container";

/** The one red band of a page: its main action, over the full width, right before the footer or at the end of the stock list. */
export function ExitBar({ href, children, note }: { href: string; children: ReactNode; note?: ReactNode }) {
  return (
    <Link href={href} className="exit-bar relative isolate block">
      <Container className="flex min-h-28 items-center justify-between gap-6 py-6 lg:min-h-40">
        <span>
          <span className="display block text-d2">{children}</span>
          {note && <span className="mt-2 block lg:text-lead">{note}</span>}
        </span>
        <ArrowRight className="exit-arrow size-8 shrink-0 lg:size-14" />
      </Container>
    </Link>
  );
}
