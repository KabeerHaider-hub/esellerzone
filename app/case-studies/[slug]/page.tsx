import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero, CtaBand, SectionHeading } from "@/components/Sections";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";
import { caseStudies, getCaseStudy } from "@/lib/caseStudies";
import { ogImagePath } from "@/lib/og";
import { pageMeta, JsonLd, ldBreadcrumbs, abs } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCaseStudy((await params).slug);
  return c ? pageMeta({ title: `${c.client} Case Study`, description: c.description, path: `/case-studies/${c.slug}/`, type: "article", modifiedTime: c.updated }) : {};
}

export default async function CaseStudyPage({ params }: Props) {
  const c = getCaseStudy((await params).slug);
  if (!c) notFound();
  const path = `/case-studies/${c.slug}/`;
  const others = caseStudies.filter((x) => x.slug !== c.slug);

  const facts: [string, string][] = [
    ["Client", c.client],
    ["Location", c.location],
    ["Industry", c.industry],
  ];

  return (
    <>
      <PageHero eyebrow={`Case study · ${c.client}`} title={c.title} text={c.summary}>
        <div className="mt-8 flex flex-wrap gap-3">
          {c.sites.map((s) => (
            <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="btn-ghost text-sm">
              {s.label} <Icon name="arrow" className="h-4 w-4" />
            </a>
          ))}
        </div>
        <Link href="/portfolio/" className="mt-8 inline-flex items-center gap-2 text-sm text-white/50 hover:text-white">
          <Icon name="arrow" className="h-4 w-4 rotate-180" /> Back to the portfolio
        </Link>
      </PageHero>

      <section className="container-x">
        <Reveal>
          <div className="glass overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={c.image} alt={`${c.client} website home page`} width={1349} height={551} fetchPriority="high" className="h-auto w-full" />
          </div>
        </Reveal>
      </section>

      <section className="container-x mt-16 grid gap-10 lg:grid-cols-[300px_1fr]">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="glass p-7">
            <dl className="space-y-4 text-sm">
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs uppercase tracking-[0.2em] text-white/40">{k}</dt>
                  <dd className="mt-1 text-white/80">{v}</dd>
                </div>
              ))}
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-white/40">What we did</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {c.services.map((s) => <span key={s} className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/65">{s}</span>)}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-white/40">Live {c.sites.length > 1 ? "sites" : "site"}</dt>
                <dd className="mt-2 space-y-1.5">
                  {c.sites.map((s) => <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="block text-brand-300 hover:text-brand-200">{s.label}</a>)}
                </dd>
              </div>
              {c.channels?.length ? (
                <div>
                  <dt className="text-xs uppercase tracking-[0.2em] text-white/40">Channels we run</dt>
                  <dd className="mt-2 space-y-1.5">
                    {c.channels.map((s) => <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="block text-brand-300 hover:text-brand-200">{s.label}</a>)}
                  </dd>
                </div>
              ) : null}
            </dl>
          </div>
        </aside>

        <div className="min-w-0">
          <Reveal>
            <h2 className="h-display text-3xl sm:text-4xl">The challenge</h2>
            {c.challenge.map((p) => <p key={p.slice(0, 24)} className="mt-5 text-lg leading-relaxed text-white/65">{p}</p>)}
          </Reveal>

          <Reveal className="mt-16">
            <h2 className="h-display text-3xl sm:text-4xl">What we did</h2>
            <p className="mt-5 text-lg leading-relaxed text-white/65">{c.approach}</p>
          </Reveal>

          <div className="mt-10 space-y-8">
            {c.sections.map((s, i) => (
              <Reveal key={s.h}>
                <article className="glass overflow-hidden">
                  {s.image && (i > 0 || s.image !== c.image) && (
                    <div className="border-b border-white/10">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={s.image} alt={s.imageAlt ?? s.h} width={1349} height={551} loading="lazy" className="h-auto w-full" />
                    </div>
                  )}
                  <div className="p-7 sm:p-9">
                    <p className="font-mono text-xs tracking-[0.3em] text-brand-400">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-3 font-display text-2xl font-semibold text-white">{s.h}</h3>
                    {s.p && <p className="mt-3 leading-relaxed text-white/65">{s.p}</p>}
                    {s.list && (
                      <ul className="mt-5 space-y-2 text-white/70">
                        {s.list.map((li) => <li key={li} className="flex gap-2"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />{li}</li>)}
                      </ul>
                    )}
                    {s.link && <a href={s.link} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm text-brand-300 hover:text-brand-200">Visit {s.link.replace(/^https?:\/\/(www\.)?|\/$/g, "")} <Icon name="arrow" className="h-4 w-4" /></a>}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16">
            <h2 className="h-display text-3xl sm:text-4xl">Deliverables</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {c.deliverables.map((d) => (
                <li key={d} className="glass flex gap-3 p-5 text-white/75"><Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" />{d}</li>
              ))}
            </ul>
          </Reveal>

          {c.results?.length ? (
            <Reveal className="mt-16">
              <h2 className="h-display text-3xl sm:text-4xl">Results</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {c.results.map((r) => <li key={r} className="glass p-5 text-white/80">{r}</li>)}
              </ul>
            </Reveal>
          ) : null}
        </div>
      </section>

      {others.length > 0 && (
        <section className="container-x mt-24">
          <SectionHeading eyebrow="More case studies" title={<>More of our <span className="text-gradient">work</span>.</>} />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {others.map((o) => (
              <Link key={o.slug} href={`/case-studies/${o.slug}/`} className="glass group flex items-center justify-between gap-4 p-6 transition hover:border-brand-500/40">
                <div><p className="text-xs uppercase tracking-[0.2em] text-white/40">{o.industry}</p><p className="mt-1 font-display text-lg text-white">{o.client}</p></div>
                <Icon name="arrow" className="h-5 w-5 shrink-0 text-brand-500 transition group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </section>
      )}

      <CtaBand title="Want results like these for your business?" />
      <JsonLd
        data={[
          ldBreadcrumbs([["Portfolio", "/portfolio/"], [`${c.client} Case Study`, path]]),
          {
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${abs(path)}#article`,
            headline: c.title,
            description: c.description,
            url: abs(path),
            mainEntityOfPage: abs(path),
            image: abs(ogImagePath(path)),
            dateModified: c.updated,
            inLanguage: "en",
            about: { "@type": "Organization", name: c.client, url: c.sites[0].url },
            author: { "@type": "Organization", name: site.name, url: abs("/") },
            publisher: { "@type": "Organization", name: site.name, url: abs("/") },
          },
        ]}
      />
    </>
  );
}
