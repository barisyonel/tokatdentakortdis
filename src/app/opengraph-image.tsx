import { ImageResponse } from "next/og";

export const alt = "Dentakort, Tokat diş kliniği";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const heights = [250, 272, 288, 296, 288, 272, 250];

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#1d3a2c", color: "#f3f5ee" }}>
        <div style={{ display: "flex", flexDirection: "column", padding: "56px 64px 0" }}>
          <div style={{ display: "flex", fontSize: 64, letterSpacing: 14 }}>DENT<span style={{ color: "#d3ab6c" }}>AKORT</span></div>
          <div style={{ display: "flex", fontSize: 34, marginTop: 18 }}>Tokat diş kliniği, 0540 356 60 06</div>
        </div>
        <div style={{ display: "flex", height: 350, background: "#141d17", borderTop: "8px solid #c39a5b", padding: "0 10px", position: "relative" }}>
          {heights.map((h, i) => (
            <div key={i} style={{ width: 165, height: h, marginRight: 4, background: "linear-gradient(#cfd4c5, #ffffff 40%)", borderRadius: "0 0 60px 60px" }} />
          ))}
          {[1, 2, 4, 5, 6].map((i) => (
            <div key={i} style={{ position: "absolute", top: 0, left: 10 + i * 169 - 50, width: 96, height: 165, background: "#1d2a21", borderRadius: "0 0 16px 16px", borderBottom: "5px solid #c39a5b" }} />
          ))}
        </div>
      </div>
    ),
    size,
  );
}
