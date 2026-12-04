import { ImageResponse } from "next/og";
import { branchName } from "@/lib/branch";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          backgroundColor: "#005675",
          color: "white",
          display: "flex",
          height: "100%",
          justifyContent: "center",
          padding: "72px",
          width: "100%",
        }}
      >
        <div
          style={{
            backgroundColor: "#ffffff",
            borderRadius: "36px",
            color: "#2c2c2c",
            display: "flex",
            flexDirection: "column",
            padding: "64px 72px",
            width: "100%",
          }}
        >
          <div style={{ color: "#006f94", fontSize: 28, fontWeight: 700 }}>
            {branchName}
          </div>
          <div style={{ fontFamily: "serif", fontSize: 72, marginTop: 32 }}>
            Sacrament Meeting Planner
          </div>
          <div style={{ color: "#53575b", fontSize: 30, marginTop: 24 }}>
            Plan, review, and print Sunday meeting programs.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
