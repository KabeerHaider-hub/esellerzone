// Writes public/llms.txt: a plain-text map of the site for AI assistants (llmstxt.org).
// Runs before `next build`, so new services and blog posts appear automatically.
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { site } from "../../lib/site";
import { services } from "../../lib/services";
import { posts } from "../../lib/content";
import { caseStudies } from "../../lib/caseStudies";

const D = site.domain;
const lines = [
  `# ${site.name}`,
  "",
  `> ${site.name} is a full-service digital agency for US, UK and global brands: website design and development, mobile apps, custom software, AI automation, e-commerce stores, marketplace management, SEO, paid advertising, social media marketing, branding, and ebook writing and publishing.`,
  "",
  `Contact: ${site.email} | ${D}/contact/`,
  `US partner company: ${site.partner.name} (${site.partner.url})`,
  "",
  "## Services",
  ...services.map((s) => `- [${s.title}](${D}/services/${s.slug}/): ${s.short}`),
  "",
  "## Company",
  `- [About](${D}/about/)`,
  `- [Portfolio](${D}/portfolio/)`,
  `- [Careers](${D}/careers/)`,
  `- [Contact](${D}/contact/)`,
  "",
  "## Case studies",
  ...caseStudies.map((c) => `- [${c.title}](${D}/case-studies/${c.slug}/): ${c.description}`),
  "",
  "## Guides",
  ...posts.map((p) => `- [${p.title}](${D}/blog/${p.slug}/): ${p.excerpt}`),
  "",
];
writeFileSync(join(__dirname, "..", "..", "public", "llms.txt"), lines.join("\n"));
console.log(`llms.txt: ${services.length} services, ${posts.length} posts`);
