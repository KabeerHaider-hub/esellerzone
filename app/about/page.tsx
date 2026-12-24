import type { Metadata } from "next";
import { PageHero, SectionHeading, CtaBand, ProcessSteps } from "@/components/Sections";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";
import { LogoStacked } from "@/components/Logo";
import { PartnerCard } from "@/components/PartnerCard";
import { pageMeta, JsonLd, ldSiteGraph, ldBreadcrumbs, ldWebPage } from "@/lib/seo";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import Link from "next/link";

export const metadata: Metadata = pageMeta({
  title: "About Us: Full-Service Digital Agency",
  description:
    "Full-service digital agency for web, apps, AI, e-commerce, marketing, branding and ebooks, serving the USA, Canada, UK, Europe, Australia and UAE.",
  path: "/about/",
});

const values = [
  { t: "Mission", d: "Give growing businesses the technology, marketing and creative work of a large agency, priced for the stage they are at." },
  { t: "Vision", d: "Be the one partner a brand needs online, from its first website to its hundredth market." },
  { t: "Promise", d: "Honest advice, transparent reporting and a team that only wins when you do." },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={<>Empowering businesses with <span className="text-gradient">the future of digital.</span></>}
        text="eSeller Zone is a full-service digital agency. Engineers, designers, marketers, writers and marketplace specialists work as one team, so your website, apps, marketing and sales channels move together."
      />

      <section className="container-x grid items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <div className="relative mx-auto aspect-square max-w-md">
            <div className="grid-bg absolute inset-0 rounded-3xl border border-white/10 [mask-image:radial-gradient(circle,black,transparent_75%)]" />
            <div className="absolute inset-[18%] rounded-full bg-brand-500/25 blur-3xl" />
            <div className="absolute inset-0 grid place-items-center"><LogoStacked decorative className="h-auto w-[55%] animate-float" /></div>
          </div>
        </Reveal>
        <div>
          <SectionHeading eyebrow="Our story" title={<>One team, <span className="text-gradient">every channel.</span></>} />
          <Reveal className="mt-6 space-y-4 text-white/65">
            <p>eSeller Zone was founded in {site.founded} by {site.founder.name}, our {site.founder.title}. We started out running online stores and marketplace accounts for growing brands. Those clients kept asking for more: websites, mobile apps, custom software, AI automation, ads, branding and ebooks that all worked together.</p>
            <p>So we built the team to deliver all of it. Today we design and build digital products, market them and, for some clients, run the whole online business day to day, with one plan and one point of contact.</p>
            <p>Our model is simple: we grow your business, not your expenses. When you win, we win.</p>
          </Reveal>
        </div>
      </section>

      <section className="container-x mt-28">
        <SectionHeading eyebrow="At a glance" title={<>eSeller Zone <span className="text-gradient">in numbers.</span></>} />
        <dl className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Founded", site.founded],
            ["Founder", `${site.founder.name}, ${site.founder.title}`],
            ["Team", "11 to 50 specialists"],
            ["Services", `${services.length} under one roof`],
          ].map(([k, v]) => (
            <div key={k} className="glass p-7">
              <dt className="text-xs uppercase tracking-[0.2em] text-white/45">{k}</dt>
              <dd className="mt-2 font-display text-xl font-semibold text-white">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <Reveal>
            <h3 className="font-display text-2xl font-semibold text-white">Who we work with</h3>
            <p className="mt-4 text-white/65">Our clients range from start-ups to enterprise-scale businesses in the United States, the United Kingdom and beyond, and we serve brands across the USA, Canada, the UK, Europe, Australia and the UAE. Recent work covers supply chain and business readiness, safety tools, food and candy retail, animal health, wholesale distribution, agricultural machinery, luxury fashion and printing supplies.</p>
            <Link href="/portfolio/" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-brand-300 hover:text-brand-200">See the portfolio and case studies <Icon name="arrow" className="h-4 w-4" /></Link>
          </Reveal>
          <Reveal delay={0.08}>
            <h3 className="font-display text-2xl font-semibold text-white">How an engagement runs</h3>
            <p className="mt-4 text-white/65">Every client gets one project lead who owns the plan, the timeline and the reporting. Specialists join as the work needs them, so a store build can bring in design, development, SEO and ads without you managing separate vendors.</p>
            <p className="mt-4 text-white/65">Our working day overlaps the US morning, the UK and European afternoon and the UAE working day, so calls happen in your business hours. Clients in Australia get updates by the start of their day. Prices are in US dollars.</p>
            <p className="mt-4 text-white/65">Build services such as websites, apps, software and branding are quoted as one-time projects. Ongoing marketing and marketplace management run on monthly plans you can change as you grow.</p>
          </Reveal>
        </div>
      </section>

      <section className="container-x mt-28 grid gap-5 md:grid-cols-3">
        {values.map((v, i) => (
          <Reveal key={v.t} delay={i * 0.08}>
            <div className="glass h-full p-8">
              <Icon name="spark" className="h-6 w-6 text-brand-500" />
              <h3 className="mt-5 font-display text-2xl font-semibold text-white">{v.t}</h3>
              <p className="mt-3 text-white/60">{v.d}</p>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="container-x mt-28">
        <SectionHeading eyebrow="How we work" title={<>Five steps. <span className="text-gradient">One plan.</span></>} />
        <ProcessSteps steps={["Discovery & strategy", "Design & development", "Integration & QA", "Launch & support", "Optimisation"]} />
      </section>

      <section className="container-x mt-28">
        <PartnerCard />
      </section>

      {/* TODO(owner): add real team members and photos here when ready. */}
      <CtaBand title="Let's build what's next, together." />
      <JsonLd data={[ldSiteGraph(), ldBreadcrumbs([["About", "/about/"]]), ldWebPage({ type: "AboutPage", name: `About ${site.name}`, description: site.description, path: "/about/" })]} />
    </>
  );
}
