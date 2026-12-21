import type { Metadata } from "next";
import { roles, hiringNow } from "@/lib/careers";
import { pageMeta, JsonLd, ldBreadcrumbs } from "@/lib/seo";
import { site } from "@/lib/site";
import { Reveal } from "@/components/Reveal";
import { Icon, type AnyIcon } from "@/components/Icon";
import { KineticBand } from "@/components/Experience";
import { CrewConstellation } from "@/components/careers/CrewConstellation";
import { ApplyProvider, ApplyButton } from "@/components/careers/Apply";
import { NowBoarding, RoleBoard } from "@/components/careers/Board";
import { FlightPath } from "@/components/careers/FlightPath";

const hiringList = hiringNow.map((r) => r.title).join(", ").replace(/, ([^,]*)$/, " and $1");

export const metadata: Metadata = pageMeta({
  title: "Careers: Join the eSeller Zone Crew",
  description:
    `eSeller Zone is hiring in ${hiringList}. Apply online in minutes for on-site, hybrid or remote seats. Freshers welcome, and every department takes applications.`,
  path: "/careers/",
});

const perks: { icon: AnyIcon; title: string; text: string }[] = [
  { icon: "globe", title: "Real clients, worldwide", text: "Work on brands from the US, UK and beyond. Your work goes live, and you'll see the results." },
  { icon: "cpu", title: "Learn every side of digital", text: "Web, apps, design, content, ads and e-commerce under one roof. Pick up skills across teams." },
  { icon: "pin", title: "Work your way", text: "On-site, hybrid or remote. Tell us what works for you when you apply." },
  { icon: "user", title: "Mentors, not just managers", text: "Get honest feedback and guidance from people who've done the work before you." },
  { icon: "spark", title: "Your ideas ship", text: "Small, fast team. If your idea is good, it goes into a real project, not a drawer." },
  { icon: "target", title: "Grow on merit", text: "Show what you can do and take on bigger clients, bigger projects and bigger roles." },
];

export default function Careers() {
  return (
    <ApplyProvider>
      {/* ---------- Hero: constellation of open roles ---------- */}
      <section className="relative overflow-hidden pt-32 sm:pt-36">
        <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_15%,transparent_70%)]" />
        <div className="pointer-events-none absolute right-0 top-20 h-[520px] w-[620px] max-w-full rounded-full bg-brand-500/15 blur-[140px]" />
        <div className="container-x relative grid items-center gap-6 lg:min-h-[calc(100svh-9rem)] lg:grid-cols-[1fr_1.05fr]">
          <Reveal>
            <span className="eyebrow">Careers · Now hiring in {hiringList}</span>
            <h1 className="h-display mt-6 text-5xl leading-[1.02] sm:text-7xl">
              Don&apos;t just find a job. <span className="text-gradient">Join the crew.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/60">
              We build websites, apps, brands and campaigns for businesses around the world. We&apos;re looking for curious people who want to build with us, with or without experience.
            </p>
            <NowBoarding />
            <div className="mt-9 flex flex-wrap gap-3">
              <ApplyButton>Apply now <Icon name="plane" className="h-4 w-4" /></ApplyButton>
              <a href="#roles" className="btn-ghost">See all departments <Icon name="arrow" className="h-4 w-4 rotate-90" /></a>
            </div>
            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-6">
              {[
                [String(hiringNow.length), "departments hiring now"],
                [String(roles.length), "departments to join"],
                ["0", "years needed to apply"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="font-display text-3xl font-semibold text-white sm:text-4xl">{n}</dt>
                  <dd className="mt-1 text-xs uppercase tracking-[0.18em] text-white/45">{l}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <div className="relative -mx-4 h-[440px] sm:mx-0 sm:h-[560px] lg:h-[680px]">
            <CrewConstellation />
            <p className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.3em] text-white/35">
              Glowing stars are hiring now · tap one to open it
            </p>
          </div>
        </div>
      </section>

      <KineticBand words={roles.map((r) => r.title)} />

      {/* ---------- Role board ---------- */}
      <section id="roles" className="container-x scroll-mt-28 pt-24">
        <Reveal className="max-w-3xl">
          <span className="eyebrow">Departments</span>
          <h2 className="h-display mt-5 text-3xl leading-tight sm:text-5xl">
            Pick a seat. <span className="text-gradient">Your boarding pass is ready.</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/60">
            Glowing passes are hiring now. Dimmed passes aren&apos;t hiring at the moment, but they still take applications, and strong profiles hear from us when a seat opens.
          </p>
        </Reveal>
        <div className="mt-12">
          <RoleBoard />
        </div>
      </section>

      {/* ---------- Freshers ---------- */}
      <section className="container-x pt-28">
        <div className="glass relative grid items-center gap-10 overflow-hidden p-8 sm:p-12 lg:grid-cols-[auto_1fr]">
          <div className="pointer-events-none absolute -left-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-brand-500/20 blur-[100px]" />
          <p aria-hidden="true" className="text-outline relative select-none font-display text-[180px] font-bold leading-none sm:text-[240px]">0</p>
          <div className="relative">
            <span className="eyebrow">Freshers welcome</span>
            <h2 className="h-display mt-5 text-3xl leading-tight sm:text-5xl">
              Zero years is <span className="text-gradient">a number too.</span>
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/60">
              No experience? Apply anyway. Pick &ldquo;No experience&rdquo; in the form and tell us what you&apos;ve learned or built: courses, personal projects, a page you grew, freelance gigs, university work. We hire for curiosity and attitude, then help you build the skills.
            </p>
            <ApplyButton className="btn-primary mt-8">Start my application <Icon name="arrow" className="h-4 w-4" /></ApplyButton>
          </div>
        </div>
      </section>

      {/* ---------- Why join ---------- */}
      <section className="container-x pt-28">
        <Reveal className="max-w-3xl">
          <span className="eyebrow">Why join us</span>
          <h2 className="h-display mt-5 text-3xl leading-tight sm:text-5xl">
            Built for people who <span className="text-gradient">want to grow fast.</span>
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {perks.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.05}>
              <div className="glass group h-full p-6 transition hover:border-brand-500/40">
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl border border-brand-500/30 bg-brand-500/10 text-brand-400 transition group-hover:bg-brand-500 group-hover:text-ink-950">
                    <Icon name={p.icon} className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs text-white/25">0{i + 1}</span>
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold text-white">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-white/55">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- Hiring process ---------- */}
      <section className="container-x pt-28">
        <Reveal className="max-w-3xl">
          <span className="eyebrow">How hiring works</span>
          <h2 className="h-display mt-5 text-3xl leading-tight sm:text-5xl">
            Your flight path, <span className="text-gradient">from apply to aboard.</span>
          </h2>
        </Reveal>
        <FlightPath />
      </section>

      {/* ---------- Final CTA ---------- */}
      <section className="container-x pt-28">
        <div className="relative overflow-hidden rounded-[28px] border border-brand-500/30 bg-gradient-to-br from-brand-500/20 via-ink-900 to-ink-950 p-10 text-center sm:p-16">
          <div className="grid-bg pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
          <p className="relative font-mono text-xs uppercase tracking-[0.3em] text-brand-300">Final call</p>
          <h2 className="h-display relative mx-auto mt-4 max-w-3xl text-4xl leading-tight sm:text-6xl">Your seat is waiting.</h2>
          <p className="relative mx-auto mt-5 max-w-xl text-lg text-white/60">It takes about three minutes. Keep your CV (PDF or Word) and a portfolio or LinkedIn link ready.</p>
          <div className="relative mt-9 flex flex-wrap justify-center gap-3">
            <ApplyButton>Apply now <Icon name="plane" className="h-4 w-4" /></ApplyButton>
            <a href={`mailto:${site.careersEmail}?subject=Careers%20question`} className="btn-ghost">Ask us a question</a>
          </div>
        </div>
      </section>

      <JsonLd data={[ldBreadcrumbs([["Careers", "/careers/"]])]} />
    </ApplyProvider>
  );
}
