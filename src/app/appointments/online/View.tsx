"use client";
// Page body as a client component: its markup is rendered into the HTML once
// instead of also being serialized into the RSC payload (text-to-HTML ratio).
import PageHeader from "@/components/PageHeader";
import Form from "@/components/Form";
import FormNotes from "@/components/FormNotes";
import LocationsBlock from "@/components/LocationsBlock";
import JsonLd from "@/components/JsonLd";
import { graph, webPageLd } from "@/lib/seo";

const LOCS = ["South San Diego (Bonita)", "North San Diego", "Poway", "Northern California (Redding)", "Telehealth / virtual"];

export default function OnlineAppointmentView({ description }: { description: string }) {
  return (
    <>
      <JsonLd data={graph(webPageLd({ route: "/appointments/online", title: "Online Appointment", description: description, type: "ContactPage" }))} />
      <PageHeader eyebrow="Appointments" title="Online Appointment" lede="To request an appointment, please enter your information and press Submit. Your name and phone number or email are required so that we can contact you to confirm your appointment." crumbs={[{ name: "Home", route: "/" }, { name: "Appointments", route: "/appointments" }, { name: "Online Appointment", route: "/appointments/online" }]} />
      <div className="container-x max-w-[880px] py-14" id="Online-Appointment">
        <Form kind="appointment" submitLabel="Request appointment" fields={[
          { name: "name", label: "Full name", required: true },
          { name: "phone", label: "Phone", type: "tel", required: true },
          { name: "email", label: "Email", type: "email" },
          { name: "dob", label: "Date of birth", type: "date" },
          { name: "location", label: "Preferred office", type: "select", options: LOCS },
          { name: "date", label: "Preferred date", type: "date" },
          { name: "reason", label: "Reason for visit / questions", type: "textarea", placeholder: "Symptoms, referring physician, insurance, or anything we should know." },
        ]} />
        <FormNotes />
      </div>
      <LocationsBlock compact />
    </>
  );
}
