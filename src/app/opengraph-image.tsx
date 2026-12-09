import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { profile } from "@/content/site";

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const photo = await readFile(path.join(process.cwd(), "public/profile.jpg"));
const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

// Matches the site's dark theme (see globals.css).
const colors = {
  bg: "#09090b",
  fg: "#f4f4f5",
  muted: "#a1a1aa",
  accent: "#2dd4bf",
  border: "#27272a",
};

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
          padding: 80,
          background: `radial-gradient(900px circle at 85% 0%, rgba(45, 212, 191, 0.16), transparent 70%), ${colors.bg}`,
          color: colors.fg,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs a plain img */}
        <img
          src={photoSrc}
          alt=""
          width={120}
          height={120}
          style={{
            borderRadius: 999,
            border: `2px solid ${colors.border}`,
            objectFit: "cover",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 96,
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 1,
            }}
          >
            {profile.name}
          </div>
          <div style={{ marginTop: 24, fontSize: 36, color: colors.muted }}>
            {`${profile.role} · ${profile.focus}`}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: 26,
            color: colors.muted,
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              background: colors.accent,
            }}
          />
          dilengovin.com
        </div>
      </div>
    ),
    size,
  );
}
