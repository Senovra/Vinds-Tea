import Link from "next/link";
import { mainNav, legalNav } from "@/content/navigation";
import { site } from "@/content/site";
import { location, locationLabel } from "@/content/claims";
import { Logo } from "@/components/ui/Logo";
import { Magnetic } from "@/components/ui/Magnetic";
import { Reveal } from "@/components/ui/Reveal";
import { RollText } from "@/components/ui/RollText";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { Spotlight } from "@/components/ui/Spotlight";
import { BackToTop } from "./BackToTop";
import { CopyEmail } from "./CopyEmail";
import { LiveClock } from "./LiveClock";

const head = "label mb-6 text-gold";
const row =
  "flex items-center gap-3 text-sm text-ivory/70 transition-all duration-300 group-hover/list:opacity-40 hover:translate-x-1 hover:text-ivory hover:opacity-100!";
const social =
  "flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 text-ivory/80 transition-colors duration-300";

export function SiteFooter() {
  return (
    <Spotlight className="bg-ink text-ivory">
      <footer data-tone="dark">
        <div className="mx-auto max-w-[1600px] px-5 pt-24 md:px-10 md:pt-36">
          <Reveal>
            <p className="label text-gold">Wholesale &amp; export enquiries</p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-6">
            <a
              href={`mailto:${site.email}`}
              className="group font-display text-[clamp(2.25rem,8vw,8rem)] leading-none tracking-[-0.04em]"
            >
              <RollText text={site.email} />
            </a>
            <CopyEmail email={site.email} />
          </Reveal>

          <div className="mt-24 grid gap-14 border-t border-ivory/15 py-14 md:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
            <div className="max-w-xs">
              <Logo className="h-20 w-20" />
              <p className="mt-6 text-sm leading-relaxed text-ivory/70">{site.description}</p>
            </div>

            <nav aria-label="Footer">
              <p className={head}>Navigate</p>
              <ul className="group/list space-y-3">
                <li>
                  <Link href="/" className={row}>
                    <span className="label text-gold">00</span>Home
                  </Link>
                </li>
                {mainNav.map((n, i) => (
                  <li key={n.href}>
                    <Link href={n.href} className={row}>
                      <span className="label text-gold">{String(i + 1).padStart(2, "0")}</span>
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              {legalNav.length > 0 && (
                <>
                  <p className={head}>Legal</p>
                  <ul className="group/list space-y-3">
                    {legalNav.map((n) => (
                      <li key={n.href}>
                        <Link href={n.href} className={row}>
                          {n.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            <div className="max-w-xs">
              <p className={head}>{locationLabel}</p>
              <p className="text-sm leading-relaxed text-ivory/70">{location.address}</p>
              {/* Paste a real URL into site.ts to activate each icon. */}
              <ul className="mt-8 flex gap-3">
                {site.socials.map((s) => (
                  <li key={s.name}>
                    <Magnetic strength={0.35}>
                      {s.href ? (
                        <a
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={s.name}
                          className={`${social} hover:border-lime hover:bg-lime hover:text-ink`}
                        >
                          <SocialIcon name={s.icon} />
                        </a>
                      ) : (
                        <span role="img" aria-label={`${s.name} (coming soon)`} className={social}>
                          <SocialIcon name={s.icon} />
                        </span>
                      )}
                    </Magnetic>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-6 border-t border-ivory/15 py-8 text-xs text-ivory/50 md:flex-row md:items-center">
            <div className="flex flex-col gap-3">
              <LiveClock />
              <p>
                © {new Date().getFullYear()} {site.name}. All rights reserved.
              </p>
            </div>
            <p>
              Designed and developed by{" "}
              <a
                href="https://www.senovra.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ivory/80 hover:text-ivory"
              >
                Senovra
              </a>
            </p>
            <BackToTop />
          </div>
        </div>
      </footer>
    </Spotlight>
  );
}