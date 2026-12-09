"use client";
// Article body as a client component: rendered into the HTML once instead of also
// being serialized into the RSC payload (text-to-HTML ratio).
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Cta from "@/components/Cta";
import JsonLd from "@/components/JsonLd";
import { graph, abs, ID } from "@/lib/seo";
import news from "../../../../content/news.json";

export default function ArticleView({ slug }: { slug: string }) {
  const n = news.find((x) => x.slug === slug)!;
  const route = `/news/${n.slug}`;
  return (
    <>
      <JsonLd data={graph({ "@type": "NewsArticle", "@id": abs(route) + "#article", headline: n.title, description: n.excerpt, image: n.images.map(abs), datePublished: n.date, dateModified: n.date, author: { "@id": ID.doctor }, publisher: { "@id": ID.org }, mainEntityOfPage: { "@type": "WebPage", "@id": abs(route) + "#webpage" } })} />
      <PageHeader eyebrow={new Date(n.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })} title={n.title} crumbs={[{ name: "Home", route: "/" }, { name: "Media", route: "/media" }, { name: "In the News", route: "/news" }, { name: n.title, route }]} />
      <article className="container-x py-14">
        <div className="prose-hc">
          {n.body.split("\n\n").map((p, i) => <p key={i}>{p}</p>)}
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {n.images.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={src} src={src} alt={i === 0 ? "Dr. Vimal Nanavati at the American Medical Association meeting" : "Dr. Vimal Nanavati with AMA President Dr. Sandra Adamson Fryhofer"} className="w-full rounded-lg" loading="lazy" />
          ))}
        </div>
        <p className="mt-10 max-w-[75ch] leading-relaxed text-ink-muted">Learn more about Dr. Nanavati&apos;s leadership in the California Medical Association and his training on the <Link href="/dr-vimal-nanavati" className="link-u">Dr. Vimal Nanavati</Link> page, or see all updates on <Link href="/news" className="link-u">In the News</Link>.</p>
      </article>
      <Cta />
    </>
  );
}
