import { buildMetadata } from "@/lib/seo";
import View from "./View";

export const metadata = buildMetadata({ title: "Tell a Friend", description: "Tell a friend about Dr. Vimal Nanavati, interventional cardiologist at HeartCare4life in Bonita, San Diego and Redding, CA.", route: "/tell-a-friend" });

export default function TellAFriend() {
  return <View />;
}
