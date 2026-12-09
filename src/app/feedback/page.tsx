import { buildMetadata } from "@/lib/seo";
import View from "./View";

export const metadata = buildMetadata({ title: "Feedback", description: "We are trying to make our website as helpful and informative as possible. Share your comments or suggestions about heartcare4life.com.", route: "/feedback" });

export default function Feedback() {
  return <View />;
}
