import type { Metadata } from "next";
import { PageHero } from "@/components/Sections";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Terms & Privacy Policy",
  description: `Terms of use and privacy policy for ${site.name}: how we quote and deliver work, who owns what, what data we collect and how we look after it.`,
  path: "/terms/",
});

// TODO(owner): have these reviewed by your legal advisor before launch.
const updated = "December 21, 2026";

const sections: { h: string; p?: string; list?: string[] }[] = [
  { h: "About these terms", p: `These terms and this privacy policy apply to ${site.domain.replace("https://", "")} and to enquiries you send us through it. By using the website you agree to them. If you don't agree, please don't use the site.` },
  { h: "Use of this website", list: ["Content on this site is for general information and may change without notice.", "Guides and articles are not legal, tax or financial advice. Check platform rules and get professional advice for your situation.", "Don't misuse the site, for example by trying to break its security, sending spam through our forms or copying content in bulk."] },
  { h: "Services, quotes and payment", list: ["Package prices on the site are starting points. Final scope, timelines and fees are agreed in writing before any work begins.", "Websites, stores, apps, software, AI automation, branding and ebook projects are one-time fees. SEO, paid advertising, social media and marketplace management are billed monthly.", "Advertising spend and third-party costs, such as platform subscriptions, apps, domains and hosting, are paid by the client unless agreed otherwise.", "Payment terms, revisions and cancellation terms are set out in each project agreement."] },
  { h: "Intellectual property", p: "Unless agreed otherwise in a project agreement, all content, logos and designs on this website belong to eSeller Zone. Work we create for a client transfers to that client once it has been paid for in full. We may show completed work in our portfolio unless the client asks us not to." },
  { h: "Third-party platforms", p: "Many of our services involve platforms we don't control, such as Amazon, Walmart, Shopify, Google, Meta and app stores. Their rules, fees and decisions can change at any time, and we can't guarantee rankings, approvals, account outcomes or sales." },
  { h: "Limitation of liability", p: "We take care to keep this website accurate, but we don't guarantee that it is complete, current or always available. To the extent the law allows, we are not liable for losses arising from use of the website. Liability for client work is set out in the relevant project agreement." },
  { h: "What personal data we collect", list: ["Contact and package forms: your name, email address, phone or WhatsApp number if you give it, the service you're interested in and your message.", "Job applications: the details you enter in the application form and the CV you upload.", "Emails you send us and our replies.", "Website usage data: pages viewed, device and browser type, approximate location and how you arrived, collected through Google Analytics cookies."] },
  { h: "How we use your data", list: ["To reply to your enquiry, prepare quotes and deliver the services you ask for.", "To assess job applications for the role you applied for.", "To understand how the website is used and improve it.", "To meet legal, tax and accounting obligations.", "We do not sell your personal data, and we don't use it for unrelated marketing without your permission."] },
  { h: "Who we share it with", list: ["Our website host, Vercel, which runs the site and the form handling.", "Our email provider, which delivers form submissions to our inbox.", "Google Analytics, which processes website usage data.", "Our US partner company, Zenvyra Digital, where it helps deliver your project.", "Authorities, if the law requires it."] },
  { h: "How long we keep it", p: "We keep enquiries and project records for as long as we need them to work with you and to meet legal and accounting requirements. Job applications are kept for up to 12 months so we can consider you for future roles, unless you ask us to delete them sooner." },
  { h: "Cookies", p: "We use Google Analytics cookies to measure visits and see which pages are useful. They don't identify you by name. You can block or delete cookies in your browser settings, and the site will still work." },
  { h: "Your rights", p: `Depending on where you live, you may have the right to access, correct or delete the personal data we hold about you, to object to how we use it or to ask for a copy. To make a request, email ${site.email}. We'll reply within one month.` },
  { h: "Security", p: "The website is served over HTTPS, and form submissions are sent over encrypted connections. Access to enquiries and applications is limited to the people who need it." },
  { h: "Changes and contact", p: `We may update these terms and this policy from time to time; the date below shows the latest version. Questions about these terms or your data? Email ${site.email}.` },
];

export default function Terms() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms & privacy" text="How we work, what we collect when you contact us and how we look after it, in plain language." />
      <section className="container-x max-w-3xl prose-ez">
        {sections.map((s) => (
          <div key={s.h}>
            <h2>{s.h}</h2>
            {s.p && <p>{s.p}</p>}
            {s.list && <ul>{s.list.map((x) => <li key={x}>{x}</li>)}</ul>}
          </div>
        ))}
        <p className="text-sm text-white/50">Last updated: {updated}</p>
      </section>
    </>
  );
}
