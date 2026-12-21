import { HomePage } from "@/components/HomePage";
import { pageMeta, JsonLd, ldFaq, ldSiteGraph } from "@/lib/seo";
import { faqs } from "@/lib/content";

export const metadata = pageMeta({
  title: "Digital Agency: Web, Apps, E-Commerce, SEO | eSeller Zone",
  absoluteTitle: true,
  description:
    "Full-service digital agency for US, UK and global brands: websites, mobile apps, Shopify stores, Amazon management, SEO, ads, branding and ebooks.",
  path: "/",
});

// Main home page: the 3D planet stays behind the whole page (Option 2).
// Set NEXT_PUBLIC_HOME_VARIANT=classic to switch back to Option 1. Option 1 also lives at /v1/.
const variant = process.env.NEXT_PUBLIC_HOME_VARIANT === "classic" ? "classic" : "cosmic";

export default function Home() {
  return (
    <>
      <HomePage variant={variant} />
      <JsonLd data={[ldSiteGraph(), ldFaq(faqs)]} />
    </>
  );
}
