"use client";
// Page body as a client component: its markup is rendered into the HTML once
// instead of also being serialized into the RSC payload (text-to-HTML ratio).
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Cta from "@/components/Cta";
import JsonLd from "@/components/JsonLd";
import { graph, webPageLd, ID, locationLd } from "@/lib/seo";
import { LOCATIONS, HOURS } from "@/lib/site";


const BLURB: Record<string, string> = {
  "south-san-diego": "Our South San Diego office in Bonita serves Chula Vista, National City, Eastlake, Otay Ranch, Spring Valley and the South Bay. Full in-office diagnostic testing including echocardiography, stress testing, vascular ultrasound and Holter monitoring.",
  "north-san-diego": "Our North San Diego office on Governor Drive serves University City, La Jolla, Clairemont, Mira Mesa and central San Diego. Visits are by appointment only. Please call the South San Diego number to schedule.",
  "poway": "Our Poway office on Pomerado Road is convenient for Poway, Rancho Bernardo, Rancho Peñasquitos, Scripps Ranch and inland North San Diego County. Please call (619) 585-0476 to schedule.",
  "northern-california": "Dr. Nanavati was recruited to Redding in 1997 to build a quality cardiology program for the Northern Coast of California. The Airpark Drive office serves Redding, Shasta County, Anderson, Red Bluff and the surrounding communities, with selected Saturday hours.",
};

export default function LocationsView({ description }: { description: string }) {
  return (
    <>
      <JsonLd data={graph(...LOCATIONS.map(locationLd), webPageLd({ route: "/locations", title: "Heart Care in San Diego and Redding", description: description, type: "CollectionPage", about: { "@id": ID.org } }))} />
      <PageHeader eyebrow="Practice locations" title="Heart Care in San Diego and Redding" lede="HeartCare4life provides heart care in San Diego and Redding from four offices, plus telehealth consultations for patients anywhere in the world." crumbs={[{ name: "Home", route: "/" }, { name: "Practice Locations", route: "/locations" }]} />
      <div className="container-x py-14">
        <section className="max-w-[75ch] pb-6 leading-relaxed text-ink-muted" aria-labelledby="choose-office">
          <h2 id="choose-office" className="display mb-4 text-[1.75rem] text-navy">Choosing an office</h2>
          <p>Every office is staffed by the same cardiologist, Dr. Vimal Nanavati, so choose the one that is easiest for you to reach. The Bonita office is the primary Southern California clinic and has in-office echocardiography, stress testing, vascular ultrasound, Holter monitoring and advanced lipid testing. The North San Diego office in University City offers consultations, follow-up visits and preventive cardiology, and its appointments are booked through the Bonita team at (619) 585-0476. The Poway office on Pomerado Road is convenient for Rancho Bernardo and inland North San Diego County, and is booked at the same number. The Redding office serves Shasta County and the North State and is the only office with Saturday appointments, on selected Saturdays. If travel is difficult, a <Link href="/appointments/telehealth" className="link-u">telehealth visit</Link> may be an option.</p>
          <h2 className="display mb-4 mt-8 text-[1.75rem] text-navy">What we help with</h2>
          <p>HeartCare4life is an independent heart and vascular practice. We help with long-term heart health as well as new symptoms. Common reasons to visit include <Link href="/conditions/chest-pain" className="link-u">chest pain</Link>, <Link href="/conditions/heart-palpitations" className="link-u">palpitations</Link>, a <Link href="/conditions/heart-murmur" className="link-u">heart murmur</Link>, high blood pressure, high cholesterol and leg circulation problems. Care is personal: you see the same cardiologist each time, and he explains your heart condition and your choices in plain words. If you need a minimally invasive procedure such as <Link href="/services/coronary-stenting" className="link-u">coronary stenting</Link>, it is done at an affiliated hospital. See the <Link href="/services" className="link-u">full list of heart tests and treatments</Link>.</p>
        </section>
        {LOCATIONS.map((l, i) => (
          <section key={l.id} id={l.id} className={`grid scroll-mt-24 gap-8 py-10 md:grid-cols-[1fr_1.2fr] ${i > 0 ? "border-t border-rule" : ""}`}>
            <div>
              <p className="eyebrow mb-3">{l.city}, California</p>
              <h2 className="display text-[clamp(1.75rem,3vw,2.5rem)]"><Link href={`/locations/${l.id}`} className="no-underline hover:underline underline-offset-4">{l.name}</Link></h2>
              <address className="mt-4 text-[1.05rem] not-italic leading-relaxed text-ink-muted">{l.street}{l.suite ? `, ${l.suite}` : ""}<br />{l.city}, {l.state} {l.zip}</address>
              <p className="mt-3"><a href={l.phoneHref} className="link-u text-[1.15rem] font-semibold text-ink">{l.phone}</a></p>
              <p className="mt-4 max-w-[60ch] leading-relaxed text-ink-muted">{BLURB[l.id]}</p>
              <div className="mt-5 flex flex-wrap gap-3"><Link href="/appointments/online" className="btn-primary">Book an appointment</Link><a href={l.maps} target="_blank" rel="noopener" className="btn-secondary">Driving directions</a></div>
            </div>
            {l.mapEmbed ? <div className="aspect-[4/3] overflow-hidden rounded-lg"><iframe src={l.mapEmbed} title={`Map to ${l.name}`} loading="lazy" className="h-full w-full border-0" referrerPolicy="no-referrer-when-downgrade" /></div>
              : <div className="aspect-[4/3] overflow-hidden rounded-lg"><iframe src={`https://maps.google.com/maps?q=${encodeURIComponent(`${l.street} ${l.city} ${l.state} ${l.zip}`)}&z=15&output=embed`} title={`Map to ${l.name}`} loading="lazy" className="h-full w-full border-0" referrerPolicy="no-referrer-when-downgrade" /></div>}
          </section>
        ))}
        <section className="border-t border-rule pt-10">
          <h2 className="display text-[1.75rem]">Practice hours</h2>
          <ul className="m-0 mt-5 max-w-[520px] list-none p-0">{HOURS.map((h) => (<li key={h.days} className="flex justify-between gap-6 border-b border-rule py-2 text-[.95rem]"><span className="font-semibold">{h.days}</span><span className="text-ink-muted">{h.hours}</span></li>))}</ul>
        </section>
      </div>
      <Cta title="Can't come to us? We'll come to you." body="Dr. Nanavati offers telehealth second opinions and international consultations. Expert health consultation, any time, anywhere." />
    </>
  );
}
