/* eslint-disable @next/next/no-img-element -- ImageResponse (Satori) renders plain <img>, not next/image */
import { ImageResponse } from "next/og";
import { SITE, DOCTOR } from "@/lib/site";

export const runtime = "nodejs";

const CREAM = "#f4eee0";
const NAVY = "#152030";
const MUTED = "#5d6470";
const RED = "#b3262e";

/** Default social preview (1200×630) for the homepage and any page without its own card. */
export function GET(req: Request) {
  const asset = (p: string) => new URL(p, req.url).href;
  const headers = { "Cache-Control": "public, max-age=86400, s-maxage=31536000" };

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: CREAM, fontFamily: "sans-serif" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 0 60px 76px" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <img src={asset(SITE.logo)} width={84} height={80} alt="" />
            <div style={{ display: "flex", flexDirection: "column", marginLeft: 22 }}>
              <div style={{ fontSize: 44, letterSpacing: 6, textTransform: "uppercase", color: NAVY, fontWeight: 600 }}>{SITE.name}</div>
              <div style={{ fontSize: 20, letterSpacing: 5, textTransform: "uppercase", color: MUTED, marginTop: 4 }}>heartcare4life.com</div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            {/* EKG trace, matching the site's marquee separator */}
            <svg width="150" height="40" viewBox="0 0 56 20" fill="none" style={{ marginBottom: 18 }}>
              <path d="M0 12h16l3-4 3 4h3l3 6 4-17 4 14 3-3h17" stroke={RED} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div style={{ fontSize: 66, lineHeight: 1.05, color: NAVY }}>{DOCTOR.name}</div>
            <div style={{ fontSize: 28, color: NAVY, marginTop: 14 }}>MD, FACC</div>
            <div style={{ fontSize: 28, color: NAVY, marginTop: 4 }}>Board-certified interventional cardiologist</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ height: 3, width: 96, background: NAVY, marginBottom: 20 }} />
            <div style={{ fontSize: 26, color: MUTED }}>Bonita · San Diego · Poway · Redding, California</div>
          </div>
        </div>

        {/* Photo chosen by Dr. Nanavati for social previews; pre-cropped to this 470×630 panel (2x). */}
        <div style={{ width: 470, height: "100%", display: "flex", background: NAVY, overflow: "hidden", borderLeft: `6px solid ${NAVY}` }}>
          <img src={asset("/images/dr-vimal-nanavati-speaking-card.jpg")} width={470} height={630} alt="" />
        </div>
      </div>
    ),
    { width: 1200, height: 630, headers },
  );
}
