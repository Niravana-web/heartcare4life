import type { Metadata } from "next";
import NotFoundBody from "@/components/NotFoundBody";

export const metadata: Metadata = {
  title: { absolute: "Page Not Found | HeartCare4life" },
  description: "That page could not be found. Browse our cardiology services, conditions and office locations, or call to reach Dr. Vimal Nanavati's team.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <NotFoundBody />;
}
