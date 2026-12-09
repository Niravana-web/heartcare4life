"use client";
// Client component that builds the home page's full entity graph itself, so the
// ~10 KB graph is written into the HTML once and not repeated in the RSC payload.
import JsonLd from "@/components/JsonLd";
import { graph, organizationLd, physicianLd, locationLd, webPageLd, videoLd } from "@/lib/seo";
import { SITE, LOCATIONS } from "@/lib/site";
import videos from "../../content/videos.json";
import { HOME_TITLE, FEATURED_VIDEOS } from "./home-consts";

export default function HomeJsonLd() {
  const vids = FEATURED_VIDEOS.map((id) => videos.find((v) => v.id === id)!).filter(Boolean);
  return <JsonLd data={graph(organizationLd(), physicianLd(), ...LOCATIONS.map(locationLd), webPageLd({ route: "/", title: HOME_TITLE, description: SITE.description, type: "WebPage" }), ...vids.map(videoLd))} />;
}
