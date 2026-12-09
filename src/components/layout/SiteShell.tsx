import { env } from "@/lib/env";
import { SkipLink } from "./SkipLink";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { ScrollProgress } from "./ScrollProgress";
import { RouteGate } from "./RouteGate";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { BrandLoader } from "@/components/loader/BrandLoader";
import { MaintenanceScreen } from "@/components/maintenance/MaintenanceScreen";
import { MusicPlayer } from "./MusicPlayer";

export function SiteShell({ children }: { children: React.ReactNode }) {
  if (env.maintenance) return <MaintenanceScreen />;

  return (
    <>
      <BrandLoader />
      <ScrollProgress />
      <SkipLink />
      <SiteHeader />
      <div aria-hidden="true" className="grain pointer-events-none fixed inset-0 z-[80] opacity-[0.04]" />
      <main id="main">
        <RouteGate>{children}</RouteGate>
      </main>
      <SiteFooter />
            <ThemeSwitcher />
      <MusicPlayer />
      
      {env.showSamples && (
        <div className="label fixed bottom-3 left-3 z-[70] bg-white px-3 py-2 text-neutral-800 shadow-lg">
          Design preview · sample content
        </div>
      )}
    </>
  );
}