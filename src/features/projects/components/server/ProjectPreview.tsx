import { BrowserFrame } from "@/features/projects/components/server/BrowserFrame";
import { KineFelenPreview } from "@/features/projects/components/server/KineFelenPreview";
import { FlexuraPreview } from "@/features/projects/components/client/FlexuraPreview";
import { PrepareJobPreview } from "@/features/projects/components/client/PrepareJobPreview";

const FRAMES = {
  kinefelen: { address: "kinefelen.com/checkout", label: "KineFelen order pipeline preview" },
  preparejob: { address: "preparejob.vercel.app/questions", label: "PrepareJob answer preview" },
  flexura: { address: "flexura.app/dashboard", label: "Flexura role-based dashboard preview" },
} as const;

type PreviewSlug = keyof typeof FRAMES;

function isPreviewSlug(slug: string): slug is PreviewSlug {
  return slug in FRAMES;
}

export function ProjectPreview({ slug }: { slug: string }) {
  if (!isPreviewSlug(slug)) return null;

  return (
    <BrowserFrame {...FRAMES[slug]}>
      {slug === "kinefelen" ? <KineFelenPreview /> : null}
      {slug === "preparejob" ? <PrepareJobPreview /> : null}
      {slug === "flexura" ? <FlexuraPreview /> : null}
    </BrowserFrame>
  );
}
