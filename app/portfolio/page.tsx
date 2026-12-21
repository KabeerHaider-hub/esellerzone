import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, CtaBand, SectionHeading } from "@/components/Sections";
import { Reveal } from "@/components/Reveal";
import { Spotlight } from "@/components/Spotlight";
import { Icon } from "@/components/Icon";
import { chapters, type Project } from "@/lib/portfolio";
import { caseStudies } from "@/lib/caseStudies";
import { pageMeta, JsonLd, ldBreadcrumbs, ldWebPage } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Portfolio & Case Studies: Websites, Stores and Growth",
  description:
    "Websites, online stores and full business management for brands in the US and UK, including case studies for Misconi USA and Easy Box Cutter.",
  path: "/portfolio/",
});

const host = (url: string) => url.replace(/^https?:\/\/(www\.)?|\/$/g, "");

// Chapters that have projects of their own (projects with a full case study are shown in the case study section).
const groups = chapters
  .map((c) => ({ ...c, items: c.projects.filter((p) => !p.caseStudy) }))
  .filter((c) => c.items.length > 0);

function ProjectCard({ p, i }: { p: Project; i: number }) {
  return (
    <Reveal delay={(i % 3) * 0.08} className="h-full">
      <Spotlight className="glass flex h-full flex-col overflow-hidden">
        <div className="aspect-[16/9] overflow-hidden border-b border-white/10 bg-ink-900">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {p.image && <img src={p.image} alt={`${p.name} website home page`} loading="lazy" width={1349} height={551} className="h-full w-full object-cover object-left-top" />}
        </div>
        <div className="flex flex-1 flex-col p-7">
          <h3 className="font-display text-xl font-semibold text-white">{p.name}</h3>
          {p.client && <p className="mt-1 text-sm text-white/45">{p.client}</p>}
          <p className="mt-3 flex-1 text-white/60">{p.summary}</p>
          <div className="mt-5 flex flex-wrap gap-2">{p.tags.map((t) => <span key={t} className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/55">{t}</span>)}</div>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            {p.link && <a href={p.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-medium text-brand-300 hover:text-brand-200">Visit {host(p.link)} <Icon name="arrow" className="h-4 w-4" /></a>}
            {p.channels?.map((c) => <a key={c.url} href={c.url} target="_blank" rel="noopener noreferrer" className="text-white/55 underline-offset-4 hover:text-white hover:underline">{c.label}</a>)}
          </div>
        </div>
      </Spotlight>
    </Reveal>
  );
}

export default function Portfolio() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title={<>Work we build <span className="text-gradient">and run.</span></>}
        text="Websites, online stores and complete business management for brands in the US, the UK and beyond. Start with our case studies, then browse every project."
      >
        <nav aria-label="Portfolio sections" className="mt-8 flex flex-wrap gap-2">
          {[{ id: "case-studies", label: "Case studies" }, ...groups.map((g) => ({ id: g.slug, label: g.title }))].map((l) => (
            <a key={l.id} href={`#${l.id}`} className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white/70 transition hover:border-brand-500/50 hover:text-white">{l.label}</a>
          ))}
        </nav>
      </PageHero>

      <section id="case-studies" className="container-x scroll-mt-28">
        <SectionHeading eyebrow="Case studies" title={<>How we grow <span className="text-gradient">our clients.</span></>} />
        <div className="mt-12 space-y-8">
          {caseStudies.map((c, i) => (
            <Reveal key={c.slug}>
              <article className="glass grid overflow-hidden lg:grid-cols-2">
                <div className={`border-b border-white/10 bg-ink-900 lg:border-b-0 ${i % 2 ? "lg:order-2 lg:border-l" : "lg:border-r"}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.image} alt={`${c.client} website home page`} width={1349} height={551} loading={i ? "lazy" : "eager"} className="h-full w-full object-cover object-left-top" />
                </div>
                <div className="flex flex-col p-7 sm:p-10">
                  <p className="font-mono text-xs uppercase tracking-[0.25em] text-brand-400">{c.industry}</p>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">{c.client}</h3>
                  <p className="mt-1 text-sm text-white/45">{c.location}</p>
                  <ul className="mt-6 space-y-2.5 text-white/70">
                    {c.highlights.map((h) => <li key={h} className="flex gap-2"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />{h}</li>)}
                  </ul>
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <Link href={`/case-studies/${c.slug}/`} className="btn-primary">View full case study <Icon name="arrow" className="h-4 w-4" /></Link>
                    <a href={c.sites[0].url} target="_blank" rel="noopener noreferrer" className="btn-ghost">Visit {c.sites[0].label} <Icon name="arrow" className="h-4 w-4" /></a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {groups.map((g) => (
        <section key={g.slug} id={g.slug} className="container-x mt-24 scroll-mt-28">
          <SectionHeading eyebrow={g.title} title={g.tagline} />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {g.items.map((p, i) => <ProjectCard key={p.name} p={p} i={i} />)}
          </div>
        </section>
      ))}

      <CtaBand title="Want your brand on this page next?" />
      <JsonLd data={[ldBreadcrumbs([["Portfolio", "/portfolio/"]]), ldWebPage({ type: "CollectionPage", name: "Portfolio & Case Studies", path: "/portfolio/" })]} />
    </>
  );
}
