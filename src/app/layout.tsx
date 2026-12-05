import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/geist-mono";
import "./globals.css";
import { SiteShell } from "@/components/layout/SiteShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { env } from "@/lib/env";
import { site } from "@/content/site";
import { theme } from "@/content/theme";

export const metadata: Metadata = {
  metadataBase: new URL(env.siteUrl),
  title: { default: site.name, template: `%s | ${site.shortName}` },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.shortName,
    title: site.name,
    description: site.description,
    url: env.siteUrl,
    images: ["/placeholders/logo.jpg"],
  },
  robots:
    env.allowIndexing && !env.maintenance
      ? { index: true, follow: true }
      : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#469D32",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme={theme} suppressHydrationWarning>
      <head>
        {env.themeSwitcher && (
          <script
            dangerouslySetInnerHTML={{
              __html:
                "try{var t=localStorage.getItem('vinds-theme');if(t==='leaf'||t==='forest')document.documentElement.dataset.theme=t}catch(e){}",
            }}
          />
        )}
      </head>
      <body>
        <noscript>
          <style>{`.vinds-loader{display:none!important}`}</style>
        </noscript>
        <JsonLd data={organizationSchema()} />
        <JsonLd data={websiteSchema()} />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}