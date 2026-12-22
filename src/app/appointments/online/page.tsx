import { buildMetadata } from "@/lib/seo";
import View from "./View";

export const metadata = buildMetadata({ title: "Request an Appointment Online", description: "Request an appointment online with Dr. Vimal Nanavati, interventional cardiologist at HeartCare4life in Bonita, San Diego, Poway and Redding, CA. We will call to confirm your visit.", route: "/appointments/online" });

export default function OnlineAppointment() {
  return <View description={metadata.description as string} />;
}
