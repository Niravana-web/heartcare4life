"use client";
// Page body as a client component: rendered into the HTML once instead of also being
// serialized into the RSC payload (text-to-HTML ratio).
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Cta from "@/components/Cta";
import JsonLd from "@/components/JsonLd";
import { graph, webPageLd, faqLd, ID, locationLd } from "@/lib/seo";
import { LOCATIONS, hoursFor } from "@/lib/site";
import { COPY, faqsFor } from "./copy";

export default function LocationView({ id, services }: { id: string; services: { route: string; h1: string }[] }) {
  const l = LOCATIONS.find((x) => x.id === id)!; const c = COPY[id];
  const route = `/locations/${id}`;
  const faqs = faqsFor(id, l, c);
  return (
    <>
      <JsonLd data={graph(locationLd(l), webPageLd({ route, title: c.title, description: c.description, about: { "@id": ID.loc(l.id) }, extra: { mainEntity: { "@id": ID.loc(l.id) } } }), faqLd(faqs))} />
      <PageHeader eyebrow={`${l.city}, California`} title={c.title} lede={c.intro} crumbs={[{ name: "Home", route: "/" }, { name: "Practice Locations", route: "/locations" }, { name: l.name, route }]} />
      <div className="container-x grid gap-12 py-14 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="display text-[1.75rem]">Address &amp; phone</h2>
          <address className="mt-4 text-[1.1rem] not-italic leading-relaxed text-ink">{l.street}{l.suite ? `, ${l.suite}` : ""}<br />{l.city}, {l.state} {l.zip}</address>
          <p className="mt-3"><a href={l.phoneHref} className="link-u text-[1.25rem] font-semibold text-ink">{l.phone}</a></p>
          <div className="mt-5 flex flex-wrap gap-3"><Link href="/appointments/online" className="btn-primary">Book an appointment</Link><a href={l.maps} target="_blank" rel="noopener" className="btn-secondary">Driving directions</a></div>
          <h2 className="display mt-10 text-[1.75rem]">Hours</h2>
          <ul className="m-0 mt-4 list-none p-0">{hoursFor(l).map((h) => (<li key={h.days} className="flex justify-between gap-6 border-b border-rule py-2 text-[.95rem]"><span className="font-semibold">{h.days}</span><span className="text-ink-muted">{h.hours}</span></li>))}</ul>
          <p className="mt-4 text-[.95rem] text-ink-muted">{c.note}</p>
          <h2 className="display mt-10 text-[1.75rem]">Communities we serve from this office</h2>
          <p className="mt-3 leading-relaxed text-ink-muted">{c.areas.join(" · ")}</p>
        </div>
        <div>
          <div className="aspect-[4/3] overflow-hidden rounded-lg"><iframe src={l.mapEmbed ?? `https://maps.google.com/maps?q=${encodeURIComponent(`${l.street} ${l.city} ${l.state} ${l.zip}`)}&z=15&output=embed`} title={`Map to ${l.name}`} loading="lazy" className="h-full w-full border-0" referrerPolicy="no-referrer-when-downgrade" /></div>
          <h2 className="display mt-10 text-[1.75rem]">Services at HeartCare4life</h2>
          <ul className="m-0 mt-4 grid list-none gap-x-6 p-0 sm:grid-cols-2">{services.map((s) => (<li key={s.route} className="border-b border-rule py-2 text-[.95rem]"><Link href={s.route} className="no-underline text-ink hover:text-navy hover:underline underline-offset-4">{s.h1}</Link></li>))}</ul>
          <Link href="/services" className="link-u mt-3 inline-block text-[.9rem]">All services →</Link>
          <p className="mt-8 text-[.95rem] text-ink-muted">Your cardiologist at every location is <Link href="/dr-vimal-nanavati">Dr. Vimal Nanavati, MD, FACC</Link>, board certified in cardiology and interventional cardiology. Other offices: {LOCATIONS.filter((x) => x.id !== id).map((x, i) => (<span key={x.id}>{i > 0 && " · "}<Link href={`/locations/${x.id}`}>{x.name}</Link></span>))}.</p>
        </div>
      </div>

      <section className="border-t border-rule" aria-labelledby="location-faq">
        <div className="container-x py-14">
          <p className="eyebrow mb-4">Common questions</p>
          <h2 id="location-faq" className="display text-[clamp(1.8rem,3.2vw,2.6rem)]">Visiting our {l.city} office</h2>
          <dl className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-2">
            {faqs.map((f) => (
              <div key={f.q} className="border-t border-rule-strong pt-5">
                <dt className="m-0 font-serif text-[1.25rem] leading-snug text-navy">{f.q}</dt>
                <dd className="m-0 mt-2 text-[.95rem] leading-relaxed text-ink-muted">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Cta />
    </>
  );
}
