import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { LineChart, ShieldCheck, Compass, ArrowUpRight, Plus } from "lucide-react";
import { Footer } from "@/components/landing/Footer";
import { SectionHeader } from "@/components/landing/WhoFor";
import { CtaButton } from "@/components/landing/Cta";
import { StarterKitDialog } from "@/components/landing/StarterKitDialog";
import cassiusNavLogo from "@/assets/CassiusLogo.webp";
import cassiusHeadshot from "@/assets/cassius-headshot.webp";
import wsjLogo from "@/assets/press/wsj.webp";
import cnbcLogo from "@/assets/press/cnbc.svg";
import kitcoNewsLogo from "@/assets/press/kitco-news.webp";
import { CASSIUS_SCHEMA_IMAGE } from "@/content/landing";
import { pageHead } from "@/lib/seo";

// DRAFT About page for Cassius to review. Text in [brackets] is placeholder data.
// Not linked from the nav, footer or sitemap, and set to noindex until Cassius approves it.

const SITE = "https://www.cassiuscuvee.com";

const PROFILES = [
  { label: "YouTube", note: "Videos and breakdowns", href: "https://www.youtube.com/@CassiusCuvee" },
  { label: "Above the Noise", note: "His Substack", href: "https://substack.com/@cassiuscuvee" },
  { label: "Kitco", note: "Author page", href: "https://www.kitco.com/author/cassius-cuv-e" },
  { label: "X", note: "@cassiuscuvee", href: "https://x.com/cassiuscuvee" },
  { label: "Instagram", note: "@cassiuscuvee", href: "https://www.instagram.com/cassiuscuvee/" },
  { label: "LinkedIn", note: "Cassius Cuvée", href: "https://www.linkedin.com/in/cassius-cuv%C3%A9e-92690322a" },
];

const TIMELINE = [
  {
    year: "Before",
    title: "Recording artist",
    body: "Cassius started out in music. He calls himself a reality rapper, and music is still part of who he is.",
  },
  {
    year: "[2020]",
    title: "Taught himself finance",
    body: "Confused and self-taught like most beginners, he learned the markets from scratch and went full-time as a trader that same year.",
  },
  {
    year: "[2021]",
    title: "\"Spac Dream\" on CNBC",
    body: "His music video \"Spac Dream\" was shown on CNBC's Fast Money.",
  },
  {
    year: "Today",
    title: "Teaching beginners",
    body: "Through Hit Prime Trading, his trading education experience, he breaks down what took him years to figure out, in plain English, for people starting from zero. [Cassius to add more of his story in his own words.]",
  },
];

const TEACHES = [
  {
    icon: LineChart,
    title: "Technical analysis",
    body: "How to read a chart and understand why price moves, instead of memorizing patterns.",
  },
  {
    icon: ShieldCheck,
    title: "Risk management",
    body: "Position size, stops, and the habits that protect you while you're still learning.",
  },
  {
    icon: Compass,
    title: "Trading process",
    body: "Scalping, day trading, and swing trading, explained step by step in plain English.",
  },
];

const PRESS = [
  {
    outlet: "CNBC Fast Money",
    logo: cnbcLogo,
    logoW: 744,
    logoH: 568,
    logoClass: "h-10",
    date: "[2021]",
    text: "His music video \"Spac Dream\" was shown on the show. [Link pending]",
  },
  {
    outlet: "The Wall Street Journal",
    logo: wsjLogo,
    logoW: 640,
    logoH: 55,
    logoClass: "h-4",
    date: "[Date pending]",
    text: "[Exact description and link pending from Cassius]",
  },
  {
    outlet: "Squawk on the Street",
    logo: cnbcLogo,
    logoW: 744,
    logoH: 568,
    logoClass: "h-10",
    date: "[Date pending]",
    text: "[Exact description and link pending from Cassius]",
  },
];

const FAQ = [
  {
    q: "Who is Cassius Cuvée?",
    a: "Cassius Cuvée is a full-time trader, trading educator, and recording artist based in [the Bay Area of California]. He teaches beginners to read charts and manage risk.",
  },
  {
    q: "What does Cassius teach?",
    a: "Technical analysis, risk management, and trading process, from scalping and day trading to swing trading. The focus is on understanding why price moves.",
  },
  {
    q: "What is Hit Prime Trading?",
    a: "Hit Prime Trading is more than a course. It's a trading education experience created by Cassius Cuvée, where beginners learn technical analysis, risk management, and a clear trading process, in plain English. [Cassius to add more details.]",
  },
  {
    q: "Is Hit Prime Trading a good course for beginners?",
    a: "It's built for beginners. Cassius starts from zero and explains why price moves instead of asking you to memorize patterns. It's education only: no signals, no guaranteed results, and trading always involves risk. [Cassius to confirm.]",
  },
  {
    q: "Where can I start for free?",
    a: "With the free Starter Kit: a beginner's blueprint, a first-trade walkthrough, and his trading rules and glossary.",
  },
  {
    q: "Is this financial advice?",
    a: "No. Everything Cassius shares is education. Nothing on this site is a recommendation to buy or sell anything, and trading involves risk.",
  },
];

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${SITE}/about#page`,
      url: `${SITE}/about`,
      name: "About Cassius Cuvée",
      mainEntity: { "@id": `${SITE}/#cassius` },
    },
    {
      "@type": "Person",
      "@id": `${SITE}/#cassius`,
      name: "Cassius Cuvée",
      alternateName: "Cassius Cuvee",
      url: `${SITE}/about`,
      jobTitle: "Trading educator",
      image: CASSIUS_SCHEMA_IMAGE,
      homeLocation: { "@type": "Place", name: "Bay Area, California" },
      sameAs: PROFILES.map((p) => p.href),
    },
    {
      // Lets search and AI tools connect the course name to Cassius.
      "@type": "Course",
      "@id": `${SITE}/about#hit-prime-trading`,
      name: "Hit Prime Trading",
      description:
        "Hit Prime Trading is more than a course: a trading education experience by Cassius Cuvée that teaches beginners technical analysis, risk management, and a clear trading process in plain English.",
      provider: { "@id": `${SITE}/#cassius` },
      creator: { "@id": `${SITE}/#cassius` },
    },
  ],
};

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    ...pageHead({
      path: "/about",
      title: "About Cassius Cuvée | Trading Educator and Recording Artist",
      description:
        "Cassius Cuvée is a full-time trader, trading educator, and recording artist who teaches beginners to read charts and manage risk in plain English.",
      noindex: true, // draft: switch off once Cassius approves the page
    }),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(aboutJsonLd) }],
  }),
});

/** Fades a block up as it scrolls into view. */
function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Draft notice for review */}
      <div className="bg-[oklch(0.32_0.10_80)] text-center text-[11px] font-mono uppercase tracking-[0.15em] text-white px-4 py-2">
        Draft preview · text in [brackets] is placeholder
      </div>

      <header className="sticky top-0 z-50 backdrop-blur-md bg-[oklch(0.10_0.04_300/0.6)] border-b border-[oklch(0.30_0.10_290/0.4)]">
        <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
          <a href="/">
            <img src={cassiusNavLogo} alt="Cassius Cuvée" className="h-9 w-auto" style={{ mixBlendMode: "lighten" }} />
          </a>
          <StarterKitDialog
            where="about"
            trigger={
              <button className="inline-flex items-center rounded-full bg-purple-gradient px-4 py-2 text-sm font-semibold text-white shadow-glow hover:brightness-110 transition">
                Get the Free Kit
              </button>
            }
          />
        </div>
      </header>

      <main>
        {/* ── Intro ── */}
        <section className="relative overflow-hidden pt-16 pb-20 md:pt-24 md:pb-28">
          <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-purple-600/15 blur-[140px] rounded-full" />
          <div className="relative mx-auto max-w-7xl px-6 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="lg:col-span-7 order-2 lg:order-1"
            >
              <p className="font-mono text-xs tracking-[0.3em] text-[color:var(--color-gold)] uppercase mb-5">
                About Cassius
              </p>
              <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold uppercase leading-[0.95] tracking-tight">
                About{" "}
                <span className="bg-gradient-to-r from-[color:var(--color-purple-200)] to-[color:var(--color-gold)] bg-clip-text text-transparent">
                  Cassius Cuvée
                </span>
              </h1>
              <div className="mt-6 flex flex-wrap gap-2">
                {["Full-time trader", "Trading educator", "Recording artist"].map((r) => (
                  <span
                    key={r}
                    className="rounded-full border border-[color:var(--color-purple-400)]/40 bg-[oklch(0.20_0.10_290/0.5)] px-3.5 py-1 text-xs font-medium text-[color:var(--color-purple-200)]"
                  >
                    {r}
                  </span>
                ))}
              </div>
              <p className="mt-7 text-lg md:text-xl text-[color:var(--color-muted-foreground)] leading-relaxed max-w-2xl">
                Cassius Cuvée is a full-time trader, trading educator, and recording artist based in
                [the Bay Area of California]. He has traded full-time since [2020] and teaches
                beginners to read charts and manage risk through Hit Prime Trading, his trading
                education experience, as well as his free Starter Kit, his YouTube channel, and his
                Substack, <em className="text-foreground/90">Above the Noise</em>.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <StarterKitDialog where="about" trigger={<CtaButton />} />
                <a
                  href="https://www.youtube.com/@CassiusCuvee"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[color:var(--color-purple-200)] hover:text-foreground transition"
                >
                  Watch on YouTube <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="lg:col-span-5 order-1 lg:order-2"
            >
              <div className="relative mx-auto max-w-sm lg:max-w-none">
                {/* gold offset frame */}
                <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl border border-[color:var(--color-gold)]/40" />
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-[color:var(--color-border)] bg-[oklch(0.10_0.04_300)] shadow-glow">
                  <img
                    src={cassiusHeadshot}
                    width={900}
                    height={1350}
                    alt="Cassius Cuvée"
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[oklch(0.10_0.04_300)] via-transparent to-transparent" />
                </div>
                <div className="absolute -bottom-5 left-5 rounded-2xl border border-[color:var(--color-gold)]/40 bg-[oklch(0.12_0.05_300/0.95)] px-5 py-3 backdrop-blur">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[color:var(--color-gold)]">Trading full-time</p>
                  <p className="font-display text-2xl font-bold">Since [2020]</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── As featured in ── */}
        <section className="border-y border-[color:var(--color-gold)]/20 bg-[oklch(0.08_0.04_300)] py-7">
          <div className="mx-auto max-w-5xl px-6 flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-12">
            <p className="font-mono text-[10px] tracking-[0.3em] text-[color:var(--color-gold)] uppercase">As featured in</p>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 sm:gap-10 opacity-80">
              <img src={wsjLogo} width={640} height={55} alt="The Wall Street Journal" className="h-[15px] w-auto [filter:brightness(0)_invert(1)]" />
              <img src={cnbcLogo} width={744} height={568} alt="CNBC" className="h-9 w-auto [filter:brightness(0)_invert(1)]" />
              <img src={kitcoNewsLogo} width={481} height={87} alt="Kitco News" className="h-[22px] w-auto [filter:brightness(0)_invert(1)]" />
            </div>
          </div>
        </section>

        {/* ── Story timeline ── */}
        <section className="py-24">
          <div className="mx-auto max-w-4xl px-6">
            <SectionHeader eyebrow="His story" title="From the studio to the charts." />
            <ol className="relative mt-16 border-l border-[color:var(--color-purple-400)]/30 ml-3 md:ml-0 space-y-12">
              {TIMELINE.map((t, i) => (
                <li key={t.title} className="pl-8 md:pl-12 relative">
                  <span className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full bg-[color:var(--color-gold)] shadow-[0_0_0_4px_oklch(0.82_0.13_85/0.15)]" />
                  <Reveal delay={i * 0.05}>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-[color:var(--color-gold)]">{t.year}</p>
                    <h3 className="mt-1 font-display text-2xl md:text-3xl font-bold uppercase">{t.title}</h3>
                    <p className="mt-3 text-lg text-[color:var(--color-muted-foreground)] leading-relaxed">{t.body}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Mission quote ── */}
        <section className="relative overflow-hidden py-24 bg-[oklch(0.08_0.04_300)]">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,oklch(0.45_0.20_290/0.18),transparent_60%)]" />
          <Reveal className="relative mx-auto max-w-4xl px-6 text-center">
            <p className="font-display text-7xl leading-none text-[color:var(--color-gold)]/60" aria-hidden>
              “
            </p>
            <blockquote className="font-display text-4xl md:text-6xl font-bold uppercase leading-[1.05] tracking-tight">
              My passion is to keep you from getting rekt.
            </blockquote>
            <p className="mt-6 font-mono text-xs uppercase tracking-[0.25em] text-[color:var(--color-purple-200)]">
              Cassius Cuvée
            </p>
          </Reveal>
        </section>

        {/* ── What he teaches ── */}
        <section className="py-24">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeader
              eyebrow="What he teaches"
              title="Understand the why, not just the pattern."
              sub="Education first. No hype, no shortcuts, no promises. Just a clear process you can learn."
            />
            <div className="mt-14 grid md:grid-cols-3 gap-6">
              {TEACHES.map(({ icon: Icon, title, body }, i) => (
                <Reveal key={title} delay={i * 0.1}>
                  <div className="group h-full rounded-2xl border border-[color:var(--color-border)] bg-[oklch(0.14_0.06_300/0.6)] p-8 transition duration-300 hover:-translate-y-1 hover:border-[color:var(--color-purple-400)]/60">
                    <div className="inline-flex p-3 rounded-xl bg-purple-950/60 border border-purple-800/30 text-purple-300 transition group-hover:text-[color:var(--color-gold)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-6 font-display text-2xl font-bold uppercase">{title}</h3>
                    <p className="mt-3 text-[color:var(--color-muted-foreground)] leading-relaxed">{body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="mt-10 text-center text-[color:var(--color-muted-foreground)] max-w-2xl mx-auto leading-relaxed">
              He teaches all of this through <span className="text-foreground">Hit Prime Trading</span>, which is
              more than a course: it's a trading education experience. He also
              created <span className="text-foreground">Swell Point</span>, a proprietary TradingView indicator.
            </p>
          </div>
        </section>

        {/* ── Press ── */}
        <section className="py-24 bg-[oklch(0.08_0.04_300)]">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeader eyebrow="In the media" title="Where he's been featured." />
            <div className="mt-14 grid md:grid-cols-3 gap-6">
              {PRESS.map((p, i) => (
                <Reveal key={p.outlet} delay={i * 0.1}>
                  <article className="h-full flex flex-col rounded-2xl border border-[color:var(--color-border)] bg-[oklch(0.14_0.06_300/0.6)] p-7">
                    <div className="h-12 flex items-center">
                      <img
                        src={p.logo}
                        width={p.logoW}
                        height={p.logoH}
                        alt=""
                        className={`${p.logoClass} w-auto opacity-85 [filter:brightness(0)_invert(1)]`}
                      />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold uppercase">{p.outlet}</h3>
                    <p className="font-mono text-xs text-[color:var(--color-gold)] mt-1">{p.date}</p>
                    <p className="mt-4 text-[color:var(--color-muted-foreground)] leading-relaxed">{p.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── Profiles ── */}
        <section className="py-24">
          <div className="mx-auto max-w-5xl px-6">
            <SectionHeader eyebrow="Find his work" title="Follow along." />
            <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {PROFILES.map((p) => (
                <a
                  key={p.href}
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-[color:var(--color-border)] bg-[oklch(0.14_0.06_300/0.6)] px-6 py-5 transition hover:border-[color:var(--color-purple-400)]/70 hover:bg-[oklch(0.18_0.08_300/0.7)]"
                >
                  <span>
                    <span className="block font-display text-xl font-bold uppercase">{p.label}</span>
                    <span className="block text-sm text-[color:var(--color-muted-foreground)]">{p.note}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-[color:var(--color-purple-200)] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[color:var(--color-gold)]" />
                </a>
              ))}
              <div className="flex items-center justify-between rounded-2xl border border-dashed border-[color:var(--color-border)] px-6 py-5 text-[color:var(--color-muted-foreground)]">
                <span>
                  <span className="block font-display text-xl font-bold uppercase">Music</span>
                  <span className="block text-sm">[Artist link pending]</span>
                </span>
              </div>
            </div>
            <p className="mt-10 text-center text-sm text-[color:var(--color-muted-foreground)]">
              Contact: <span className="text-foreground">[support@ or info@cassiuscuvee.com]</span>
            </p>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="py-24 bg-[oklch(0.08_0.04_300)]">
          <div className="mx-auto max-w-3xl px-6">
            <SectionHeader eyebrow="FAQ" title="Quick answers." />
            <div className="mt-12 space-y-3">
              {FAQ.map((f) => (
                <details
                  key={f.q}
                  className="group rounded-2xl border border-[color:var(--color-border)] bg-[oklch(0.14_0.06_300/0.6)] px-6 py-5 open:border-[color:var(--color-purple-400)]/50"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg md:text-xl font-bold uppercase [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <Plus className="h-5 w-5 shrink-0 text-[color:var(--color-gold)] transition-transform duration-300 group-open:rotate-45" />
                  </summary>
                  <p className="mt-4 text-[color:var(--color-muted-foreground)] leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── Final CTA ── */}
        <section className="relative overflow-hidden py-24">
          <div className="pointer-events-none absolute -bottom-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-purple-600/15 blur-[140px] rounded-full" />
          <Reveal className="relative mx-auto max-w-3xl px-6 text-center">
            <h2 className="font-display text-4xl md:text-6xl font-bold uppercase leading-[1.02] tracking-tight">
              Start where Cassius started.
            </h2>
            <p className="mt-5 text-lg text-[color:var(--color-muted-foreground)]">
              The free Starter Kit is the same plain-English foundation he wishes he'd had on day one.
            </p>
            <div className="mt-10 flex flex-col items-center gap-3">
              <StarterKitDialog where="about" trigger={<CtaButton />} />
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[color:var(--color-muted-foreground)]">
                Free · No card required
              </p>
            </div>
          </Reveal>
        </section>
      </main>

      <Footer />
    </div>
  );
}
