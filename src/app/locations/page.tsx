import { buildMetadata } from "@/lib/seo";
import View from "./View";

export const metadata = buildMetadata({ title: "Heart Care in San Diego & Redding: Locations", description: "Three cardiology offices: 180 Otay Lakes Rd, Bonita · 5190 Governor Dr, San Diego · 2510 Airpark Dr, Redding. Hours, phone numbers, maps and directions.", route: "/locations" });

export default function Locations() {
  return <View description={metadata.description as string} />;
}
