import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(circle at 50% 0%, rgba(248, 113, 88, 0.22), #0f1117 65%)",
          backgroundColor: "#0f1117",
          borderRadius: 36,
        }}
      >
        <svg
          width="124"
          height="124"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6.5 9.5H20L6.5 22.5H20"
            stroke="#f8fafc"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="25" cy="22.5" r="2.5" fill="#f87158" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
