import Link from "next/link";
import { gym, navLinks } from "@/data/gym";
import { programs } from "@/data/content";
import SocialIcons from "@/components/ui/SocialIcons";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-iron">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <a href="#home" aria-label={`${gym.name} — back to home`} className="inline-flex min-h-11 flex-col justify-center leading-none">
            <span className="font-display text-3xl tracking-[0.14em] text-white">IRON <span className="text-accent-light">DISTRICT</span></span>
            <span className="mt-0.5 text-[10px] font-semibold tracking-[0.42em] text-muted uppercase">Fitness Club</span>
          </a>
          <p className="mt-4 text-sm leading-relaxed text-muted">Train with purpose. Structured programs, professional coaching and a floor that pushes you to show up.</p>
          <div className="mt-6"><SocialIcons label="IRON DISTRICT social links (demo)" /></div>
        </div>
        <nav aria-label="Footer">
          <h3 className="text-sm font-semibold tracking-wider text-white uppercase">Quick Links</h3>
          <ul className="mt-4 space-y-1">
            {navLinks.map((l) => (
              <li key={l.sectionId}><a href={l.href} className="inline-flex min-h-11 items-center text-sm text-muted transition-colors hover:text-accent-light">{l.label}</a></li>
            ))}
            <li><a href="#trial" className="inline-flex min-h-11 items-center text-sm font-semibold text-accent-light transition-colors hover:text-white">Free Trial</a></li>
          </ul>
        </nav>
        <div>
          <h3 className="text-sm font-semibold tracking-wider text-white uppercase">Programs</h3>
          <ul className="mt-4 space-y-1">
            {programs.map((p) => (
              <li key={p.id}><a href="#programs" className="inline-flex min-h-11 items-center text-sm text-muted transition-colors hover:text-accent-light">{p.title}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold tracking-wider text-white uppercase">Contact</h3>
          <ul className="mt-4 space-y-1 text-sm text-muted">
            <li className="flex min-h-11 items-center">{gym.address}</li>
            <li><a href={gym.phoneHref} className="inline-flex min-h-11 items-center transition-colors hover:text-accent-light">{gym.phone}</a></li>
            <li><a href={`mailto:${gym.email}`} className="inline-flex min-h-11 items-center break-all transition-colors hover:text-accent-light">{gym.email}</a></li>
            {gym.hours.map((h) => <li key={h.days} className="flex min-h-11 items-center">{h.days}: {h.time}</li>)}
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-2 px-5 py-5 text-xs text-muted sm:flex-row sm:px-8">
          <p>© {new Date().getFullYear()} {gym.name}. Demonstration website.</p>
          <p className="flex gap-2">
            <Link href="/privacy" className="inline-flex min-h-11 items-center px-2 transition-colors hover:text-accent-light">Privacy Policy</Link>
            <Link href="/terms" className="inline-flex min-h-11 items-center px-2 transition-colors hover:text-accent-light">Terms</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
