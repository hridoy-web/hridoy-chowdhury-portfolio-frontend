import { ImageResponse } from "next/og";

import { OG_PALETTE } from "@/constants/og-palette";
import { getAllProjectSlugs, getProjectBySlug } from "@/features/projects/services/projects.service";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Hridoy Chowdhury case study";

export async function generateStaticParams() {
  const slugs = await getAllProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  const title = project?.title ?? "Case Study";
  const index = project?.index ?? "00";
  const impact = project?.oneLineImpact ?? "";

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
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 28 }}>
          <span>{`${index} // WORK`}</span>
          <span
            style={{
              background: OG_PALETTE.sage,
              color: OG_PALETTE.ink,
              padding: "8px 24px",
              borderRadius: 999,
              border: `2px solid ${OG_PALETTE.ink}`,
            }}
          >
            Case Study
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 112, fontWeight: 800, lineHeight: 1.05 }}>{title}</div>
          <div style={{ fontSize: 34, color: OG_PALETTE.muted, lineHeight: 1.3 }}>{impact}</div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 30,
            paddingTop: 24,
            borderTop: `2px solid ${OG_PALETTE.hairline}`,
          }}
        >
          Hridoy Chowdhury · Full-Stack Engineer
        </div>
      </div>
    ),
    size,
  );
}
