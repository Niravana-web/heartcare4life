import Link from "next/link";
import SiteMapGroups from "@/components/SiteMapGroups";
import PageHeader from "@/components/PageHeader";
import { allPages } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { SECTION_META } from "@/lib/routes";

export const metadata = buildMetadata({ title: "Sitemap", description: "Every page on heartcare4life.com: services, conditions, treatments, appointments, patient information, media and contact for Dr. Vimal Nanavati.", route: "/site-map" });
const EXTRA = [["/", "Home"], ["/testimonials", "Patient Testimonials"], ["/testimonials/submit", "Submit a Testimonial"], ["/videos", "Videos"], ["/news", "In the News"], ["/contact", "Contact Us"], ["/locations", "Practice Locations"], ["/appointments/online", "Online Appointment"], ["/appointments/general", "General Appointment"], ["/faqs", "FAQs"], ["/feedback", "Feedback"], ["/tell-a-friend", "Tell a Friend"], ["/media", "Media"], ["/patient-info", "Patient Info"]];

export default function SiteMap() {
  const pages = allPages();
  const groups = new Map<string, { route: string; name: string }[]>();
  for (const [r, n] of EXTRA) groups.set("General", [...(groups.get("General") ?? []), { route: r, name: n }]);
  for (const p of pages) {
    const key = SECTION_META[p.section]?.name ?? "General";
    if (groups.get(key)?.some((x) => x.route === p.route)) continue;
    groups.set(key, [...(groups.get(key) ?? []), { route: p.route, name: p.h1 }]);
  }
  return (
    <>
      <PageHeader title="Sitemap" lede="Every page on heartcare4life.com, grouped by section. Services covers the tests and procedures Dr. Nanavati performs, Conditions explains the heart problems he treats, Treatments and Compare help you weigh your options, and Appointments and Patient Info cover booking, insurance, billing and what to bring to your visit." crumbs={[{ name: "Home", route: "/" }, { name: "Sitemap", route: "/site-map" }]} />
      <SiteMapGroups groups={[...groups.entries()].map(([g, items]) => [g, [...items].sort((a, b) => a.name.localeCompare(b.name))])} />
      <section className="container-x max-w-[75ch] pb-14 leading-relaxed text-ink-muted" aria-labelledby="sitemap-help">
        <h2 id="sitemap-help" className="display mb-4 text-[1.75rem] text-navy">Can&apos;t find what you need?</h2>
        <p>Call the office nearest you and our staff will help: South San Diego, North San Diego and Poway at (619) 585-0476, or Northern California (Redding) at (530) 433-5427. Office hours are Monday to Thursday, 9:00 am to 5:00 pm, and Friday, 9:00 am to 12:00 pm. The Governor Dr office in North San Diego is by appointment only. Answers to the most common questions about booking, referrals, insurance and first visits are on the <Link href="/faqs" className="link-u">FAQs</Link> page, and you can <Link href="/appointments/online" className="link-u">request an appointment online</Link> at any time. A plain-text version of this list for search engines is available at <a href="/sitemap.xml" className="link-u">sitemap.xml</a>.</p>
      </section>
    </>
  );
}
