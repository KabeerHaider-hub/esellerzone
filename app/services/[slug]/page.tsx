import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero, SectionHeading, ProcessSteps, CtaBand, ServiceCard } from "@/components/Sections";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";
import { Spotlight } from "@/components/Spotlight";
import { services, getService } from "@/lib/services";
import { posts } from "@/lib/content";
import { getPackages } from "@/lib/packages";
import { Packages } from "@/components/Packages";
import { ServiceScene } from "@/components/ServiceScene";
import { pageMeta, JsonLd, ldBreadcrumbs, ldService, ldFaq } from "@/lib/seo";

// Lower-case a title for use mid-sentence, keeping acronyms like SEO, PPC and AI.
const lc = (t: string) => t.split(" ").map((w) => (/^[A-Z]{2,}/.test(w) ? w : w.toLowerCase())).join(" ");

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return pageMeta({ title: s.seoTitle ?? s.title, description: s.seoDescription ?? s.intro, path: `/services/${s.slug}/` });
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const pk = getPackages(s.slug);
  const others = services.filter((x) => x.slug !== s.slug);
  const reading = posts.filter((p) => p.services?.includes(s.slug)).slice(0, 4);
  const more = [...others.filter((x) => x.category === s.category), ...others.filter((x) => x.category !== s.category)].slice(0, 3);

  return (
    <>
      <PageHero eyebrow={s.title} eyebrowIsH1 title={s.headline} text={s.intro} background={<ServiceScene slug={s.slug} />}>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link href="/contact/" className="btn-primary">Get a free quote <Icon name="arrow" className="h-4 w-4" /></Link>
          {pk && <a href="#packages" className="btn-ghost">View packages</a>}
        </div>
      </PageHero>

      <section className="container-x">
        <SectionHeading eyebrow="What's included" title={<>Complete {lc(s.title)}, <span className="text-gradient">done for you.</span></>} />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {s.features.map((f, i) => (
            <Reveal key={f.title} delay={(i % 4) * 0.06}>
              <Spotlight className="glass h-full p-6">
                <div className="relative">
                  <span className="text-xs font-semibold text-brand-500">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 font-semibold text-white">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">{f.text}</p>
                </div>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-x mt-28">
        <SectionHeading eyebrow="Process" title={<>How we deliver <span className="text-gradient">{lc(s.title)}.</span></>} />
        <ProcessSteps steps={s.process} />
      </section>

      <section className="container-x mt-28 grid gap-12 lg:grid-cols-2">
        <SectionHeading eyebrow="Why choose us" title={<>Why brands pick <span className="text-gradient">eSeller Zone.</span></>} />
        <ul className="space-y-3">
          {s.why.map((w, i) => (
            <li key={w}>
              <Reveal delay={i * 0.06} className="glass flex items-center gap-4 p-5 text-white/80">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-500/15 text-brand-400"><Icon name="check" className="h-5 w-5" /></span>
                {w}
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {pk && (
        <section id="packages" className="container-x mt-28 scroll-mt-28">
          <SectionHeading center eyebrow="Packages" title={<>Transparent <span className="text-gradient">starting packages.</span></>} text="Open any package to see everything it includes, compare them side by side, or build your own custom package." />
          <Packages packages={pk.packages} compare={pk.compare} serviceTitle={s.title} />
        </section>
      )}

      {s.faq && (
        <section className="container-x mt-28 grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading eyebrow="FAQ" title={<>{s.title} <span className="text-gradient">questions.</span></>} />
          <div className="space-y-3">
            {s.faq.map((f) => (
              <details key={f.q} className="glass group p-6 open:border-brand-500/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-white">
                  <h3 className="text-base font-medium">{f.q}</h3>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/15 text-brand-400 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-white/60">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      <section className="container-x mt-28">
        <SectionHeading eyebrow="Explore more" title="Related services" />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {more.map((r, i) => <ServiceCard key={r.slug} s={r} i={i} />)}
        </div>
      </section>

      {reading.length > 0 && (
        <section className="container-x mt-20">
          <p className="text-sm uppercase tracking-[0.2em] text-white/40">Further reading</p>
          <ul className="mt-4 space-y-3">
            {reading.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}/`} className="group inline-flex items-start gap-3 text-white/80 hover:text-white">
                  <Icon name="arrow" className="mt-1 h-4 w-4 shrink-0 text-brand-500 transition group-hover:translate-x-1" />
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <CtaBand title={`Let's talk about your ${lc(s.title)}.`} />
      <JsonLd data={[ldService(s), ldBreadcrumbs([["Services", "/services/"], [s.title, `/services/${s.slug}/`]]), ...(s.faq ? [ldFaq(s.faq)] : [])]} />
    </>
  );
}
