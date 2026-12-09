"use client";
// Page body as a client component: its markup is rendered into the HTML once
// instead of also being serialized into the RSC payload (text-to-HTML ratio).
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { graph, webPageLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

const ITEMS = [
  ["Videos", "/videos", "Educational talks and interviews from Dr. Nanavati's Heart Matters channel."],
  ["Patient Testimonials", "/testimonials", "95 patient testimonials published on Google, Healthgrades, Zocdoc and sent to us directly."],
  ["Before and After", "/before-and-after", "Real angiogram images showing coronary blockages before and after stenting."],
  ["Gallery", "/gallery", "Photos from the practice, events and community."],
  ["In the News", "/news", "Updates from Dr. Nanavati's work in cardiovascular medicine."],
];
export default function MediaView({ description }: { description: string }) {
  return (
    <>
      <JsonLd data={graph(webPageLd({ route: "/media", title: "Media", description: description, type: "CollectionPage" }))} />
      <PageHeader eyebrow="Videos, news and stories" title="Media" bg="/hero.jpeg" crumbs={[{ name: "Home", route: "/" }, { name: "Media", route: "/media" }]} />
      <div className="container-x grid gap-8 py-14 sm:grid-cols-2 lg:grid-cols-3">
        {ITEMS.map(([t, h, d], i) => (<Reveal key={h} delay={i * 0.06} className="border-t border-rule-strong pt-5"><h2 className="m-0 font-serif text-[1.5rem] font-normal text-navy"><Link href={h} className="no-underline hover:underline underline-offset-4">{t}</Link></h2><p className="mt-2 text-ink-muted">{d}</p><Link href={h} className="link-u text-[.875rem]">Open →</Link></Reveal>))}
      </div>
      <section className="container-x max-w-[75ch] pb-6 leading-relaxed text-ink-muted" aria-labelledby="media-about">
        <h2 id="media-about" className="display mb-4 text-[1.75rem] text-navy">What you will find here</h2>
        <p>The <Link href="/videos" className="link-u">videos</Link> are short talks Dr. Nanavati recorded for patients and colleagues: how to recognize a heart attack in men and women, how atrial fibrillation leads to stroke and how that risk is lowered, what to expect after a coronary stent, why the radial artery in the wrist is often used for catheterization, and his yearly reviews of the most important cardiology trials.</p>
        <p className="mt-3">The <Link href="/before-and-after" className="link-u">before and after</Link> images are angiograms, X-ray pictures of the coronary arteries taken with contrast dye, showing narrowed vessels and the same vessels after angioplasty and stenting. They show plainly what a blockage looks like and what treatment changes.</p>
        <p className="mt-3"><Link href="/testimonials" className="link-u">Patient testimonials</Link> are reviews patients posted on Google, Healthgrades and Zocdoc or sent to the office directly. The <Link href="/gallery" className="link-u">gallery</Link> shows the team, the cath lab and Dr. Nanavati at conferences and community events, and <Link href="/news" className="link-u">In the News</Link> collects updates from his work in organized medicine.</p>
        <p className="mt-3">Everything in this section is meant to help you understand heart disease and the care Dr. Nanavati provides. It is general education, not personal medical advice. To discuss your own heart, call the office nearest you or <Link href="/appointments/online" className="link-u">request an appointment</Link>.</p>
      </section>
    </>
  );
}
