import Link from "next/link";
import { nav, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-bone">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-3xl tracking-tight">{site.name}</p>
          <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.3em] text-bone/55">with {site.founder}</p>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-bone/70">{site.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-bone/45">Explore</p>
          <ul className="mt-5 space-y-2.5 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-blush">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="text-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-bone/45">Contact</p>
          <ul className="mt-5 space-y-2.5">
            <li>
              <a href={`mailto:${site.email}`} className="transition-colors hover:text-blush">
                {site.email}
              </a>
            </li>
            <li className="text-bone/60">
              {site.city}, the Netherlands
            </li>
            <li className="text-bone/60">KvK {site.kvk}</li>
            <li className="text-bone/60">VAT {site.vat}</li>
            <li>
              <Link href="/privacy" className="underline decoration-bone/30 underline-offset-4 hover:text-blush">
                Privacy
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-bone/10 px-5 py-6 text-center text-xs text-bone/45 sm:px-8">
        © {new Date().getFullYear()} {site.name}. Workshops and coaching for leaders and teams.
      </div>
    </footer>
  );
}
