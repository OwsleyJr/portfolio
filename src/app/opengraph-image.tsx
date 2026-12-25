import { ImageResponse } from "next/og";

export const alt = "Brandon Cohen (z3hn.dev) — Software Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0f1117",
          backgroundImage:
            "radial-gradient(circle at 80% 10%, rgba(248, 113, 88, 0.22), transparent 55%), radial-gradient(circle at 18% 90%, rgba(248, 113, 88, 0.10), transparent 50%)",
          padding: "72px 80px",
          fontFamily: "ui-sans-serif, system-ui, -apple-system, sans-serif",
          color: "#f8fafc",
          border: "1px solid #1e293b",
        }}
      >
        {/* Top brand row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0px",
              padding: "10px 20px",
              borderRadius: "14px",
              backgroundColor: "#151821",
              border: "1px solid #262b3b",
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            <span style={{ color: "#f8fafc" }}>z3hn</span>
            <span style={{ color: "#f87158" }}>.dev</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "8px 18px",
              borderRadius: "9999px",
              border: "1px solid #334155",
              backgroundColor: "rgba(21, 24, 33, 0.9)",
              fontSize: 20,
              color: "#cbd5e1",
            }}
          >
            <span>Human</span>
            <span style={{ color: "#475569" }}>|</span>
            <span style={{ color: "#f87158" }}>Agent</span>
          </div>
        </div>

        {/* Center identity */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 78,
              fontWeight: 800,
              letterSpacing: "-0.035em",
              lineHeight: 1.05,
              color: "#ffffff",
            }}
          >
            Brandon Cohen
          </div>
          <div
            style={{
              fontSize: 34,
              fontWeight: 500,
              color: "#94a3b8",
              letterSpacing: "-0.01em",
            }}
          >
            Software Engineer · South Florida
          </div>
        </div>

        {/* Bottom stylized prompt pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            padding: "20px 26px",
            borderRadius: "18px",
            backgroundColor: "#151821",
            border: "1px solid #262b3b",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              fontSize: 24,
              color: "#94a3b8",
            }}
          >
            <div
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "9999px",
                backgroundColor: "#f87158",
              }}
            />
            <span>Ask about Strike, Overseerr, TypeScript projects…</span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "6px 14px",
              borderRadius: "8px",
              backgroundColor: "#0f1117",
              border: "1px solid #334155",
              fontSize: 18,
              color: "#cbd5e1",
            }}
          >
            /llms.txt
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
