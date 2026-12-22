"use client";
// The root not-found UI is serialized into the RSC payload of EVERY page (it is the
// fallback for the layout). As a client component it costs a module reference there
// instead of the full markup, which keeps every page's HTML lean.
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Cta from "@/components/Cta";
import LocationsBlock from "@/components/LocationsBlock";

const PLACES = [
  ["Cardiology services", "/services", "Diagnostic testing and interventional procedures."],
  ["Heart conditions", "/conditions", "What we diagnose and treat, in plain language."],
  ["Compare your options", "/compare", "Side-by-side guides to common heart procedures and tests."],
  ["Office locations", "/locations", "Bonita, North San Diego, Poway and Redding, California."],
  ["Book an appointment", "/appointments/online", "Request a visit or a telehealth second opinion."],
  ["Questions we hear often", "/faqs", "Insurance, referrals, telehealth and what to expect."],
];

export default function NotFoundBody() {
  return (
    <>
      <PageHeader
        eyebrow="Error 404"
        title="We could not find that page"
        lede="The link may be out of date, or the address may have a typo. Here is where most people go next."
        crumbs={[{ name: "Home", route: "/" }, { name: "Page not found", route: "/404" }]}
      />
      <div className="container-x grid gap-8 py-14 sm:grid-cols-2 lg:grid-cols-3">
        {PLACES.map(([label, href, blurb]) => (
          <article key={href} className="border-t border-rule-strong pt-5">
            <h2 className="m-0 font-serif text-[1.4rem] font-normal text-navy">
              <Link href={href} className="no-underline hover:underline underline-offset-4">{label}</Link>
            </h2>
            <p className="mb-4 mt-2 text-[.95rem] leading-relaxed text-ink-muted">{blurb}</p>
            <Link href={href} className="link-u text-[.875rem]">Open →</Link>
          </article>
        ))}
      </div>
      <Cta />
      <LocationsBlock compact />
    </>
  );
}
