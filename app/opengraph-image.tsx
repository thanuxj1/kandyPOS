import { ImageResponse } from "next/og"

export const alt = "KandyCoder: POS & ERP systems in Kandy, Sri Lanka"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpengraphImage() {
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
          background: "radial-gradient(circle at 50% 40%, #12301a 0%, #0a0a0a 60%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 150,
            fontWeight: 800,
            letterSpacing: -4,
            backgroundImage: "linear-gradient(90deg, #ffffff 0%, #ffffff 25%, #c9e6a6 55%, #7bc832 100%)",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          KANDYCODER
        </div>
        <div style={{ display: "flex", marginTop: 24, fontSize: 40, color: "#d4d4d8" }}>
          POS, ERP &amp; AI systems in Kandy, Sri Lanka
        </div>
      </div>
    ),
    size,
  )
}
