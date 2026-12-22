import { buildMetadata } from "@/lib/seo";
import View from "./View";

export const metadata = buildMetadata({ title: "Heart Care in San Diego, Poway & Redding", description: "Four cardiology offices: Bonita, Governor Dr in San Diego, Pomerado Rd in Poway, and Redding, CA. Addresses, hours, phone numbers, maps and directions.", route: "/locations" });

export default function Locations() {
  return <View description={metadata.description as string} />;
}
