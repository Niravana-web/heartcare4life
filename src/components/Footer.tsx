"use client";
// Client component on purpose: it is static markup, and as a client component the
// RSC payload carries only a module reference instead of the whole tree, which keeps
// every page's HTML lean (text-to-HTML ratio).
import Link from "next/link";
import Image from "next/image";
import { SITE, LOCATIONS, HOURS } from "@/lib/site";

// Icons live in the static sprite /icons.svg (cached once, not inlined on every page).
const social = [
  { k: "facebook", label: "Facebook", href: SITE.social.facebook, icon: "facebook" },
  { k: "x", label: "X (Twitter)", href: SITE.social.x, icon: "x" },
  { k: "linkedin", label: "LinkedIn", href: SITE.social.linkedin, icon: "linkedin" },
  { k: "instagram-office", label: "Instagram: Advanced Heart Care (@advancedheartcareinc)", href: SITE.social.instagramOffice, icon: "instagram" },
  { k: "instagram", label: "Instagram: Dr. Nanavati (@heartdoc530)", href: SITE.social.instagram, icon: "instagram" },
  { k: "youtube", label: "YouTube", href: SITE.social.youtube, icon: "youtube" },
];

const legal = [
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "Privacy", href: "/privacy" },
  { label: "Accessibility", href: "/accessibility-statement" },
  { label: "Open Payments Database", href: "/open-payments-database" },
  { label: "Sitemap", href: "/site-map" },
  { label: "Feedback", href: "/feedback" },
  { label: "Tell a Friend", href: "/tell-a-friend" },
];

export default function Footer() {
  return (
    <footer className="mt-20 bg-navy font-sans text-[#f4eee0b8]">
      <div className="container-x">
        <div className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Image src="/images/heartcare4life-logo-light-160.png" alt="" width={160} height={152} unoptimized loading="lazy" className="mb-4 h-14 w-auto" />
            <p className="m-0 mb-3.5 font-serif text-[1.35rem] font-medium uppercase tracking-[.14em] text-[#f4eee0]">HeartCare4life</p>
            <p className="m-0 max-w-[52ch] text-[.85rem] leading-[1.65] text-[#f4eee099]">
              Dr. Vimal Nanavati, MD, FACC — {SITE.tagline}. Advanced Heart Care, Inc. serves patients in Bonita, North San Diego and Poway (South &amp; North San Diego County), Redding (Northern California), and worldwide through telehealth consultations.
            </p>
            <p className="ft-h mt-6">Let&apos;s connect</p>
            <ul className="m-0 flex list-none flex-wrap gap-[9px] p-0">
              {social.map((s) => (
                <li key={s.k}>
                  <a href={s.href} target="_blank" rel="noopener" aria-label={s.label} title={s.label} className="ft-social">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><use href={`/icons.svg#${s.icon}`} /></svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="ft-h">Office locations</p>
            <ul className="m-0 list-none space-y-4 p-0 text-[.85rem] leading-relaxed">
              {LOCATIONS.map((l) => (
                <li key={l.id}>
                  <Link href={`/locations/${l.id}`} className="inline-block py-1 font-semibold text-[#f4eee0] no-underline hover:underline">{l.name}</Link><br />
                  <a href={l.maps} target="_blank" rel="noopener" className="inline-block py-1 text-[#f4eee0b8] no-underline hover:text-white">{l.street}{l.suite ? `, ${l.suite}` : ""}, {l.city}, {l.state} {l.zip}</a><br />
                  <a href={l.phoneHref} className="inline-block py-1 text-[#f4eee0] no-underline hover:underline">{l.phone}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="ft-h">Practice hours</p>
            <ul className="m-0 list-none space-y-1.5 p-0 text-[.85rem]">
              {HOURS.map((h) => (<li key={h.days}><span className="text-[#f4eee0]">{h.days}:</span> {h.hours}</li>))}
            </ul>
            <p className="ft-h mt-6">Quick links</p>
            <ul className="m-0 grid list-none grid-cols-2 gap-x-4 gap-y-1.5 p-0 text-[.85rem]">
              {[["Services", "/services"], ["Conditions", "/conditions"], ["Treatments", "/treatments"], ["Videos", "/videos"], ["Testimonials", "/testimonials"], ["Telehealth", "/appointments/telehealth"], ["Book online", "/appointments/online"], ["Contact", "/contact"]].map(([l, h]) => (
                <li key={h}><Link href={h} className="ft-link">{l}</Link></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/10 py-7 text-[.84rem] text-[#f4eee099]">
          <span className="basis-full text-[.78rem] text-[#f4eee0b3]">Information on this website is for general education only and does not replace medical advice from your physician. If you are experiencing a medical emergency, call 911.</span>
          <span suppressHydrationWarning>© {new Date().getFullYear()} HeartCare4life · Advanced Heart Care, Inc. · Dr. Vimal Nanavati</span>
          <span className="opacity-50">·</span>
          {legal.map((l, i) => (
            <span key={l.href} className="inline-flex items-center gap-3">
              <Link href={l.href} className="ft-link">{l.label}</Link>
              {i < legal.length - 1 && <span className="opacity-50">·</span>}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
