"use client";
// Client component that imports its own data: the video list and its VideoObject
// JSON-LD are rendered once into the HTML instead of also being serialized into the
// RSC payload, which kept the /videos page under a 10% text-to-HTML ratio.
import YouTube from "./YouTube";
import Reveal from "./Reveal";
import JsonLd from "./JsonLd";
import { graph, webPageLd, videoLd, videoSummary } from "@/lib/seo";
import videos from "../../content/videos.json";

export default function VideoGrid({ description }: { description: string }) {
  const list = [...videos].sort((a, b) => a.title.localeCompare(b.title));
  return (
    <>
      <JsonLd data={graph(webPageLd({ route: "/videos", title: "Videos", description, type: "CollectionPage" }), { "@type": "ItemList", itemListElement: list.map((v, i) => ({ "@type": "ListItem", position: i + 1, item: videoLd(v) })) })} />
      <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((v, i) => (
          <Reveal key={v.id} as="article" delay={(i % 3) * 0.06}>
            <YouTube id={v.id} title={v.title} />
            <h2 className="mt-3 font-serif text-[1.2rem] font-normal leading-snug text-navy">{v.title}</h2>
            <p className="mt-1 text-[.8rem] uppercase tracking-[.12em] text-ink-subtle">{v.channel}</p>
            <p className="mt-2 text-[.95rem] leading-relaxed text-ink-muted">{videoSummary(v, 170)}</p>
          </Reveal>
        ))}
      </div>
    </>
  );
}
