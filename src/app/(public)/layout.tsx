import { SiteFooter } from "@/components/layout/server/SiteFooter";
import { SiteHeader } from "@/components/layout/server/SiteHeader";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="min-w-0 flex-1">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
