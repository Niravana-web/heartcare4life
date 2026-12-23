import type { Metadata } from "next";
import { SITE, DOCTOR, LOCATIONS, OPENING_SPEC, SATURDAY_SPEC, REVIEWED } from "./site";

export function trimDesc(d: string, max = 158): string {
  d = d.replace(/\s+/g, " ").replace(/\s*\.php\s*/g, " / ").trim();
  if (d.length <= max) return d;
  const cut = d.slice(0, max);
  const end = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("; "));
  return (end > 80 ? cut.slice(0, end + 1) : cut.replace(/\s\S*$/, "") + "…").trim();
}
export const abs = (p: string) => (p.startsWith("http") ? p : SITE.url + p);

export function buildMetadata(opts: {
  title: string;
  description: string;
  route: string;
  image?: string;
  type?: "website" | "article";
  noBrand?: boolean;
}): Metadata {
  const title = opts.noBrand || opts.title.includes(SITE.name) ? opts.title : `${opts.title} | ${SITE.name}`;
  const description = trimDesc(opts.description);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: abs(opts.route) },
    openGraph: {
      title,
      description,
      url: abs(opts.route),
      siteName: SITE.name,
      type: opts.type ?? "website",
      locale: "en_US",
      images: [{ url: abs(opts.image ?? SITE.shareImage), alt: `${DOCTOR.name} — ${SITE.name}`, ...(opts.image ? {} : { width: 1200, height: 630 }) }],
    },
    // X falls back to og:title/description/image, so only the card type is needed.
    twitter: { card: "summary_large_image" },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  };
}

/* ---------- JSON-LD builders ---------- */
const ID = {
  org: SITE.url + "/#organization",
  doctor: SITE.url + "/#physician",
  website: SITE.url + "/#website",
  loc: (id: string) => `${SITE.url}/locations/${id}#clinic`,
};

function postalAddress(l: (typeof LOCATIONS)[number]) {
  return {
    "@type": "PostalAddress",
    streetAddress: l.suite ? `${l.street}, ${l.suite}` : l.street,
    addressLocality: l.city,
    addressRegion: l.state,
    postalCode: l.zip,
    addressCountry: "US",
  };
}

/**
 * Compact site entities for every page. The full organization, physician and
 * clinic graph is ~10 KB, and Next.js ships it twice (HTML plus the RSC payload),
 * which pushed every page under a 10% text-to-HTML ratio. The full graph is emitted
 * on the home page (and the doctor/location pages emit their own entity); every
 * other page gets these short nodes, which keep the same @ids so references resolve.
 */
export function siteLdCompact() {
  return [
    { "@type": "MedicalOrganization", "@id": ID.org, name: SITE.name, legalName: SITE.legalName, url: SITE.url, logo: abs(SITE.logo), telephone: LOCATIONS[0].phone },
    // Same dual type as physicianLd(): validators read a bare "Physician" as a
    // LocalBusiness and reject Person properties on it.
    { "@type": ["Physician", "Person"], "@id": ID.doctor, name: DOCTOR.fullName, url: abs(DOCTOR.route), image: abs(DOCTOR.image), medicalSpecialty: "Cardiovascular", telephone: LOCATIONS[0].phone, address: postalAddress(LOCATIONS[0]) },
    websiteLd(),
  ];
}

export function locationLd(l: (typeof LOCATIONS)[number]) {
  return {
    "@type": ["MedicalClinic", "LocalBusiness"],
    "@id": ID.loc(l.id),
    name: `${SITE.name} — ${l.name}`,
    alternateName: `${SITE.legalName}: Vimal Nanavati, MD`,
    url: abs(`/locations/${l.id}`),
    telephone: l.phone,
    image: abs(SITE.ogImage),
    address: {
      "@type": "PostalAddress",
      streetAddress: l.suite ? `${l.street}, ${l.suite}` : l.street,
      addressLocality: l.city,
      addressRegion: l.state,
      postalCode: l.zip,
      addressCountry: "US",
    },
    ...(l.geo ? { geo: { "@type": "GeoCoordinates", latitude: l.geo.lat, longitude: l.geo.lng } } : {}),
    priceRange: "$$",
    hasMap: l.maps,
    // An appointment-only office has no fixed hours, so none are claimed for it.
    ...(l.appointmentOnly ? {} : { openingHoursSpecification: [
      ...OPENING_SPEC.map((s) => ({ "@type": "OpeningHoursSpecification", ...s })),
      ...(l.saturdays ? [{ "@type": "OpeningHoursSpecification", ...SATURDAY_SPEC }] : []),
    ] }),
    // Cardiovascular is the only cardiology member of the MedicalSpecialty
    // enumeration; "Cardiology" and "Interventional Cardiology" are free text and
    // were rejected as invalid enum values. The readable form lives in the copy.
    medicalSpecialty: "Cardiovascular",
    parentOrganization: { "@id": ID.org },
    // schema.org no longer defines a `physician` predicate. employee is the valid
    // Organization property and carries the same meaning.
    employee: { "@id": ID.doctor },
  };
}

export function organizationLd() {
  return {
    "@type": ["MedicalOrganization", "MedicalBusiness"],
    "@id": ID.org,
    name: SITE.name,
    legalName: SITE.legalName,
    url: SITE.url,
    logo: abs(SITE.logo),
    image: abs(SITE.ogImage),
    description: SITE.description,
    foundingDate: String(SITE.founded),
    telephone: LOCATIONS[0].phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: LOCATIONS[0].suite ? `${LOCATIONS[0].street}, ${LOCATIONS[0].suite}` : LOCATIONS[0].street,
      addressLocality: LOCATIONS[0].city,
      addressRegion: LOCATIONS[0].state,
      postalCode: LOCATIONS[0].zip,
      addressCountry: "US",
    },
    medicalSpecialty: "Cardiovascular",
    identifier: { "@type": "PropertyValue", propertyID: "NPI", value: SITE.npi, url: `https://npiregistry.cms.hhs.gov/provider-view/${SITE.npi}` },
    areaServed: ["San Diego County, CA", "Chula Vista, CA", "Bonita, CA", "Poway, CA", "Redding, CA", "Shasta County, CA", "Northern California", "International patients"],
    sameAs: Object.values(SITE.social),
    founder: { "@id": ID.doctor },
    employee: { "@id": ID.doctor },
    location: LOCATIONS.map((l) => ({ "@id": ID.loc(l.id) })),
    contactPoint: LOCATIONS.map((l) => ({ "@type": "ContactPoint", telephone: l.phone, contactType: "appointments", areaServed: l.city + ", CA", availableLanguage: "English" })),
  };
}

export function physicianLd() {
  return {
    "@type": ["Physician", "Person"],
    "@id": ID.doctor,
    name: DOCTOR.fullName,
    // Directories list him with his middle initial; both forms help engines match the entity.
    alternateName: [DOCTOR.name, "Vimal Nanavati MD", "Vimal I. Nanavati, MD", "Dr. Vimal I. Nanavati", "Dr. V. Nanavati"],
    givenName: DOCTOR.givenName,
    familyName: DOCTOR.familyName,
    honorificPrefix: "Dr.",
    honorificSuffix: "MD, FACC",
    jobTitle: DOCTOR.jobTitle,
    description: `${DOCTOR.fullName} is ${DOCTOR.boardCertified.toLowerCase()} with ${DOCTOR.yearsExperience} years of experience. Recruited to Northern California from Ohio in 1997, he founded ${SITE.name} (${SITE.legalName}) and practices in Bonita, San Diego and Redding, California.`,
    image: abs(DOCTOR.image),
    url: abs(DOCTOR.route),
    medicalSpecialty: "Cardiovascular",
    knowsAbout: ["Coronary artery disease", "Coronary stenting", "Angioplasty", "Left atrial appendage closure", "Atrial fibrillation", "Venous ablation", "Advanced lipid testing", "Echocardiography", "Stress testing", "Preventive cardiology", "Telehealth cardiology second opinions"],
    worksFor: { "@id": ID.org },
    affiliation: { "@id": ID.org },
    // Own clinics belong in workLocation. The schema.org property for external
    // hospitals is intentionally not used here, since no external affiliation is verified.
    workLocation: LOCATIONS.map((l) => ({ "@id": ID.loc(l.id) })),
    // Physician is a LocalBusiness subtype in schema.org, so validators require an
    // address. The primary (Bonita) office is the practice's address of record.
    telephone: LOCATIONS[0].phone,
    address: postalAddress(LOCATIONS[0]),
    hasCredential: DOCTOR.credentials.map((c) => ({
      "@type": "EducationalOccupationalCredential",
      credentialCategory: c.category,
      name: c.name,
      recognizedBy: { "@type": "Organization", name: c.by },
    })),
    ...(DOCTOR.npi
      ? { identifier: { "@type": "PropertyValue", propertyID: "NPI", value: DOCTOR.npi, url: `https://npiregistry.cms.hhs.gov/provider-view/${DOCTOR.npi}` } }
      : {}),
    alumniOf: DOCTOR.alumniOf.map((name) => ({ "@type": "EducationalOrganization", name })),
    award: DOCTOR.awards,
    memberOf: [
      { "@type": "Organization", name: "American College of Cardiology" },
      { "@type": "Organization", name: "California Medical Association" },
    ],
    sameAs: [SITE.social.linkedin, SITE.social.youtube, SITE.social.x, SITE.social.instagram, SITE.social.facebook, ...DOCTOR.profiles],
  };
}

export function websiteLd() {
  return {
    "@type": "WebSite",
    "@id": ID.website,
    url: SITE.url,
    name: SITE.name,
    publisher: { "@id": ID.org },
    inLanguage: "en-US",
  };
}

export function breadcrumbLd(items: { name: string; route: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.route) })),
  };
}

export function webPageLd(opts: { route: string; title: string; description: string; type?: string; about?: object; dateModified?: string; citation?: object[]; extra?: object }) {
  return {
    "@type": opts.type ?? "MedicalWebPage",
    "@id": abs(opts.route) + "#webpage",
    url: abs(opts.route),
    name: opts.title,
    description: opts.description,
    isPartOf: { "@id": ID.website },
    about: opts.about ?? { "@id": ID.org },
    author: { "@id": ID.doctor },
    reviewedBy: { "@id": ID.doctor },
    publisher: { "@id": ID.org },
    inLanguage: "en-US",
    audience: { "@type": "MedicalAudience", audienceType: "Patient" },
    dateModified: opts.dateModified ?? REVIEWED,
    // Google documents lastReviewed + reviewedBy for health content. The same date is
    // already shown to readers in AuthorBlock, so the markup matches the visible page.
    lastReviewed: opts.dateModified ?? REVIEWED,
    speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1"] },
    ...(opts.citation?.length ? { citation: opts.citation } : {}),
    ...(opts.extra ?? {}),
  };
}

/**
 * Authoritative sources a page actually cites, emitted as schema `citation`.
 * On a YMYL medical site these are the strongest trust signal answer engines read,
 * and the content already links them inline. Allowlisted to medical/government
 * bodies so a stray outbound link never poses as a clinical reference.
 */
const CITABLE = /^https?:\/\/(?:www\.)?(?:heart\.org|stroke\.org|nhlbi\.nih\.gov|medlineplus\.gov|cdc\.gov|acc\.org|fda\.gov|hhs\.gov|nih\.gov|ncbi\.nlm\.nih\.gov|pubmed\.ncbi\.nlm\.nih\.gov|ahajournals\.org|cms\.gov)\//i;

export function citationsFrom(body: string) {
  const seen = new Map<string, string>();
  for (const [, name, url] of body.matchAll(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g)) {
    if (CITABLE.test(url) && !seen.has(url)) seen.set(url, name.replace(/\s+/g, " ").trim());
  }
  return [...seen].map(([url, name]) => ({ "@type": "WebPage", name, url }));
}

export function faqLd(pairs: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: pairs.map((p) => ({ "@type": "Question", name: p.q, acceptedAnswer: { "@type": "Answer", text: p.a } })),
  };
}

/** Plain one-line summary of a YouTube description: emoji and hashtags stripped, trimmed. */
export function videoSummary(v: { title: string; channel: string; description?: string; summary?: string }, max = 160) {
  if (v.summary) return v.summary;
  const d = (v.description || "").replace(/[\p{Extended_Pictographic}️‍]/gu, "").replace(/#\w+/g, "").replace(/\s+/g, " ").trim();
  return trimDesc(d || `${v.title} — ${v.channel}`, max);
}

export function videoLd(v: { id: string; title: string; channel: string; uploadDate?: string | null; duration?: string | null; description?: string; summary?: string }) {
  return {
    "@type": "VideoObject",
    name: v.title,
    // Trimmed: full YouTube descriptions run to 2 KB each and bloated pages with many videos.
    description: videoSummary(v, 160),
    thumbnailUrl: [`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`],
    uploadDate: v.uploadDate ?? "2025-01-01",
    ...(v.duration ? { duration: v.duration } : {}),
    embedUrl: `https://www.youtube.com/embed/${v.id}`,
    contentUrl: `https://www.youtube.com/watch?v=${v.id}`,
    publisher: { "@id": ID.org },
    author: { "@id": ID.doctor },
  };
}

export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}

export { ID };
