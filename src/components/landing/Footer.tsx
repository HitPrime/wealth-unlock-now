import { DISCLAIMER, NAV_LINKS } from "@/content/landing";
import cassiusLogo from "@/assets/CassiusLogo.webp";

export function Footer() {
  return (
    <footer className="border-t border-[color:var(--color-border)] bg-[oklch(0.08_0.04_300)] pt-12 pb-16">
      <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-3 gap-8">
        <div>
          <img src={cassiusLogo} alt="Cassius Cuvée" width={304} height={144} loading="lazy" className="h-8 w-auto" style={{ mixBlendMode: "lighten" }} />
          <p className="mt-4 text-sm text-[color:var(--color-muted-foreground)] max-w-xs">
            Mentorship and community for traders who want to build a real,
            durable skill.
          </p>
        </div>
        {/* py-2 makes each link an easy tap target on phones (at least 24px tall). */}
        <nav className="flex flex-wrap gap-x-6 gap-y-0 md:justify-center text-sm text-[color:var(--color-muted-foreground)]">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="inline-block py-2 hover:text-foreground transition"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="text-sm text-[color:var(--color-muted-foreground)] md:text-right">
          © {new Date().getFullYear()} Cassius Cuvée. All rights reserved.
          <div className="mt-2 flex flex-wrap gap-x-4 md:justify-end">
            <a href="/privacy" className="inline-block py-1.5 hover:text-foreground transition text-xs">Privacy Policy</a>
            <a href="/terms" className="inline-block py-1.5 hover:text-foreground transition text-xs">Terms and Conditions</a>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-6 mt-10 pt-6 border-t border-[color:var(--color-border)]">
        <p className="text-xs text-[color:var(--color-muted-foreground)] leading-relaxed">
          <strong className="text-foreground/80">Disclaimer.</strong> {DISCLAIMER}
        </p>
      </div>
    </footer>
  );
}