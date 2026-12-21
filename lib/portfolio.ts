// Portfolio chapters. Each one is a "station" in the 3D journey on /portfolio/
// and has its own detail page at /portfolio/<slug>/.
// Add real projects to each chapter's `projects` list as the team sends them. Empty chapters stay noindex.

export type Project = {
  name: string;
  client?: string;
  summary: string;
  tags: string[];
  link?: string;
  results?: string[];
  image?: string; // path under /public, e.g. "/portfolio/acme-home.jpg"
  caseStudy?: string; // slug in lib/caseStudies.ts
  channels?: { label: string; url: string }[]; // marketplace stores and social profiles
};

export type Chapter = {
  slug: string;
  code: string; // short label shown on the HUD
  title: string;
  tagline: string;
  intro: string;
  model: "browser" | "boxes" | "phone" | "prism" | "chart" | "stack";
  services: string[];
  projects: Project[];
};

export const chapters: Chapter[] = [
  {
    slug: "web-design-development",
    code: "WEB",
    title: "Website Design & Development",
    tagline: "Fast, beautiful sites engineered to convert.",
    intro:
      "Custom websites, landing pages and web apps built on modern stacks like Next.js, React and WordPress, designed around how your customers buy.",
    model: "browser",
    services: ["UI/UX design", "Next.js & React builds", "WordPress & CMS", "Landing pages", "Speed & Core Web Vitals", "Care plans"],
    projects: [
      {
        name: "Misconi USA ecosystem",
        client: "Misconi USA · Knoxville, Tennessee",
        summary: "Four connected websites for a US business readiness company: the brand hub, the Get Your Business Score assessment platform, the Misconi USA Inc. catalogue and a supplier representation network.",
        tags: ["Web design", "Development", "Multi-site", "Assessment flow"],
        link: "https://www.misconiusa.com/",
        image: "/portfolio/misconi-usa.webp",
        caseStudy: "misconi-usa",
      },
      {
        name: "FarMac Inc Group",
        client: "FarMac Inc · Agricultural machinery exporter",
        summary: "Website for a global exporter of agricultural machinery: Massey Ferguson and New Holland tractor series, farm, material handling and lifting equipment, spare parts and a blog.",
        tags: ["Web design", "Development", "Product catalogue", "Multilingual"],
        link: "https://farmac-inc.com/",
        image: "/portfolio/farmac.webp",
      },
      {
        name: "Waleed Peerzada",
        client: "Waleed Peerzada · Bespoke tailor",
        summary: "Online store for a luxury bespoke tailoring label, with men's and women's collections, party wear, a wish list and a newsletter sign-up.",
        tags: ["Web design", "E-commerce", "Fashion"],
        link: "https://waleedpeerzada.com/",
        image: "/portfolio/waleedpeerzada.webp",
      },
      {
        name: "Haysar",
        client: "Haysar · United Kingdom",
        summary: "Online store for a UK seller of premium compatible toner and ink cartridges for Brother, Canon and other popular printers, with bestseller and new-in collections, plus its Amazon UK and eBay UK stores.",
        tags: ["E-commerce store", "Amazon UK", "eBay UK"],
        link: "https://haysar.co.uk/",
        channels: [
          { label: "Amazon UK store", url: "https://www.amazon.co.uk/stores/HAYSARCOMMERCELTD/page/C1B3800E-DA2C-4E76-BADF-8EE876319B67" },
          { label: "eBay UK store", url: "https://www.ebay.co.uk/str/haysar" },
        ],
        image: "/portfolio/haysar.webp",
      },
    ],
  },
  {
    slug: "marketplace-management",
    code: "MKT",
    title: "Marketplace Management",
    tagline: "Amazon, Walmart, eBay and TikTok Shop, run end to end.",
    intro:
      "Account setup, listings, sourcing, advertising and daily operations across the marketplaces your customers already shop on.",
    model: "boxes",
    services: ["Account setup", "Listing optimisation & A+", "Product research & sourcing", "Marketplace PPC", "Inventory & account health", "Private label, wholesale, dropship"],
    projects: [],
  },
  {
    slug: "e-commerce-stores",
    code: "COM",
    title: "E-Commerce Stores",
    tagline: "Online stores we build and run, A to Z.",
    intro: "Storefronts, checkout, payments, inventory and automation wired together so your store runs smoothly at any scale.",
    model: "stack",
    services: ["Shopify builds", "Custom stores", "Payments & checkout", "Inventory & orders", "Automation & reporting"],
    projects: [
      {
        name: "Easy Box Cutter",
        client: "Easy Box Cutter · Houston, Texas",
        summary: "We run the online business of a safety box cutter brand: an online store organised by commercial, residential and food-grade use, bundle offers, marketplaces and social media.",
        tags: ["E-commerce store", "Promotions", "Marketplaces", "Social media"],
        link: "https://www.easyboxcutter.com/",
        image: "/portfolio/easyboxcutter.webp",
        caseStudy: "easy-box-cutter",
      },
      {
        name: "The Club Price",
        client: "The Club Price · Houston, Texas",
        summary: "Online candy store shipping across the USA, with Mexican candy, sour and spicy treats, chocolate, bulk candy and build-your-own candy boxes. Development, social media, ads, customer support and operations, managed A to Z.",
        tags: ["E-commerce", "Social media", "Ads", "Customer support", "Operations"],
        link: "https://theclubprice.com/",
        image: "/portfolio/theclubprice.webp",
      },
      {
        name: "Agrishield Animal Health",
        client: "Agrishield · United States",
        summary: "Online store for a dedicated distributor of animal health products for progressive dairy farms, built around Posilac for herd productivity. Development, social media, ads, customer support and operations, managed A to Z.",
        tags: ["E-commerce", "Social media", "Ads", "Customer support", "Operations"],
        link: "https://agrishieldus.com/",
        image: "/portfolio/agrishield.webp",
      },
      {
        name: "Texas Jasmine",
        client: "Texas Jasmine Wholesale · Houston, Texas",
        summary: "B2B wholesale ordering for a distributor with 7,000+ items from 1,000+ brands, serving convenience stores, delis, markets and more, with account sign-up, weekly promotions and delivery routes. Development, social media, ads, customer support and operations, managed A to Z.",
        tags: ["B2B e-commerce", "Social media", "Ads", "Customer support", "Operations"],
        link: "https://www.texasjasmine.com/",
        image: "/portfolio/texasjasmine.webp",
      },
    ],
  },
  {
    slug: "social-media",
    code: "SOC",
    title: "Social Media Marketing",
    tagline: "Content and community that turns followers into customers.",
    intro: "Strategy, content, publishing and community management across Instagram, Facebook, TikTok and LinkedIn.",
    model: "phone",
    services: ["Platform strategy", "Content creation", "Reels & short video", "Community management", "Reporting"],
    projects: [],
  },
  {
    slug: "seo-paid-ads",
    code: "ADS",
    title: "SEO & Paid Ads",
    tagline: "Traffic, leads and sales you can measure.",
    intro: "Technical and content SEO plus Google, Meta and marketplace ad campaigns, tuned every week for return on spend.",
    model: "chart",
    services: ["SEO audits & strategy", "Content & link building", "Google Ads", "Meta Ads", "Tracking & reporting"],
    projects: [],
  },
  {
    slug: "branding-creative",
    code: "BRD",
    title: "Branding & Creative",
    tagline: "Identities people remember.",
    intro: "Logos, brand systems, packaging, social creatives and motion that make your brand recognisable everywhere.",
    model: "prism",
    services: ["Logo & identity", "Brand guidelines", "Packaging", "Social creatives", "Motion & video"],
    projects: [],
  },
];

export const getChapter = (slug: string) => chapters.find((c) => c.slug === slug);
