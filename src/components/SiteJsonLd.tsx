"use client";
// Client component on purpose: it builds the sitewide JSON-LD itself, so the RSC
// payload carries a module reference instead of a second copy of the graph.
import JsonLd from "./JsonLd";
import { graph, siteLdCompact } from "@/lib/seo";

export default function SiteJsonLd() {
  return <JsonLd data={graph(...siteLdCompact())} />;
}
