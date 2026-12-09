import { buildMetadata } from "@/lib/seo";
import View from "./View";

export const metadata = buildMetadata({ title: "Media: Videos, Testimonials & News", description: "Videos, patient testimonials, before-and-after angiogram results, photo gallery and news from Dr. Vimal Nanavati and HeartCare4life.", route: "/media" });

export default function Media() {
  return <View description={metadata.description as string} />;
}
