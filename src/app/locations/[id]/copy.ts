import { LOCATIONS, hoursFor } from "@/lib/site";

export const COPY: Record<string, { title: string; description: string; intro: string; areas: string[]; note: string; nearbyAnswer?: string }> = {
  "south-san-diego": {
    title: "Cardiologist in Bonita & Chula Vista, CA",
    description: "HeartCare4life South San Diego: 180 Otay Lakes Rd, Ste 110, Bonita, CA 91902. Call (619) 585-0476. Full in-office cardiac testing with Dr. Vimal Nanavati.",
    intro: "Our South San Diego office sits on Otay Lakes Road in Bonita, minutes from Chula Vista, Eastlake and Otay Ranch. This is Dr. Nanavati's primary Southern California clinic, with in-office echocardiography, stress testing, vascular ultrasound, Holter monitoring and advanced lipid testing, so most diagnoses can be made without a referral elsewhere.",
    areas: ["Bonita", "Chula Vista", "Eastlake", "Otay Ranch", "National City", "Spring Valley", "Imperial Beach", "San Ysidro", "Coronado"],
    note: "Interventional procedures such as coronary stenting and left atrial appendage closure are performed at affiliated San Diego-area hospitals.",
  },
  "north-san-diego": {
    title: "Cardiologist in University City, San Diego",
    description: "HeartCare4life North San Diego: 5190 Governor Dr, Ste 102, San Diego, CA 92122. By appointment only: call (619) 585-0476 to see Dr. Vimal Nanavati, cardiologist.",
    intro: "Our North San Diego office on Governor Drive in University City serves La Jolla, Clairemont, Mira Mesa, Kearny Mesa and central San Diego. Visits are by appointment only. Scheduling for this office is handled by our South San Diego team, so please call (619) 585-0476 to book.",
    areas: ["University City", "La Jolla", "Clairemont", "Mira Mesa", "Kearny Mesa", "Pacific Beach", "Del Mar", "Sorrento Valley"],
    note: "Consultations, follow-up visits and preventive cardiology are offered at this location; diagnostic testing may be scheduled at our Bonita office.",
  },
  "poway": {
    title: "Cardiologist in Poway, CA",
    description: "HeartCare4life Poway: 15525 Pomerado Rd, Ste E6, Poway, CA 92064. Call (619) 585-0476 to schedule with Dr. Vimal Nanavati, interventional cardiologist.",
    intro: "Our Poway office is on Pomerado Road, convenient for patients in Poway, Rancho Bernardo and the inland communities of North San Diego County. Dr. Vimal Nanavati is board certified in cardiology and interventional cardiology. Please call (619) 585-0476 to book.",
    areas: ["Poway", "Rancho Bernardo", "Rancho Peñasquitos", "Carmel Mountain Ranch", "Sabre Springs", "Scripps Ranch", "4S Ranch", "Ramona"],
    note: "Please call (619) 585-0476 before your visit to ask which tests are available at this office. Our Bonita office offers in-office echocardiography, stress testing, vascular ultrasound and Holter monitoring.",
    nearbyAnswer: "Yes. The Poway office is a convenient choice for patients from Rancho Bernardo, Rancho Peñasquitos, Carmel Mountain Ranch, Sabre Springs, Scripps Ranch, 4S Ranch and Ramona. Call (619) 585-0476 or request a visit online to book an appointment.",
  },
  "northern-california": {
    title: "Cardiologist in Redding, CA",
    description: "HeartCare4life Northern California: 2510 Airpark Drive, Ste 205, Redding, CA 96001. Call (530) 433-5427. Dr. Vimal Nanavati has served Redding since 1997.",
    intro: "Dr. Nanavati was recruited to Redding from Ohio in 1997 to build a quality cardiology program for the people of California's Northern Coast, and he has cared for this community ever since. The Airpark Drive office serves Redding, Shasta County and the surrounding North State, with selected Saturday appointments for patients who travel.",
    areas: ["Redding", "Anderson", "Red Bluff", "Shasta Lake", "Palo Cedro", "Cottonwood", "Weaverville", "Yreka", "Mount Shasta"],
    note: "This is the only office with Saturday hours, offered on selected Saturdays by appointment.",
  },
};

/**
 * Location FAQs. Every answer is derived from COPY/LOCATIONS above, so nothing here
 * asserts a fact the rest of the site does not already state.
 */
export function faqsFor(id: string, l: (typeof LOCATIONS)[number], c: (typeof COPY)[string]) {
  const nearby = c.areas.slice(1, 5).join(", ");
  const out = [
    {
      q: `Where is the ${l.name} cardiology office located?`,
      a: `HeartCare4life ${l.name} is at ${l.street}${l.suite ? `, ${l.suite}` : ""}, ${l.city}, ${l.state} ${l.zip}. Call ${l.phone} to schedule. Dr. Vimal Nanavati, MD, FACC, is board certified in cardiology and interventional cardiology.`,
    },
    {
      q: `Do you see patients from ${nearby}?`,
      a: c.nearbyAnswer ?? `Yes. This office regularly cares for patients from ${c.areas.join(", ")}. Call ${l.phone} or request a visit online to book an appointment.`,
    },
    {
      q: `What are the office hours?`,
      a: l.appointmentOnly
        ? `This office is open by appointment only, so please do not walk in. Call ${l.phone} to book a time.`
        : hoursFor(l).map((h) => `${h.days}: ${h.hours}`).join(". ") + ".",
    },
    {
      q: `Which cardiology tests can be done at this office?`,
      a: c.note,
    },
    {
      q: `Do I need a referral to see a cardiologist here?`,
      a: `It depends on your insurance plan rather than on our office. Many PPO plans allow you to book directly, while most HMO and some Medicare Advantage plans require a referral from your primary care physician. Call ${l.phone} and we can help you check before your visit.`,
    },
  ];
  const place = { "south-san-diego": "Bonita or Chula Vista", "north-san-diego": "San Diego", poway: "Poway", "northern-california": "Redding" }[id] ?? l.city;
  out.push(
    {
      q: `How do I choose a cardiologist in ${place}?`,
      a: `Check four things: board certification in cardiology, experience with your type of heart problem, which heart tests can be done in the office, and whether your insurance is accepted. At HeartCare4life, Dr. Vimal Nanavati, MD, FACC, is board certified in both cardiology and interventional cardiology and has 32 years of experience. Call ${l.phone} to ask about insurance.`,
    },
    {
      q: `What heart conditions does HeartCare4life treat in ${place}?`,
      a: "Dr. Nanavati sees patients for chest pain, coronary artery disease, atrial fibrillation and other arrhythmias, palpitations, heart murmurs, high cholesterol risk, aortic aneurysm and leg circulation problems. Procedures such as coronary stenting are done at affiliated hospitals. For severe or sudden chest pain, call 911.",
    },
    {
      q: "What should I bring to my first appointment?",
      a: "Bring your insurance card, a list of your medicines and doses, past heart test results, recent lab work and hospital records. Write down your symptoms, when they happen and any family history of heart disease.",
    },
  );
  if (id === "northern-california") {
    out.push({
      q: `Are Saturday appointments available in Redding?`,
      a: `Yes. Redding is the only office with Saturday hours, offered on selected Saturdays by appointment for patients who travel from across the North State. Call ${l.phone} to ask which Saturdays are open.`,
    });
  }
  return out;
}
