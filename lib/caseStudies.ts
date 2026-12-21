// Full case studies, each with its own page at /case-studies/<slug>/.
// Portfolio projects link here through `caseStudy` in lib/portfolio.ts.
// Only facts the client's live sites show or the team confirmed. Add `results` only with real numbers from the team.

export type CaseSection = { h: string; p?: string; list?: string[]; image?: string; imageAlt?: string; link?: string };

export type CaseStudy = {
  slug: string;
  client: string;
  title: string;
  description: string; // meta description, max ~160 chars
  summary: string; // hero text
  location: string;
  industry: string;
  chapters: string[]; // portfolio chapter slugs this work belongs to
  services: string[];
  sites: { label: string; url: string }[];
  channels?: { label: string; url: string }[]; // marketplace stores and social profiles we run
  highlights: string[]; // 3 short points for the portfolio teaser
  image: string;
  challenge: string[];
  approach: string; // intro to the "what we did" sections
  sections: CaseSection[];
  deliverables: string[];
  results?: string[];
  updated: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "misconi-usa",
    client: "Misconi USA",
    title: "Misconi USA: Four Websites, One Business Readiness Ecosystem",
    description: "How we built the complete digital ecosystem for Misconi USA's enterprise supply chain business: 4 connected sites for readiness, sourcing and suppliers.",
    summary:
      "Misconi USA, The Readiness Company, is building an enterprise-scale supply chain business that helps American companies get ready for contracts, suppliers and growth. We delivered the complete digital ecosystem behind it: four connected websites, so every visitor lands in the right place and moves naturally to the next step. The partnership continues into 2027 as the business grows.",
    location: "Knoxville, Tennessee, USA",
    industry: "Supply chain and business readiness",
    chapters: ["web-design-development"],
    services: ["Website design & development", "Multi-site architecture", "UX & user journeys", "Assessment and checkout flow", "Brand-consistent design"],
    sites: [
      { label: "misconiusa.com", url: "https://www.misconiusa.com/" },
      { label: "getyourbusinessscore.com", url: "https://www.getyourbusinessscore.com/" },
      { label: "misconiusainc.com", url: "https://www.misconiusainc.com/" },
      { label: "misconiusadistribution.com", url: "https://www.misconiusadistribution.com/" },
    ],
    image: "/portfolio/misconi-usa.webp",
    highlights: [
      "Complete digital ecosystem for an enterprise-scale supply chain business",
      "4 connected sites: brand hub, readiness score, catalogue and supplier network",
      "Ongoing partnership, expanding further in 2027",
    ],
    challenge: [
      "Misconi USA runs three different offers under one parent brand. Business owners come to check how ready they are, suppliers come to be represented to buyers, and buyers come for products, consulting and sourcing. Each audience needs its own site and its own path.",
      "At the same time the brand needed to feel like one standard everywhere. A visitor who takes the readiness assessment should understand how it connects to supplier representation and to the wider catalogue, without getting lost between four domains.",
    ],
    approach:
      "We planned the four sites as one ecosystem with a clear order of steps: measure first, then get represented, then grow with the full catalogue. Each site has a single job, and all of them share the same visual language and cross-link to each other.",
    sections: [
      {
        h: "Misconi USA: the parent brand hub",
        p: "The hub explains the readiness standard and lays out the ecosystem as a simple step path, with separate journeys for businesses and for partners. Its main call to action sends visitors to their business score.",
        list: ["Ecosystem overview: three platforms, one standard of readiness", "Step-by-step path from first score to real opportunity", "Dedicated sections for businesses and partners"],
        image: "/portfolio/misconi-usa.webp",
        imageAlt: "Misconi USA home page showing the business readiness hero and ecosystem steps",
        link: "https://www.misconiusa.com/",
      },
      {
        h: "GYBS: Get Your Business Score",
        p: "Step 1 of the ecosystem. Business owners take a readiness assessment of about ten minutes and get a preliminary score, then move into a guided journey that turns the score into paid readiness work.",
        list: [
          "Assessment-first landing page with a sample score gauge",
          "Eight-step journey: assessment, preliminary score, consultation opt-in, consultation, decision, checkout link, payment and service",
          "Three packages: Foundation, Capability and Optimization",
        ],
        image: "/portfolio/gybs.webp",
        imageAlt: "Get Your Business Score home page with the readiness assessment call to action and score gauge",
        link: "https://www.getyourbusinessscore.com/",
      },
      {
        h: "Misconi USA Inc.: products, services and programmes",
        p: "The commercial catalogue of the group, for buyers and businesses that want help building better systems.",
        list: [
          "Products, consulting and services, sourcing and distribution",
          "Fulfilment Partner Network, supplier sign-up and buyer inquiry paths",
          "90-Day Business Readiness Challenge and Readiness Certificate Program",
          "Blog and founder message",
        ],
        image: "/portfolio/misconi-inc.webp",
        imageAlt: "Misconi USA Inc home page with product, services and readiness certification navigation",
        link: "https://www.misconiusainc.com/",
      },
      {
        h: "Misconi USA Distribution: the supplier network",
        p: "Step 2 of the ecosystem. A directory of vetted, readiness-approved suppliers that Misconi USA represents to buyers.",
        list: [
          "Supplier categories from packaging and industrial to food and beverage, logistics, safety and government supply",
          "Three readiness levels: Verified, Documented and Representation-ready",
          "Clear routes back to the score and the catalogue",
        ],
        image: "/portfolio/misconi-distribution.webp",
        imageAlt: "Misconi USA Distribution home page, America's Supplier Representation Network",
        link: "https://www.misconiusadistribution.com/",
      },
    ],
    deliverables: [
      "Information architecture for a four-site ecosystem",
      "Design and development of all four websites",
      "Readiness assessment and score journey with checkout and payment steps",
      "Supplier directory with categories and readiness levels",
      "Shared navy and gold visual language across every site",
      "Cross-linking and calls to action that move visitors between platforms",
      "Ongoing development and support, with more work planned for 2027",
    ],
    updated: "2026-12-21",
  },
  {
    slug: "easy-box-cutter",
    client: "Easy Box Cutter",
    title: "Easy Box Cutter: Running a Safety Tool Brand's Online Business",
    description: "How we run the online business of Easy Box Cutter, a Houston safety box cutter brand: store, catalogue, marketplaces, social media, ads and support.",
    summary:
      "Easy Box Cutter is a registered trademark based in Houston, Texas, that makes and sells safety box cutters to customers across the US. We look after its online business from end to end, from store development and the product catalogue to promotions, marketplaces, social media, ads, customer support and daily operations.",
    location: "Houston, Texas, USA",
    industry: "Safety tools and e-commerce",
    chapters: ["e-commerce-stores"],
    services: ["Store development", "Catalogue & merchandising", "Promotions & offers", "Marketplace management", "Social media", "Paid ads", "Customer support", "Operations"],
    sites: [{ label: "easyboxcutter.com", url: "https://www.easyboxcutter.com/" }],
    channels: [
      { label: "eBay store", url: "https://www.ebay.com/str/frozentreat" },
      { label: "Instagram", url: "https://www.instagram.com/easyboxcutter/" },
      { label: "Facebook", url: "https://www.facebook.com/easyboxcutter" },
    ],
    image: "/portfolio/easyboxcutter.webp",
    highlights: [
      "The whole online business, run A to Z by our team",
      "Online store, eBay store, Instagram and Facebook",
      "Ads, customer support and daily operations",
    ],
    challenge: [
      "Easy Box Cutter sells to very different buyers: warehouses and retailers that need commercial cutters in bulk, households that want a safe everyday tool, and food businesses that need food-grade models and blades. Each group should find the right cutter in a few clicks.",
      "As a manufacturer and authorised dealer, the brand also needed one partner to keep the whole online side running every day, instead of separate freelancers for the store, the listings and social media.",
    ],
    approach:
      "We act as the brand's online business team. The store is the base, and everything else (offers, marketplace listings and social content) is run around the same catalogue so prices, products and messages stay consistent everywhere.",
    sections: [
      {
        h: "An online store organised the way customers buy",
        p: "The store groups the range by use, so buyers go straight to what fits them.",
        list: [
          "Commercial Grade, Residential Grade, Food Grade, Accessories and Combos collections",
          "Category search and featured and must-have product sections on the home page",
          "Blog guides such as how to use a box cutter and box cutter shapes and styles",
        ],
        image: "/portfolio/easyboxcutter.webp",
        imageAlt: "Easy Box Cutter online store home page with product categories and a blade pack offer banner",
        link: "https://www.easyboxcutter.com/",
      },
      {
        h: "Offers that lift order value",
        p: "Promotions are built into the store instead of being added as an afterthought.",
        list: [
          "Bundles such as two EasyCut 2000N cutters with a free 10-pack of blades",
          "A dedicated Offers & Promotions section and a sitewide offer bar",
          "Free shipping above a set order value, plus secure checkout and fast shipping messages",
        ],
      },
      {
        h: "Marketing, support and daily operations",
        p: "Beyond the website, we run the rest of the online business so the owner can focus on product and supply.",
        list: ["Marketplace channel management", "Social media content and community", "Paid advertising campaigns", "Customer service for orders and product questions", "Catalogue, pricing and promotion updates across every channel"],
      },
    ],
    deliverables: [
      "Online store with collections by customer type",
      "Product catalogue, including food-grade versions and blades",
      "Bundle offers, promotions and free-shipping threshold",
      "Blog content for product education",
      "Marketplace management",
      "Social media management",
      "Paid ads management",
      "Customer support and day-to-day operations",
    ],
    updated: "2026-12-21",
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
