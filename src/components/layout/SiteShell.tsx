import { env } from "@/lib/env";
import { SkipLink } from "./SkipLink";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { ScrollProgress } from "./ScrollProgress";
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
      <main id="main">{children}</main>
      <SiteFooter />
    </>
  );
}