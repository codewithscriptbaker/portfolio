import { ImageResponse } from "next/server";
import type { NextRequest } from "next/server";

export const config = { runtime: "edge" };

const BG = "#0e0d0c";
const TEXT = "#ede8e2";
const MUTED = "#a39c94";
const ACCENT = "#e2733f";

function clamp(value: string | null, max: number, fallback: string) {
  const v = (value ?? "").trim();
  if (!v) return fallback;
  return v.length > max ? `${v.slice(0, max - 1)}…` : v;
}

export default function handler(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const title = clamp(
    searchParams.get("title"),
    90,
    "AI apps and web apps, built for the real world",
  );
  const label = clamp(searchParams.get("label"), 40, "AI & web development");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: BG,
          color: TEXT,
          borderTop: `10px solid ${ACCENT}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 26,
              border: `4px solid ${ACCENT}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: ACCENT,
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            C
          </div>
          <div style={{ fontSize: 34, fontWeight: 600 }}>CleanCraft</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: 26,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: ACCENT,
            }}
          >
            {label}
          </div>
          <div
            style={{
              fontSize: title.length > 55 ? 60 : 72,
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: -1.5,
              maxWidth: 1000,
            }}
          >
            {title}
          </div>
        </div>

        <div style={{ fontSize: 26, color: MUTED }}>cleancraft.dev</div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: {
        "Cache-Control": "public, max-age=86400, s-maxage=604800, immutable",
      },
    },
  );
}
