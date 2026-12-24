import type { Metadata } from "next";
import { PageHero, SectionHeading } from "@/components/Sections";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { Icon, type AnyIcon } from "@/components/Icon";
import { site } from "@/lib/site";
import { PartnerCard } from "@/components/PartnerCard";
import { pageMeta, JsonLd, ldSiteGraph, ldBreadcrumbs, ldWebPage, ldFaq } from "@/lib/seo";

const contactFaq = [
  { q: "How quickly will you reply?", a: "We reply to every enquiry within one business day with next steps, questions about your project or a suggested time for a call." },
  { q: "What should I include in my message?", a: "Tell us what you want to build or improve, your website or store link if you have one, your target market, your timeline and a rough budget. The more context you share, the more specific our first reply can be." },
  { q: "Which countries do you work with?", a: "We serve businesses across the USA, Canada, the UK, Europe, Australia and the UAE, and we work with businesses in Pakistan too. Our working day overlaps US mornings, UK and European afternoons and the UAE working day, and we plan calls and updates around your time zone. Prices are in US dollars." },
  { q: "Is the first consultation free?", a: "Yes. The first call is free and comes with no obligation. We use it to understand your goals and recommend the right service and package." },
  { q: "Can you work with my existing team or agency?", a: "Yes. We can take on a full project or work alongside your in-house team or other partners on a specific part, such as development, SEO, advertising or content." },
  { q: "How do payments work?", a: "Websites, stores, apps, software, AI automation, branding and ebook projects are one-time fees agreed before work starts. SEO, paid advertising, social media and marketplace management are monthly. Package prices are listed on each service page." },
];

export const metadata: Metadata = pageMeta({
  title: "Contact Us: Get a Free Project Quote",
  description:
    "Talk to us about websites, apps, AI, e-commerce, marketing or branding. We serve the USA, Canada, UK, Europe, Australia and UAE and reply in one business day.",
  path: "/contact/",
});

export default function Contact() {
  const items: { icon: AnyIcon; label: string; value: string; href?: string; id?: string }[] = [
    { icon: "mail", label: "Email", value: site.email, href: `mailto:${site.email}` },
    ...site.offices.filter((o) => o.phone).map((o) => ({ icon: "phone" as AnyIcon, label: `Phone · ${o.city}`, value: o.phone, href: `tel:${o.phone.replace(/[^+\d]/g, "")}` })),
    ...(site.whatsapp ? [{ icon: "chat" as AnyIcon, label: "WhatsApp", value: `+${site.whatsapp}`, href: `https://wa.me/${site.whatsapp}` }] : []),
    ...site.offices.map((o) => ({ icon: "pin" as AnyIcon, label: o.label, value: o.address, id: o.id })),
    { icon: "clock", label: "Hours", value: site.hours },
  ];
  return (
    <>
      <PageHero eyebrow="Contact" title={<>Let&apos;s build your <span className="text-gradient">next growth chapter.</span></>} text="Tell us where you are and where you want to be. We'll reply within one business day with next steps." />
      <section className="container-x grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-4">
          {items.map((it, i) => (
            <Reveal key={it.label} delay={i * 0.06}>
              <div id={it.id} className="glass flex scroll-mt-28 gap-4 p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-500/15 text-brand-400"><Icon name={it.icon} className="h-5 w-5" /></span>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/40">{it.label}</p>
                  {it.href ? <a href={it.href} className="mt-1 block text-white hover:text-brand-300">{it.value}</a> : <p className="mt-1 text-white">{it.value}</p>}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1}><ContactForm /></Reveal>
      </section>
      <section className="container-x mt-10">
        <PartnerCard />
      </section>
      <section className="container-x mt-28 grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading eyebrow="FAQ" title={<>Before you <span className="text-gradient">get in touch.</span></>} />
        <div className="space-y-3">
          {contactFaq.map((f) => (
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
      <JsonLd data={[ldSiteGraph(), ldBreadcrumbs([["Contact", "/contact/"]]), ldWebPage({ type: "ContactPage", name: `Contact ${site.name}`, path: "/contact/" }), ldFaq(contactFaq)]} />
    </>
  );
}
