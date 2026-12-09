"use client";
// Client component so the RSC payload carries the graph as plain props. As a server
// component it was serialized as a doubly escaped HTML string, ~2x its size, on every page.
export default function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\u003c") }} />;
}
