// Share images (Open Graph / Twitter). Every page gets its own 1200x630 PNG, drawn at build time
// by scripts/og/generate.ts from the list below. pageMeta() points each page at its image.
import type { AnyIcon } from "@/components/Icon";
import { services, getService } from "./services";
import { posts } from "./content";
import { chapters } from "./portfolio";
import { roles } from "./careers";
import { caseStudies } from "./caseStudies";

export type OgPage = {
  path: string; // page URL path, e.g. "/services/seo-services/"
  kicker: string; // small pill above the headline
  title: string; // big headline
  accentWords?: number; // how many of the last headline words are orange
  sub?: string; // one line under the headline
  icon: AnyIcon; // line icon in the orb
};

/** "/" -> "/og/home.png", "/services/seo-services/" -> "/og/services/seo-services.png" */
export function ogImagePath(path: string) {
  const clean = path.replace(/^\/+|\/+$/g, "");
  return `/og/${clean || "home"}.png`;
}

const blogIcon = (category: string): AnyIcon => {
  const c = category.toLowerCase();
  if (c.includes("seo")) return "search";
  if (c.includes("advert")) return "target";
  if (c.includes("social")) return "megaphone";
  if (c.includes("brand")) return "pen";
  if (c.includes("ebook")) return "book";
  if (c.includes("app")) return "phone";
  if (c.includes("web")) return "code";
  if (c.includes("software")) return "cpu";
  if (c.includes("ai")) return "bot";
  if (c.includes("commerce")) return "cart";
  if (c.includes("amazon") || c.includes("marketplace")) return "store";
  return "spark";
};

const chapterIcon: Record<(typeof chapters)[number]["model"], AnyIcon> = {
  browser: "code",
  boxes: "store",
  stack: "cart",
  phone: "megaphone",
  chart: "search",
  prism: "pen",
};

const longDate = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export function ogPages(): OgPage[] {
  return [
    {
      path: "/",
      kicker: "Web · Apps · Software · Marketing · Branding",
      title: "We grow your business, not your expenses.",
      accentWords: 3,
      sub: "Your full-service digital agency, serving brands worldwide.",
      icon: "spark",
    },
    {
      path: "/services/",
      kicker: "Our services",
      title: "Everything digital, under one roof.",
      accentWords: 3,
      sub: "Websites, apps, software, AI, marketing, branding, ebooks and e-commerce.",
      icon: "cpu",
    },
    ...services.map((s) => ({
      path: `/services/${s.slug}/`,
      kicker: `Service · ${s.category}`,
      title: s.title,
      accentWords: 1,
      sub: s.headline,
      icon: s.icon,
    })),
    {
      path: "/portfolio/",
      kicker: "Portfolio",
      title: "Work that moves the numbers.",
      accentWords: 2,
      sub: "Websites, stores, apps, campaigns and brands we have built.",
      icon: "target",
    },
    ...chapters.map((c) => ({
      path: `/portfolio/${c.slug}/`,
      kicker: `Portfolio · ${c.code}`,
      title: c.title,
      accentWords: 1,
      sub: c.tagline,
      icon: chapterIcon[c.model],
    })),
    ...caseStudies.map((c) => ({
      path: `/case-studies/${c.slug}/`,
      kicker: "Case study",
      title: c.client,
      sub: c.title.split(": ").slice(1).join(": "),
      icon: chapterIcon[chapters.find((ch) => ch.slug === c.chapters[0])?.model ?? "browser"],
    })),
    {
      path: "/blog/",
      kicker: "Blog",
      title: "Guides to grow your business online.",
      accentWords: 2,
      sub: "Web, apps, AI, SEO, ads, branding, ebooks and e-commerce.",
      icon: "book",
    },
    ...posts.map((p) => {
      const svc = p.services?.map(getService).find(Boolean);
      return {
        path: `/blog/${p.slug}/`,
        kicker: `Blog · ${p.category}`,
        title: p.title,
        sub: `${p.readMins} min read · ${longDate(p.date)}`,
        icon: svc?.icon ?? blogIcon(p.category),
      };
    }),
    {
      path: "/about/",
      kicker: "About us",
      title: "One team for everything digital.",
      accentWords: 2,
      sub: "Strategy, design, development and growth for brands worldwide.",
      icon: "spark",
    },
    {
      path: "/contact/",
      kicker: "Contact",
      title: "Let's build what's next.",
      accentWords: 2,
      sub: "Free quote within one business day: info@esellerzone.com",
      icon: "chat",
    },
    {
      path: "/careers/",
      kicker: "Careers · We're hiring",
      title: "Don't just find a job. Join the crew.",
      accentWords: 3,
      sub: `Now hiring in ${roles.filter((r) => r.hiring).map((r) => r.title).join(", ").replace(/, ([^,]*)$/, " and $1")}. Freshers welcome.`,
      icon: "spark",
    },
    ...roles.map((r) => ({
      path: `/careers/${r.slug}/`,
      kicker: r.hiring ? "Careers · Now hiring" : "Careers · Future openings",
      title: r.title,
      accentWords: 1,
      sub: `${r.modes.join(" · ")}${r.freshers ? " · Freshers welcome" : ""}`,
      icon: r.icon,
    })),
    {
      path: "/terms/",
      kicker: "Legal",
      title: "Terms & Privacy Policy",
      accentWords: 2,
      sub: "How we quote, deliver and protect your details.",
      icon: "check",
    },
  ];
}
