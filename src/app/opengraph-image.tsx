import { ImageResponse } from "next/og";

import { OG_PALETTE } from "@/constants/og-palette";
import { SITE_CONFIG } from "@/constants/site";
import { getPortfolioProfile } from "@/features/portfolio/services/portfolio.service";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${SITE_CONFIG.name} — ${SITE_CONFIG.role}`;

export default async function Image() {
  const profile = await getPortfolioProfile();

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
          background: OG_PALETTE.paper,
          color: OG_PALETTE.ink,
          border: `2px solid ${OG_PALETTE.ink}`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 26,
          }}
        >
          <span>{`HC // ${SITE_CONFIG.location.locality.toUpperCase()}, ${SITE_CONFIG.location.countryCode}`}</span>
          <span
            style={{
              background: OG_PALETTE.sage,
              color: OG_PALETTE.ink,
              padding: "8px 24px",
              borderRadius: 999,
              border: `2px solid ${OG_PALETTE.ink}`,
            }}
          >
            200 OK · Available
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ fontSize: 96, fontWeight: 800, lineHeight: 1.02 }}>
            {SITE_CONFIG.name}
          </div>
          <div style={{ fontSize: 34, color: OG_PALETTE.muted, lineHeight: 1.32 }}>
            {profile.headline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 26,
            paddingTop: 24,
            borderTop: `2px solid ${OG_PALETTE.hairline}`,
          }}
        >
          <span>TypeScript · Next.js · Express · PostgreSQL · MongoDB</span>
          <span>hridoychowdhury.me</span>
        </div>
      </div>
    ),
    size,
  );
}
