import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Vaidik Gandhi — Systems, Applied AI & Native Android Engineer";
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
          padding: "64px 72px",
          backgroundColor: "#07080C",
          backgroundImage:
            "radial-gradient(circle at 82% 20%, rgba(108, 124, 255, 0.24), transparent 52%), radial-gradient(circle at 18% 85%, rgba(56, 225, 255, 0.12), transparent 45%)",
          color: "#EDEEF2",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              backgroundColor: "#38E1FF",
            }}
          />
          <span
            style={{
              fontSize: 20,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#9AA0B4",
            }}
          >
            VAIDIK GANDHI · BHOPAL, INDIA
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.05, letterSpacing: "-0.03em" }}>
            Quietly focused.
          </div>
          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "#6C7CFF",
            }}
          >
            Restlessly curious.
          </div>
          <div style={{ fontSize: 28, color: "#9AA0B4", marginTop: 12 }}>
            I build native, offline-first Android apps that run businesses.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: 24,
            fontSize: 20,
            color: "#9AA0B4",
          }}
        >
          <span>Girvi (गिरवी) · JewelBill · AdvoKosh (एडवोकोश)</span>
          <span style={{ color: "#38E1FF" }}>vaidikgandhi.vercel.app</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
