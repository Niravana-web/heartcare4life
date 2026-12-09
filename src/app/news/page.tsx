import { buildMetadata } from "@/lib/seo";
import View from "./View";

export const metadata = buildMetadata({ title: "In the News | Dr. Vimal Nanavati", description: "News, meetings and updates from Dr. Vimal Nanavati and HeartCare4life, interventional cardiology in Bonita, San Diego and Redding, CA.", route: "/news" });

export default function News() {
  return <View description={metadata.description as string} />;
}
