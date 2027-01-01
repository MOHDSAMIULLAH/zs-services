import { ImageResponse } from "next/og";
import { BRAND_MARK } from "@/lib/brand-mark";
import { SHARE_IMAGE_TEXT } from "@/lib/metadata";

export const alt = SHARE_IMAGE_TEXT;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const MARK_SCALE = 1.7;

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#101c2c",
          color: "#ffffff",
        }}
      >
        <svg width={BRAND_MARK.width * MARK_SCALE} height={BRAND_MARK.height * MARK_SCALE} viewBox={BRAND_MARK.viewBox}>
          <path d={BRAND_MARK.basePath} fill="#ffffff" />
          <path d={BRAND_MARK.accentPath} fill={BRAND_MARK.accentColor} />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 72, fontWeight: 700, lineHeight: 1.02 }}>
          <span>ENGINEERING EXCELLENCE.</span>
          <span>QUALITY EXECUTION.</span>
          <span>RELIABLE SOLUTIONS.</span>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#b9c4d2" }}>
          {SHARE_IMAGE_TEXT}
        </div>
      </div>
    ),
    size,
  );
}
