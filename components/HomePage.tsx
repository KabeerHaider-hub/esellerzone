import Link from "next/link";
import { HeroScene } from "@/components/HeroScene";
import { HeroCopy, FadeIn } from "@/components/HeroCopy";
import { SplitReveal, Magnetic, KineticBand, ScaleIn } from "@/components/Experience";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";
import { SectionHeading, CtaBand, ProcessSteps } from "@/components/Sections";
import { Spotlight } from "@/components/Spotlight";
import { services } from "@/lib/services";
import { ScrollText, HorizontalServices, CountUp, Parallax } from "@/components/ScrollFx";
import { faqs, posts } from "@/lib/content";
import { chapters } from "@/lib/portfolio";
import { HiringBanner } from "@/components/careers/Campaign";

// Ticker: technologies and platforms across every service, mixed so no single area dominates.
const tech = ["Next.js", "React", "Flutter", "Python", "Shopify", "AI agents", "Node.js", "React Native", "WordPress", "Amazon", "OpenAI", "Laravel", "Swift", "Google Ads", "TypeScript", "Kotlin", "WooCommerce", "n8n", "Meta Ads", "PHP", "TikTok Shop", "Figma", "Kindle KDP"];

const stats = [
  { k: "11", v: "Services under one roof" },
  { k: "15+", v: "Languages & frameworks we develop with" },
  { k: "3", v: "Selling models: private label, wholesale, dropship" },
  { k: "US/UK", v: "Hours. We work while you do" },
];

const pillars = [
  { icon: "code" as const, title: "Build", text: "Websites, portals, mobile apps, custom software and AI agents and automations, engineered to scale with you." },
  { icon: "store" as const, title: "Sell", text: "Online stores, marketplaces and published ebooks that put your products in front of buyers." },
  { icon: "target" as const, title: "Grow", text: "SEO, paid ads, social and branding that turn attention into revenue, measured every month." },
];

const why = [
  { t: "Growth-aligned", d: "We grow when your business grows. Our plans are built around your revenue, not our billable hours." },
  { t: "One accountable team", d: "Web, app, AI, e-commerce, marketing and creative specialists working from one plan, with one point of contact." },
  { t: "Data, not guesswork", d: "Every decision is tied to sales, ad and traffic data, reported in plain language." },
  { t: "Built to last", d: "Clean code, documented processes and training so you're never locked in." },
];

export function HomePage({ variant = "classic" }: { variant?: "classic" | "cosmic" }) {
  const cosmic = variant === "cosmic";
  return (
    <>
      <HiringBanner />
      {cosmic && (
        <div className="pointer-events-none fixed inset-0 z-0">
          <div className="absolute right-[-10%] top-1/2 h-[700px] w-[700px] -translate-y-1/2 rounded-full bg-brand-500/[0.10] blur-[160px]" />
          <HeroScene mode="fixed" />
        </div>
      )}
      <div className="relative z-10">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="relative flex min-h-[100svh] flex-col">
          <div className="grid-bg pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_70%_50%,black_10%,transparent_70%)]" />
          {!cosmic && <div className="pointer-events-none absolute right-[-10%] top-1/2 h-[700px] w-[700px] -translate-y-1/2 rounded-full bg-brand-500/[0.12] blur-[160px]" />}
          {!cosmic && <HeroScene />}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/60 to-transparent lg:via-ink-950/30" />
          {!cosmic && <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-950 to-transparent" />}

          <HeroCopy>
            {/* The keyword line is the page's <h1>; the big slogan below is styled text. */}
            <FadeIn delay={0.05}><h1 className="eyebrow">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-500" /> Digital agency for websites, apps, e-commerce &amp; marketing, serving the USA, Canada, UK, Europe, Australia &amp; UAE
            </h1></FadeIn>
            <p className="h-display mt-8 text-[2.9rem] leading-[0.98] sm:text-7xl lg:text-[6.2rem]">
              <SplitReveal text="We grow your business," delay={0} />
              <br />
              <SplitReveal text="not your expenses." delay={0.35} accentFrom={0} />
            </p>
            <FadeIn delay={0} className="mt-8 max-w-xl text-lg leading-relaxed text-white/60">
              A full-service digital agency serving brands in the USA, Canada, the UK, Europe, Australia and the UAE: websites, mobile apps, software and AI, e-commerce stores and marketplaces, SEO, ads and marketing, branding and ebook publishing, run by one team that only wins when you do.
            </FadeIn>
            <FadeIn delay={0.25} className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Magnetic><Link href="/contact/" className="btn-primary">Get a free growth plan <Icon name="arrow" className="h-4 w-4" /></Link></Magnetic>
              <Magnetic><Link href="/services/" className="btn-ghost">See what we do</Link></Magnetic>
            </FadeIn>
          </HeroCopy>

          <div className="container-x relative mt-auto flex items-end justify-between pb-10">
            <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.3em] text-white/60">
              <span className="scroll-cue relative block h-12 w-px overflow-hidden bg-white/15" /> Scroll
            </div>
            <div className="hidden gap-10 text-right text-xs text-white/60 sm:flex">
              <p><span className="block font-display text-2xl text-white">11</span>services</p>
              <p><span className="block font-display text-2xl text-white">6+</span>platforms</p>
              <p><span className="block font-display text-2xl text-white">24h</span>reply time</p>
            </div>
          </div>
        </div>

        {/* marquee */}
        <div className="relative border-y border-white/10 bg-ink-900/60 py-5 backdrop-blur">
          <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
            {[...tech, ...tech].map((m, i) => (
              <span key={i} className="flex items-center gap-12 font-display text-lg font-medium text-white/60">
                {m} <span className="h-1.5 w-1.5 rotate-45 bg-brand-500/70" />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="container-x mt-20">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.v} delay={i * 0.06} className={`p-6 sm:p-8 ${cosmic ? "bg-ink-950/70 backdrop-blur-md" : "bg-ink-950"}`}>
            <p className="h-display text-3xl text-gradient sm:text-5xl"><CountUp value={s.k} /></p>
            <p className="mt-3 text-sm text-white/55">{s.v}</p>
          </Reveal>
        ))}
        </div>
      </section>

      {/* STATEMENT */}
      <section className="container-x mt-32 max-w-6xl">
        <span className="eyebrow">Who we are</span>
        <div className="mt-8">
          <ScrollText
            text="We're the team behind brands that sell everywhere. Websites, apps, online stores, marketplaces, marketing and ebooks, built and run as one growth engine, so you can focus on what you do best."
            accent={["sell", "everywhere", "growth", "engine"]}
          />
        </div>
        <Reveal>
          <p className="mt-10 max-w-3xl text-base leading-relaxed text-white/60 sm:text-lg">
            We help businesses in the USA, Canada, the UK, Europe, Australia and the UAE with{" "}
            <Link href="/services/website-development/" className="text-white underline decoration-brand-500/60 underline-offset-4 hover:decoration-brand-500">website design and development</Link>,{" "}
            <Link href="/services/mobile-app-development/" className="text-white underline decoration-brand-500/60 underline-offset-4 hover:decoration-brand-500">mobile apps</Link>,{" "}
            <Link href="/services/ai-automation/" className="text-white underline decoration-brand-500/60 underline-offset-4 hover:decoration-brand-500">AI agents and automation</Link>,{" "}
            <Link href="/services/ecommerce-development/" className="text-white underline decoration-brand-500/60 underline-offset-4 hover:decoration-brand-500">Shopify stores</Link>,{" "}
            <Link href="/services/marketplace-management/" className="text-white underline decoration-brand-500/60 underline-offset-4 hover:decoration-brand-500">marketplace management</Link>,{" "}
            <Link href="/services/seo-services/" className="text-white underline decoration-brand-500/60 underline-offset-4 hover:decoration-brand-500">SEO</Link>,{" "}
            <Link href="/services/branding-creative/" className="text-white underline decoration-brand-500/60 underline-offset-4 hover:decoration-brand-500">branding</Link> and{" "}
            <Link href="/services/ebook-writing-publishing/" className="text-white underline decoration-brand-500/60 underline-offset-4 hover:decoration-brand-500">ebook publishing</Link>.{" "}
            <Link href="/about/" className="text-brand-300 hover:text-brand-200">Meet the team</Link> or{" "}
            <Link href="/portfolio/" className="text-brand-300 hover:text-brand-200">see our work</Link>.
          </p>
        </Reveal>
      </section>

      {/* PILLARS */}
      <section className="container-x mt-32">
        <SectionHeading
          eyebrow="How we think"
          title={<>One partner. <span className="text-gradient">A complete digital growth engine.</span></>}
          text="Most businesses juggle a web developer, an app team, a marketing agency, a designer and a marketplace freelancer. We replace the patchwork with one team running one plan, so every part pushes the same direction."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <Spotlight className="glass h-full p-8">
                <div className="relative">
                  <span className="font-display text-6xl font-semibold text-white/[0.06]">0{i + 1}</span>
                  <div className="-mt-6 grid h-12 w-12 place-items-center rounded-xl bg-brand-500 text-ink-950"><Icon name={p.icon} className="h-6 w-6" /></div>
                  <h3 className="mt-6 font-display text-2xl font-semibold text-white">{p.title}</h3>
                  <p className="mt-3 text-white/60">{p.text}</p>
                </div>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </section>

      <KineticBand words={["Build", "Automate", "Sell", "Grow"]} />

      {/* SERVICES: pinned horizontal scroll on desktop, grid below lg */}
      <div className="mt-24 lg:mt-24"><HorizontalServices services={services} /></div>
      {/* PROCESS */}
      <section className="container-x mt-32">
        <SectionHeading eyebrow="Our process" title={<>Our growth process: from first call <span className="text-gradient">to compounding sales.</span></>} text="A clear, repeatable process so you always know what's happening, what's next and what it's delivering." />
        <ProcessSteps steps={["Discovery & audit", "Strategy & roadmap", "Design, build & integrate", "Launch & manage", "Optimise & scale"]} />
      </section>

      {/* WHY */}
      <section className="relative mt-32 overflow-hidden py-24">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-brand-500/[0.06] to-transparent" />
        <div className="container-x relative grid gap-14 lg:grid-cols-2">
          <SectionHeading eyebrow="Why eSeller Zone" title={<>A digital agency whose success <span className="text-gradient">is tied to yours.</span></>} text="We're a growth partner, not a vendor. That means honest advice, transparent reporting and plans that scale with your revenue." />
          <div className="grid gap-4 sm:grid-cols-2">
            {why.map((w, i) => (
              <Reveal key={w.t} delay={i * 0.08}>
                <div className="glass h-full p-6">
                  <Icon name="check" className="h-6 w-6 text-brand-500" />
                  <h3 className="mt-4 font-semibold text-white">{w.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">{w.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WORK */}
      <section className="container-x mt-16">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="Portfolio" title={<>Our web, app &amp; e-commerce projects, <span className="text-gradient">chapter by chapter.</span></>} />
          <Reveal><Link href="/portfolio/" className="btn-ghost shrink-0">Enter the portfolio <Icon name="arrow" className="h-4 w-4" /></Link></Reveal>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {chapters.slice(0, 3).map((c, i) => (
            <Parallax key={c.slug} speed={[30, 70, 45][i]}>
              <Spotlight className="glass h-full p-7">
                <div className="relative block">
                  <div className="relative grid aspect-[16/10] place-items-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-brand-500/20 via-ink-800 to-ink-900">
                    <div className="grid-bg absolute inset-0 opacity-50" />
                    <span className="relative font-mono text-4xl font-semibold tracking-[0.2em] text-white/80">{c.code}</span>
                  </div>
                  <p className="mt-6 font-mono text-xs tracking-[0.25em] text-brand-400">{String(i + 1).padStart(2, "0")} · CHAPTER</p>
                  <p className="mt-2 font-display text-lg font-semibold text-white">
                    <Link href={c.projects.length ? `/portfolio/#${c.slug}` : "/portfolio/"} className="after:absolute after:inset-0 after:content-['']">{c.title} projects</Link>
                  </p>
                  <p className="mt-2 text-sm text-white/55">{c.tagline}</p>
                </div>
              </Spotlight>
            </Parallax>
          ))}
        </div>
      </section>

      {/* FAQ + BLOG */}
      <section className="container-x mt-32 grid gap-14 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <SectionHeading eyebrow="FAQ" title={<>Digital agency questions, <span className="text-gradient">answered.</span></>} />
          <Reveal className="mt-8">
            <p className="text-white/55">Latest from the blog</p>
            <ul className="mt-4 space-y-3">
              {posts.slice(0, 3).map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}/`} className="group flex items-start gap-3 text-white/80 hover:text-white">
                    <Icon name="arrow" className="mt-1 h-4 w-4 shrink-0 text-brand-500 transition group-hover:translate-x-1" />
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.05}>
              <details className="glass group p-6 open:border-brand-500/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-white">
                  {f.q}
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/15 text-brand-400 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-white/60">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
      </div>
    </>
  );
}

