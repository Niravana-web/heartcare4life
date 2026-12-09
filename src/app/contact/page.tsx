import { buildMetadata } from "@/lib/seo";
import View from "./View";

export const metadata = buildMetadata({ title: "Contact Us | Three CA Offices", description: "Call Bonita (619) 585-0476 or Redding (530) 433-5427, or request an appointment online. Addresses, maps and hours for all three HeartCare4life offices.", route: "/contact" });

export default function Contact() {
  return <View description={metadata.description as string} />;
}
