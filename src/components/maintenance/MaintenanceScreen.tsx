import { maintenance } from "@/content/maintenance";
import { site } from "@/content/site";
import { Logo } from "@/components/ui/Logo";

export function MaintenanceScreen() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-forest px-6 text-center text-ivory">
            <Logo className="h-28 w-28" />
      <div className="hairline-gold my-10 w-40" />
      <h1 className="font-display text-3xl md:text-5xl">{maintenance.title}</h1>
      <p className="mt-4 max-w-md text-ivory/80">{maintenance.message}</p>
      {maintenance.expectedBack && (
        <p className="mt-3 text-sm text-gold">{maintenance.expectedBack}</p>
      )}
      <a
        href={`mailto:${site.email}`}
        className="mt-8 rounded-full border border-ivory/60 px-6 py-3 text-sm tracking-wide transition-colors hover:bg-ivory hover:text-forest"
      >
        {site.email}
      </a>
    </main>
  );
}