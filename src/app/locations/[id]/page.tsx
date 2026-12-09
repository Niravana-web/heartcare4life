import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { LOCATIONS } from "@/lib/site";
import { COPY } from "./copy";
import LocationView from "./View";
import { childrenOf } from "@/lib/content";

export const dynamicParams = false;
export function generateStaticParams() { return LOCATIONS.map((l) => ({ id: l.id })); }

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; const c = COPY[id]; if (!c) return {};
  return buildMetadata({ title: c.title, description: c.description, route: `/locations/${id}` });
}

export default async function LocationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const l = LOCATIONS.find((x) => x.id === id); const c = COPY[id];
  if (!l || !c) notFound();
  const services = childrenOf("/services").slice(0, 12).map((s) => ({ route: s.route, h1: s.h1 }));
  return <LocationView id={id} services={services} />;
}
