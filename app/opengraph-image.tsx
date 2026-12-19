import { ImageResponse } from "next/og";
import { readFileSync } from "fs";
import path from "path";
import { SITE } from "@/lib/site";

export const alt = `${SITE.name} — ${SITE.descriptor}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const logoBuffer = readFileSync(
    path.join(process.cwd(), "public", "images", "dhanial-logo-profile.jpg")
  );
  const logoBase64 = `data:image/jpeg;base64,${logoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0A2540",
          color: "#FFFFFF",
          padding: "48px",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 160,
            height: 160,
            borderRadius: "9999px",
            overflow: "hidden",
            border: "4px solid #FFFFFF",
            marginBottom: 28,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoBase64}
            width={160}
            height={160}
            style={{ objectFit: "cover" }}
            alt={SITE.name}
          />
        </div>
        <div
          style={{
            fontSize: 48,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            marginBottom: 10,
          }}
        >
          {SITE.name}
        </div>
        <div
          style={{
            fontSize: 24,
            color: "#18A0E0",
            marginBottom: 20,
          }}
        >
          {SITE.descriptor}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 20,
            color: "rgba(255,255,255,0.8)",
          }}
        >
          {`Sector J, DHA Phase 2, Islamabad · ${SITE.phoneDisplay}`}
        </div>
      </div>
    ),
    { ...size }
  );
}
