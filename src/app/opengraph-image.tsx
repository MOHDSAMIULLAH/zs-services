import { ImageResponse } from "next/og";
import { BRAND_MARK } from "@/lib/brand-mark";

export const alt = "MEP, infrastructure and painting execution across Delhi NCR and pan-India";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
        <svg width="112" height="112" viewBox={BRAND_MARK.viewBox}>
          <rect width="48" height="48" fill="#2fbf71" />
          <path
            d={BRAND_MARK.path}
            fill="none"
            stroke="#101c2c"
            strokeWidth={BRAND_MARK.strokeWidth}
            strokeMiterlimit={BRAND_MARK.miterLimit}
          />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 72, fontWeight: 700, lineHeight: 1.02 }}>
          <span>ENGINEERING EXCELLENCE.</span>
          <span>BUILT TO PERFORM.</span>
        </div>
        <div style={{ display: "flex", fontSize: 34, color: "#b9c4d2" }}>
          MEP, infrastructure and painting execution across Delhi NCR and pan-India
        </div>
      </div>
    ),
    size,
  );
}
