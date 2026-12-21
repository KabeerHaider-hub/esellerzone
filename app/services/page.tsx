import type { Metadata } from "next";
import { PageHero, ServiceCard, CtaBand, SectionHeading, ProcessSteps } from "@/components/Sections";
import { services } from "@/lib/services";
import { pageMeta, JsonLd, ldBreadcrumbs, ldServiceList, ldFaq } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Services: E-Commerce, Web Development & Marketing",
  description:
    "Amazon and Walmart management, Shopify stores, website and app development, AI automation, SEO, PPC, social media and branding from one accountable team.",
  path: "/services/",
});

const servicesFaq = [
  { q: "Which service should I start with?", a: "Start with the gap that costs you the most sales today. A business without a fast, modern website usually starts with web development; a brand with a good site but little traffic starts with SEO or ads; a store that sells well but is hard to run starts with automation or marketplace management. A free strategy call will point you to one first step." },
  { q: "Can you combine several services into one plan?", a: "Yes. Most clients use two or more services together, for example a new store plus SEO and social media. One project lead owns the whole plan, so you do not manage separate freelancers or agencies." },
  { q: "How are your services priced?", a: "Every service page lists fixed packages, and you can also build a custom package. Website, app, software, branding and ebook work is a one-time project fee. SEO, paid ads, social media and marketplace management are monthly plans." },
  { q: "Do you work with businesses outside the US and UK?", a: "Yes. Most of our clients are in the United States and the United Kingdom, and we work with brands worldwide. The team works remotely across time zones, with regular calls and written reports." },
  { q: "How long does a typical project take?", a: "It depends on scope. Every quote comes with a written timeline before any work starts, and you see progress at each milestone. Ongoing services such as SEO and paid ads usually need three to six months to show their full effect." },
];

const groups = ["Commerce", "Build", "Growth", "Create"] as const;
const groupText: Record<(typeof groups)[number], string> = {
  Commerce: "Sell everywhere your customers shop.",
  Build: "Technology that scales with you.",
  Growth: "Traffic, leads and sales on repeat.",
  Create: "A brand people remember.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={<>Everything you need to <span className="text-gradient">sell, build and grow.</span></>}
        text="Eleven specialist services, one accountable team. Pick one, or let us run the whole growth engine."
      />
      {groups.map((g) => (
        <section key={g} className="container-x mt-16 first-of-type:mt-4">
          <div className="mb-8 flex items-baseline gap-4 border-b border-white/10 pb-4">
            <h2 className="font-display text-2xl font-semibold text-white">{g}</h2>
            <p className="text-sm text-white/45">{groupText[g]}</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.filter((s) => s.category === g).map((s, i) => <ServiceCard key={s.slug} s={s} i={i} />)}
          </div>
        </section>
      ))}
      <section className="container-x mt-32">
        <SectionHeading eyebrow="How we work" title={<>Simple process. <span className="text-gradient">Serious results.</span></>} />
        <ProcessSteps steps={["Discovery & strategy", "Planning & design", "Build & integrate", "Launch & support", "Optimise & scale"]} />
      </section>
      <section className="container-x mt-32 max-w-3xl">
        <SectionHeading eyebrow="FAQ" title={<>Choosing the right <span className="text-gradient">service.</span></>} />
        <div className="mt-10 space-y-4">
          {servicesFaq.map((f) => (
            <details key={f.q} className="glass group p-6">
              <summary className="cursor-pointer list-none font-display text-lg font-semibold text-white">{f.q}</summary>
              <p className="mt-3 text-white/65">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
      <CtaBand />
      <JsonLd data={[ldBreadcrumbs([["Services", "/services/"]]), ldServiceList(), ldFaq(servicesFaq)]} />
    </>
  );
}
