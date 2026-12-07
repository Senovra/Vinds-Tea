import Link from "next/link";
import { mainNav, legalNav } from "@/content/navigation";
import { site } from "@/content/site";
import { contact } from "@/content/contact";
import { location, locationLabel } from "@/content/claims";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ContactIcon, type IconName } from "@/components/ui/ContactIcon";
import { Logo } from "@/components/ui/Logo";
import { Magnetic } from "@/components/ui/Magnetic";
import { Reveal } from "@/components/ui/Reveal";
import { RollText } from "@/components/ui/RollText";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { Spotlight } from "@/components/ui/Spotlight";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { BackToTop } from "./BackToTop";
import { CopyEmail } from "./CopyEmail";

const SENOVRA_LOGO =
  "https://res.cloudinary.com/css2xcvk/image/upload/f_auto,q_auto,h_96/v1792555517/Senovra_Official_Logo_Transparent_Background.png";

const head = "label mb-6 text-gold";
const row =
  "flex items-center gap-3 text-sm text-ivory/70 transition-all duration-300 group-hover/list:opacity-40 hover:translate-x-1 hover:text-ivory hover:opacity-100!";
const social =
  "flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 text-ivory/80 transition-colors duration-300";

export function SiteFooter() {
  const rows: { icon: IconName; label: string; text: string; href?: string }[] = [
    { icon: "pin", label: locationLabel, text: location.address, href: contact.mapLink },
    { icon: "mail", label: "Email", text: site.email, href: `mailto:${site.email}` },
    ...(site.phone
      ? [{ icon: "phone" as IconName, label: "Phone", text: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` }]
      : []),
    ...(site.hours ? [{ icon: "clock" as IconName, label: "Hours", text: site.hours }] : []),
  ];

  return (
    <Spotlight className="bg-footer text-ivory">
      <footer data-tone="dark">
        <div className="mx-auto max-w-[1600px] px-5 pt-20 md:px-10 md:pt-24">
          {/* Enquiry band: compact and calm */}
          <div className="grid items-end gap-10 border-b border-ivory/15 pb-14 md:grid-cols-12">
            <div className="md:col-span-7">
              <Reveal>
                <p className="label text-gold">Enquiries</p>
              </Reveal>
              <SplitHeading
                text="Wholesale & export *enquiries*"
                emClassName="font-serif italic text-lime"
                className="mt-5 font-display text-[clamp(1.9rem,3.6vw,3.5rem)] leading-[1] tracking-[-0.035em]"
              />
            </div>
            <Reveal delay={0.15} className="md:col-span-5 md:justify-self-end">
              <a href={`mailto:${site.email}`} className="group block font-display text-xl tracking-[-0.01em] md:text-2xl">
                <RollText text={site.email} />
              </a>
              <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-4">
                <CopyEmail email={site.email} />
                <ArrowLink href="/contact">Contact form</ArrowLink>
              </div>
            </Reveal>
          </div>

          <div className="grid gap-14 py-14 md:grid-cols-[1.1fr_0.8fr_0.8fr_1.6fr]">
            <div className="max-w-xs">
              <Logo className="h-20 w-20" />
              <p className="mt-6 text-sm leading-relaxed text-ivory/70">{site.description}</p>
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

            <div>
              <p className={head}>Contact</p>
              <ul className="space-y-5">
                {rows.map((r) => {
                  const inner = (
                    <>
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ivory/25 text-ivory/80 transition-colors duration-300 group-hover/c:border-lime group-hover/c:bg-lime group-hover/c:text-ink">
                        <ContactIcon name={r.icon} />
                      </span>
                      <span>
                        <span className="label block text-ivory/50">{r.label}</span>
                        <span className="mt-1 block text-sm leading-relaxed text-ivory/85">{r.text}</span>
                      </span>
                    </>
                  );
                  return (
                    <li key={r.label}>
                      {r.href ? (
                        <a
                          href={r.href}
                          target={r.href.startsWith("http") ? "_blank" : undefined}
                          rel={r.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="group/c flex items-start gap-4"
                        >
                          {inner}
                        </a>
                      ) : (
                        <div className="flex items-start gap-4">{inner}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-6 border-t border-ivory/15 py-8 text-xs text-ivory/50 md:flex-row md:items-center">
            <p>
              © {new Date().getFullYear()} {site.name}. All rights reserved.
            </p>
            <a
              href="https://www.senovra.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Designed and developed by Senovra"
              className="group inline-flex items-center gap-3 text-ivory/60 transition-colors hover:text-ivory"
            >
              <span>Designed and developed by</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={SENOVRA_LOGO}
                alt="Senovra"
                className="h-12 w-auto opacity-80 transition-opacity group-hover:opacity-100"
              />
            </a>
            <BackToTop />
          </div>
        </div>
      </footer>
    </Spotlight>
  );
}