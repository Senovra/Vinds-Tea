import Link from "next/link";
import { mainNav } from "@/content/navigation";

export function MobileMenu({ onNavigate }: { onNavigate: () => void }) {
  return (
    <nav
      id="mobile-menu"
      aria-label="Mobile"
      className="fixed inset-0 z-40 flex flex-col justify-center gap-5 bg-[radial-gradient(circle_at_80%_20%,#1f4a2a,#08140c_65%)] px-8 text-ivory md:hidden"
    >
      {mainNav.map((item, i) => (
        <Link
          key={item.href}
          href={item.href}
          onClick={onNavigate}
          className="flex items-baseline gap-4 font-display text-6xl italic"
        >
          <span className="font-sans text-xs not-italic text-gold">0{i + 1}</span>
          {item.label}
        </Link>
      ))}
    </nav>
  );
}