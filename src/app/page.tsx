import { buildMetadata } from "@/lib/seo";
import { childrenOf, excerpt } from "@/lib/content";
import { HOME_TITLE } from "./home-consts";
import HomeView from "./HomeView";

export const metadata = buildMetadata({
  title: HOME_TITLE,
  description: "Board-certified interventional cardiologist Dr. Vimal Nanavati, 32 years of experience. Offices in Bonita, San Diego, Poway and Redding, CA. Telehealth available.",
  route: "/",
});

export default function Home() {
  const conditions = childrenOf("/conditions").slice(0, 6).map((c) => ({ route: c.route, h1: c.h1, excerpt: excerpt(c, 150) }));
  return <HomeView conditions={conditions} />;
}
