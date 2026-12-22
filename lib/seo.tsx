// SEO helpers: one place for page metadata (title, description, canonical, Open Graph, Twitter)
// and schema.org structured data (JSON-LD). Pages call pageMeta() and the ld* builders.
import type { Metadata } from "next";
import { site } from "./site";
import { services, type Service } from "./services";
import type { Post } from "./content";
import { ogImagePath } from "./og";
import { datePosted, CAMPAIGN, type Role } from "./careers";

const D = site.domain;
export const abs = (path = "/") => `${D}${path.startsWith("/") ? path : `/${path}`}`;

/**
 * Preview builds should not be indexed: GitHub Pages (has a base path), Vercel previews,
 * or anything built with NEXT_PUBLIC_NOINDEX=1. Production on esellerzone.com is indexed.
 */
export const isPreviewBuild =
  !!process.env.NEXT_PUBLIC_BASE_PATH ||
  process.env.NEXT_PUBLIC_NOINDEX === "1" ||
  (!!process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production");

export const defaultOgImage = {
  url: "/og/default.png",
  width: 1200,
  height: 630,
  alt: `${site.name}: full-service digital agency`,
};

/** This page's own share image (drawn at build time by scripts/og/generate.ts). */
export const pageOgImage = (path: string, alt: string) => ({ url: ogImagePath(path), width: 1200, height: 630, alt });

type MetaInput = {
  title: string;
  description: string;
  path: string; // e.g. "/services/seo-services/"
  absoluteTitle?: boolean; // true = don't append " | eSeller Zone"
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  noindex?: boolean;
};

/** Full metadata for a page. Child metadata replaces (not merges) openGraph, so every page sets it all. */
export function pageMeta({ title, description, path, absoluteTitle, type = "website", publishedTime, modifiedTime, noindex }: MetaInput): Metadata {
  // Google shows about 60 characters. Long titles (e.g. blog posts) drop the brand suffix instead of being cut off.
  const plain = absoluteTitle || `${title} | ${site.name}`.length > 60;
  const fullTitle = plain ? title : `${title} | ${site.name}`;
  const image = pageOgImage(path, title);
  return {
    title: plain ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      siteName: site.name,
      locale: "en_US",
      title: fullTitle,
      description,
      images: [image],
      ...(type === "article" ? { publishedTime, modifiedTime: modifiedTime ?? publishedTime, authors: [site.name] } : {}),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image.url] },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

/* ----------------------------- Structured data ----------------------------- */

const ids = {
  org: `${D}/#organization`,
  website: `${D}/#website`,
  logo: `${D}/#logo`,
  office: (id: string) => `${D}/#office-${id}`,
};

const postalAddress = (o: (typeof site.offices)[number]) => ({
  "@type": "PostalAddress",
  streetAddress: o.street,
  addressLocality: o.locality,
  addressRegion: o.region,
  postalCode: o.postalCode,
  addressCountry: o.country,
});

const hours = {
  "@type": "OpeningHoursSpecification",
  dayOfWeek: site.openingHours.days,
  opens: site.openingHours.opens,
  closes: site.openingHours.closes,
};

/** Phone in E.164 form (+923333128078) for structured data. */
const e164 = (phone: string) => phone.replace(/[^\d+]/g, "");

const areaServed = site.areaServed.map((c) => ({ "@type": "Country", name: c }));

/** Site-wide graph: the company, the website, and each office as a local business. */
export function ldSiteGraph() {
  const logo = { "@type": "ImageObject", "@id": ids.logo, url: abs("/brand/logo-stacked-light-bg.png"), contentUrl: abs("/brand/logo-stacked-light-bg.png"), caption: site.name };
  const sameAs = site.socials.map((s) => s.href);
  const offices = site.offices.map((o) => ({
    "@type": "ProfessionalService",
    "@id": ids.office(o.id),
    name: o.id === "karachi" ? site.name : `${site.name} (${o.label})`,
    description: site.description,
    url: abs(`/contact/#${o.id}`),
    image: abs(defaultOgImage.url),
    logo: { "@id": ids.logo },
    email: site.email,
    ...(o.phone ? { telephone: e164(o.phone) } : {}),
    address: postalAddress(o),
    openingHoursSpecification: hours,
    priceRange: "$$",
    areaServed,
    parentOrganization: { "@id": ids.org },
  }));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ids.org,
        name: site.name,
        alternateName: ["eSellerZone", "E Seller Zone"],
        url: abs("/"),
        logo: { "@id": ids.logo },
        image: { "@id": ids.logo },
        description: site.description,
        slogan: site.tagline,
        email: site.email,
        address: postalAddress(site.offices[0]),
        department: offices.map((o) => ({ "@id": o["@id"] })),
        contactPoint: [
          ...site.offices.filter((o) => o.phone).map((o) => ({
            "@type": "ContactPoint",
            telephone: e164(o.phone),
            contactType: "sales",
            areaServed: o.country,
            availableLanguage: ["English", "Urdu"],
          })),
          { "@type": "ContactPoint", email: site.email, contactType: "customer support", availableLanguage: ["English", "Urdu"] },
        ],
        areaServed,
        knowsAbout: services.map((s) => s.title),
        foundingDate: site.founded,
        founder: { "@type": "Person", name: site.founder.name, jobTitle: site.founder.title },
        numberOfEmployees: { "@type": "QuantitativeValue", minValue: 11, maxValue: 50 },
        sameAs,
      },
      logo,
      ...offices,
      {
        "@type": "WebSite",
        "@id": ids.website,
        url: abs("/"),
        name: site.name,
        description: site.description,
        inLanguage: "en",
        publisher: { "@id": ids.org },
      },
    ],
  };
}

/** Lightweight graph for every other page: the Organization, logo and WebSite by @id only.
 *  The full company record (offices, contacts, founder) is emitted on home, about and contact. */
export function ldSiteGraphCompact() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": ids.org, name: site.name, url: abs("/"), logo: { "@id": ids.logo } },
      { "@type": "ImageObject", "@id": ids.logo, url: abs("/brand/logo-stacked-light-bg.png"), contentUrl: abs("/brand/logo-stacked-light-bg.png"), caption: site.name },
      { "@type": "WebSite", "@id": ids.website, url: abs("/"), name: site.name, description: site.description, inLanguage: "en", publisher: { "@id": ids.org } },
    ],
  };
}

/** A page node (AboutPage, ContactPage, CollectionPage...) tied into the site graph. */
export function ldWebPage({ type = "WebPage", name, description, path, about }: { type?: string; name: string; description?: string; path: string; about?: string }) {
  const url = abs(path);
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    ...(description ? { description } : {}),
    inLanguage: "en",
    isPartOf: { "@id": ids.website },
    about: { "@id": about ?? ids.org },
    publisher: { "@id": ids.org },
  };
}

/** Breadcrumb trail. Pass [["Services", "/services/"], ["SEO Services", "/services/seo-services/"]]. */
export function ldBreadcrumbs(items: [string, string][]) {
  const all: [string, string][] = [["Home", "/"], ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })),
  };
}

const priceNumber = (p: string) => p.replace(/[^\d.]/g, "");

export function ldService(s: Service) {
  const url = abs(`/services/${s.slug}/`);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: s.seoTitle ?? s.title,
    serviceType: s.title,
    description: s.intro,
    url,
    provider: { "@id": ids.org },
    areaServed,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${s.title} services`,
      itemListElement: s.features.map((f) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: f.title, description: f.text } })),
    },
    ...(s.packages
      ? {
          offers: s.packages.map((p) => ({
            "@type": "Offer",
            name: `${s.title}: ${p.name}`,
            description: p.note,
            url: `${url}#packages`,
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: priceNumber(p.price),
              priceCurrency: "USD",
              ...(p.price.includes("/mo") ? { unitText: "MONTH" } : {}),
              valueAddedTaxIncluded: false,
            },
          })),
        }
      : {}),
  };
}

export function ldServiceList() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${site.name} services`,
    itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.title, url: abs(`/services/${s.slug}/`) })),
  };
}

export function ldPost(p: Post) {
  const url = abs(`/blog/${p.slug}/`);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: p.title,
    description: p.excerpt,
    url,
    mainEntityOfPage: url,
    image: abs(ogImagePath(`/blog/${p.slug}/`)),
    datePublished: p.date,
    dateModified: p.updated ?? p.date,
    articleSection: p.category,
    inLanguage: "en",
    author: { "@type": "Organization", "@id": ids.org, name: site.name, url: abs("/") },
    publisher: { "@id": ids.org },
    isPartOf: { "@id": ids.website },
  };
}

export function ldFaq(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

/** Render one or more JSON-LD objects. `<` is escaped so content can never close the script tag. */
export function JsonLd({ data }: { data: object | object[] }) {
  const list = Array.isArray(data) ? data : [data];
  return (
    <>
      {list.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d).replace(/</g, "\\u003c") }} />
      ))}
    </>
  );
}

/** Google for Jobs: one JobPosting per role page. */
export function ldJob(r: Role) {
  const hq = site.offices[0];
  const html = `<p>${r.about}</p><h3>Responsibilities</h3><ul>${r.responsibilities.map((x) => `<li>${x}</li>`).join("")}</ul><h3>Requirements</h3><ul>${r.requirements.map((x) => `<li>${x}</li>`).join("")}</ul>`;
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: r.designation ?? r.title,
    description: html,
    datePosted: r.validThrough ? CAMPAIGN.datePosted : datePosted,
    ...(r.validThrough ? { validThrough: r.validThrough } : {}),
    employmentType: r.type === "Full-time" ? "FULL_TIME" : r.type.toUpperCase().replace(/[^A-Z]+/g, "_"),
    hiringOrganization: { "@type": "Organization", "@id": ids.org, name: site.name, sameAs: site.domain, logo: abs("/brand/icon-192.png") },
    jobLocation: { "@type": "Place", address: postalAddress(hq) },
    ...(r.freshers ? {} : { experienceRequirements: { "@type": "OccupationalExperienceRequirements", monthsOfExperience: 24 } }),
    directApply: true,
    url: abs(`/careers/${r.slug}/`),
  };
}
