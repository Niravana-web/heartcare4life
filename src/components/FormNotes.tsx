"use client";
import Link from "next/link";
import { LOCATIONS, HOURS } from "@/lib/site";

/** Practical notes shown beside every web form: emergencies, privacy, and how to reach a person. */
export default function FormNotes() {
  const south = LOCATIONS.find((l) => l.id === "south-san-diego")!;
  const north = LOCATIONS.find((l) => l.id === "northern-california")!;
  return (
    <section className="mt-12 border-t border-rule pt-8 text-[.95rem] leading-relaxed text-ink-muted" aria-labelledby="form-notes">
      <h2 id="form-notes" className="display mb-4 text-[1.5rem]">Before you send</h2>
      <p><strong className="text-ink">This form is not for emergencies.</strong> If you or someone near you has chest pain or pressure, pain spreading to the arm, jaw or back, shortness of breath, a cold sweat, nausea, sudden weakness or fainting, call 911 now. Do not wait for a reply to a web form.</p>
      <p className="mt-3">Please do not include medical details, test results, insurance numbers or other personal health information in a web form. For questions about your care, prescriptions or results, call the office and speak with our staff.</p>
      <p className="mt-3">To book, change or cancel an appointment, a phone call is the quickest way. South San Diego, North San Diego and Poway: <a href={south.phoneHref} className="link-u">{south.phone}</a>. Northern California (Redding): <a href={north.phoneHref} className="link-u">{north.phone}</a>. You can also <Link href="/appointments/online" className="link-u">request an appointment online</Link>.</p>
      <p className="mt-3">Our offices: {LOCATIONS.map((l) => `${l.name}, ${l.street}${l.suite ? `, ${l.suite}` : ""}, ${l.city}, ${l.state} ${l.zip}`).join("; ")}. Patients who live outside California or abroad can ask about <Link href="/appointments/telehealth" className="link-u">telehealth visits</Link> and <Link href="/appointments/international" className="link-u">consultations for international patients</Link>.</p>
      <p className="mt-3">Office hours: {HOURS.map((h) => `${h.days}, ${h.hours}`).join("; ")}.</p>
    </section>
  );
}
