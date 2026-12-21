import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { posts } from "@/lib/content";
import { chapters } from "@/lib/portfolio";
import { roles } from "@/lib/careers";
import { caseStudies } from "@/lib/caseStudies";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = ["", "/services/", "/about/", "/portfolio/", "/blog/", "/careers/", "/contact/", "/terms/"].map((p) => ({ url: `${site.domain}${p || "/"}` }));
  return [
    ...base,
    ...services.map((s) => ({ url: `${site.domain}/services/${s.slug}/` })),
    ...chapters.filter((c) => c.projects.length > 0).map((c) => ({ url: `${site.domain}/portfolio/${c.slug}/` })),
    ...caseStudies.map((c) => ({ url: `${site.domain}/case-studies/${c.slug}/`, lastModified: c.updated })),
    ...roles.map((r) => ({ url: `${site.domain}/careers/${r.slug}/` })),
    ...posts.map((p) => ({ url: `${site.domain}/blog/${p.slug}/`, lastModified: p.updated ?? p.date })),
  ];
}
