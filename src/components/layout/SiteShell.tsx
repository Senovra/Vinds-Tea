import { env } from "@/lib/env";
import { SkipLink } from "./SkipLink";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { ScrollProgress } from "./ScrollProgress";
import { RouteGate } from "./RouteGate";
import { BrandLoader } from "@/components/loader/BrandLoader";
import { MaintenanceScreen } from "@/components/maintenance/MaintenanceScreen";

export function SiteShell({ children }: { children: React.ReactNode }) {
  if (env.maintenance) return <MaintenanceScreen />;

  return (
    <>
      <BrandLoader />
      <ScrollProgress />
      <SkipLink />
      <SiteHeader />
      <div
        aria-hidden="true"
        className="grain pointer-events-none fixed inset-0 z-[80] opacity-[0.04]"
      />
      <main id="main">
        <RouteGate>{children}</RouteGate>
      </main>
      <SiteFooter />
      {env.reviewMode && (
        <div className="label fixed bottom-3 left-3 z-[70] bg-gold px-2 py-1.5 text-ink">
          Review mode
        </div>
      )}
    </>
  );
}