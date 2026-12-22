"use client";
// Page body as a client component: its markup is rendered into the HTML once
// instead of also being serialized into the RSC payload (text-to-HTML ratio).
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Cta from "@/components/Cta";
import JsonLd from "@/components/JsonLd";
import { graph, webPageLd } from "@/lib/seo";
import news from "../../../content/news.json";


export default function NewsView({ description }: { description: string }) {
  return (
    <>
      <JsonLd data={graph(webPageLd({ route: "/news", title: "In the News", description: description, type: "CollectionPage" }))} />
      <PageHeader eyebrow="Media" title="In the News" lede="Updates from Dr. Nanavati's work in cardiovascular medicine." crumbs={[{ name: "Home", route: "/" }, { name: "Media", route: "/media" }, { name: "In the News", route: "/news" }]} />
      <div className="container-x py-14">
        {news.map((n) => (
          <article key={n.slug} className="grid gap-6 border-t border-ink py-10 md:grid-cols-[1fr_1.2fr]">
            <div>
              <p className="eyebrow mb-3 text-[.75rem]">{new Date(n.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}</p>
              <h2 className="display text-[clamp(1.75rem,3vw,2.5rem)]"><Link href={`/news/${n.slug}`} className="no-underline hover:underline underline-offset-4">{n.title}</Link></h2>
            </div>
            <div>
              <p className="text-[1.0625rem] leading-relaxed text-ink-muted">{n.excerpt}</p>
              <Link href={`/news/${n.slug}`} className="link-u text-[.95rem]">Read “{n.title}” →</Link>
            </div>
          </article>
        ))}
        <section className="border-t border-ink pt-10 max-w-[75ch] leading-relaxed text-ink-muted" aria-labelledby="news-about">
          <h2 id="news-about" className="display mb-4 text-[1.75rem] text-navy">About Dr. Nanavati&apos;s work beyond the clinic</h2>
          <p>Alongside patient care in Bonita, San Diego, Poway and Redding, Dr. Vimal Nanavati is active in organized medicine. Within the California Medical Association he has served as Chair of Cal-PAC since October 2024, and he chaired the Organized Medical Staff Section from 2020 to 2024. National meetings such as the American Medical Association bring physicians from every state together to work on the problems patients share, from access to care to the cost of medicines.</p>
          <p className="mt-3">Read more about his training, credentials and leadership roles on the <Link href="/dr-vimal-nanavati" className="link-u">Dr. Vimal Nanavati</Link> page, or watch his talks on heart health on the <Link href="/videos" className="link-u">videos</Link> page. Journalists and event organizers can reach the practice through the <Link href="/contact" className="link-u">contact page</Link>.</p>
        </section>
      </div>
      <Cta />
    </>
  );
}
