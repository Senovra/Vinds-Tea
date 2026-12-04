import Link from "next/link";
import { mainNav, legalNav } from "@/content/navigation";
import { site } from "@/content/site";
import { Logo } from "@/components/ui/Logo";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";

const head = "mb-5 text-xs uppercase tracking-[0.35em] text-gold";
const link = "text-sm text-ivory/70 transition-colors hover:text-lime";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-night text-ivory">
      <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-leaf/20 blur-3xl" />
      <div className="hairline-gold" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 pb-14 pt-20 md:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
        <div>
          <Logo className="h-20 w-20 rounded-2xl" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory/70">{site.description}</p>
          <div className="mt-6 flex gap-3">
            {site.socials.map((s) => (
              <a
                key={s.name}
                href={s.href || "#"}
                target={s.href ? "_blank" : undefined}
                rel={s.href ? "noopener noreferrer" : undefined}
                aria-label={s.href ? s.name : `${s.name} (link coming soon)`}
                className="glass-card flex h-11 w-11 items-center justify-center rounded-full transition-all duration-300 hover:-translate-y-1 hover:bg-leaf/40"
              >
                <SocialIcon name={s.icon} />
              </a>
            ))}
          </div>
          <div className="mt-3">
            <PlaceholderTag label="Social links: client to supply" />
          </div>
        </div>

        <nav aria-label="Footer">
          <p className={head}>Navigate</p>
          <ul className="space-y-3">
            <li><Link href="/" className={link}>Home</Link></li>
            {mainNav.map((n) => (
              <li key={n.href}><Link href={n.href} className={link}>{n.label}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <p className={head}>Legal</p>
          <ul className="space-y-3">
            {legalNav.map((n) => (
              <li key={n.href}><Link href={n.href} className={link}>{n.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <p className={head}>Contact</p>
          <ul className="space-y-3 text-sm text-ivory/70">
            <li><a href={`mailto:${site.email}`} className={link}>{site.email}</a></li>
            <li>{site.phone}</li>
            <li className="leading-relaxed">{site.address}</li>
          </ul>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="pointer-events-none select-none bg-gradient-to-b from-ivory/25 to-transparent bg-clip-text text-center font-display text-[26vw] leading-[0.8] text-transparent"
      >
        vinds
      </p>

      <div className="relative border-t border-ivory/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-ivory/50 md:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>
            Designed and developed by{" "}
            <a
              href="https://www.senovra.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:text-lime"
            >
              Senovra
            </a>
          </p>
          <a href="#" className="text-ivory/70 hover:text-lime">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}