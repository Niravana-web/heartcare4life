"use client";
// Client component on purpose: it is static markup, and as a client component the
// RSC payload carries only a module reference instead of the whole tree, which keeps
// every page's HTML lean (text-to-HTML ratio).
import Link from "next/link";
import { LOCATIONS } from "@/lib/site";

/**
 * Fixed tap-to-call bar, mobile only. A phone call is the primary conversion for
 * this practice and the header numbers scroll away, so this keeps one always in reach.
 * Body gets bottom padding via .has-callbar so it never covers the footer.
 */
export default function CallBar() {
  const [south, redding] = [LOCATIONS[0], LOCATIONS.find((l) => l.id === "northern-california") ?? LOCATIONS[1]];
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-rule-strong bg-cream-2/95 backdrop-blur-sm lg:hidden print:hidden">
      <div className="flex items-stretch gap-px">
        <a
          href={south.phoneHref}
          className="cb-call"
        >
          <span className="cb-k">{south.shortName}</span>
          <span className="cb-v">{south.phone}</span>
        </a>
        <a
          href={redding.phoneHref}
          className="cb-call border-x border-rule"
        >
          <span className="cb-k">{redding.shortName}</span>
          <span className="cb-v">{redding.phone}</span>
        </a>
        <Link
          href="/appointments/online"
          className="cb-book"
        >
          Book
        </Link>
      </div>
    </div>
  );
}
