"use client";
// Page body as a client component: its markup is rendered into the HTML once
// instead of also being serialized into the RSC payload (text-to-HTML ratio).
import PageHeader from "@/components/PageHeader";
import Form from "@/components/Form";
import FormNotes from "@/components/FormNotes";


export default function FeedbackView() {
  return (
    <>
      <PageHeader title="Feedback" lede="As we constantly endeavor to improve your experience with us, we welcome any comments or suggestions about our website. Your suggestions will be sent to the webmaster for appropriate action." crumbs={[{ name: "Home", route: "/" }, { name: "Feedback", route: "/feedback" }]} />
      <div className="container-x max-w-[880px] py-14">
        <Form kind="feedback" submitLabel="Send feedback" fields={[{ name: "name", label: "Name", required: true }, { name: "email", label: "Email", type: "email", required: true }, { name: "comments", label: "Comments", type: "textarea", required: true }]} />
        <FormNotes />
      </div>
    </>
  );
}
