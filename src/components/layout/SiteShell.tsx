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
      
    </>
  );
}