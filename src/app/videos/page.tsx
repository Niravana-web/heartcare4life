import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import VideoGrid from "@/components/VideoGrid";
import Cta from "@/components/Cta";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import videos from "../../../content/videos.json";

export const metadata = buildMetadata({ title: "Heart Health Videos by Dr. Vimal Nanavati", description: "Watch Dr. Vimal Nanavati's videos on sudden cardiac death, atrial fibrillation, coronary stents, heart attack symptoms, radial artery catheterization and the latest cardiology trials. Heart Matters channel.", route: "/videos" });

export default function Videos() {
  return (
    <>
      <PageHeader eyebrow="Media" title="Videos" lede={`Educational talks and interviews from Dr. Nanavati's YouTube channel, Heart Matters. ${videos.length} videos.`} crumbs={[{ name: "Home", route: "/" }, { name: "Media", route: "/media" }, { name: "Videos", route: "/videos" }]} />
      <div className="container-x py-14">
        <VideoGrid description={metadata.description as string} />
        <section className="mt-16 max-w-[75ch] border-t border-rule pt-10 leading-relaxed text-ink-muted" aria-labelledby="videos-about">
          <h2 id="videos-about" className="display mb-4 text-[1.75rem] text-navy">About Heart Matters</h2>
          <p>Heart Matters is Dr. Vimal Nanavati&apos;s YouTube channel. He records these talks to explain heart disease in plain language, the way he would in the exam room, and to share what new research means for patients.</p>
          <h3 className="mt-6 font-serif text-[1.3rem] text-navy">Topics covered</h3>
          <ul className="mt-3 list-disc pl-6">
            <li><strong className="text-ink">Heart attack warning signs.</strong> How symptoms can differ between men and women, and why heart disease is called a silent killer. See also <Link href="/conditions/chest-pain" className="link-u">chest pain</Link>.</li>
            <li><strong className="text-ink">Atrial fibrillation and stroke.</strong> What AFib is, how it causes stroke, and the options to lower that risk, including catheter ablation and <Link href="/services/left-atrial-appendage-closure" className="link-u">left atrial appendage closure</Link>.</li>
            <li><strong className="text-ink">Stents and catheterization.</strong> What to do after a <Link href="/services/coronary-stenting" className="link-u">coronary stent</Link>, and why the <Link href="/services/transradial-angiogram" className="link-u">radial artery</Link> in the wrist is often used for an angiogram.</li>
            <li><strong className="text-ink">Cardiology trials.</strong> Yearly reviews of the most important randomized trials, including structural heart disease and the 2025 guidance on valve replacement for aortic stenosis.</li>
            <li><strong className="text-ink">Everyday health.</strong> Sudden cardiac death, getting the most from a visit to your doctor, keeping fitness fun, and advice for students who plan to go to medical school.</li>
          </ul>
          <p className="mt-4">The videos are general education and do not replace a visit. If something in them applies to you, <Link href="/appointments/online" className="link-u">request an appointment</Link> to talk it through.</p>
        </section>
        <p className="mt-12 text-ink-muted">Subscribe on <a href={SITE.social.youtube} target="_blank" rel="noopener" className="link-u">YouTube — Dr. V. Nanavati (Heart Matters)</a>.</p>
      </div>
      <Cta />
    </>
  );
}
