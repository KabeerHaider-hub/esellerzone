// Careers: departments shown on /careers/ and /careers/<slug>/. Edit this file to add, remove or change a role.
// Applications from the form go to /api/careers/ (app/api/careers/route.ts), which emails them with the CV to info@.
import type { AnyIcon } from "@/components/Icon";

export type WorkMode = "On-site" | "Hybrid" | "Remote";

export type Role = {
  slug: string;
  code: string; // short code printed on the boarding pass, e.g. "WEB-03"
  title: string; // the department name shown on the card
  hiring: boolean; // true = hiring now (highlighted); false = not hiring, applications kept for future openings
  icon: AnyIcon;
  modes: WorkMode[];
  /** Minimum years of experience; shorter experience levels are greyed out in the form. */
  minYears?: number;
  type: string; // employment type shown on the card
  shift: string; // working hours shown on the card and role page
  freshers: boolean; // true = people with no experience can apply
  experience: string; // e.g. "0 to 3 years"
  hook: string; // one line on the card
  about: string; // paragraph on the role page
  responsibilities: string[];
  requirements: string[];
  niceToHave: string[];
  tools: string[];
  designation?: string; // specific job title shown under the department during a hiring campaign
  applyBy?: string; // last day to apply, shown on the card, e.g. "10 January 2027"
  validThrough?: string; // ISO date-time for Google's JobPosting
};

export const datePosted = "2026-12-18";

// Working hours. Most roles use the night shift; a role can set its own `shift`.
export const SHIFT_NIGHT = "Night shift";
export const SHIFT_MARKETPLACE = "Evening shift";
export const workModes: WorkMode[] = ["On-site", "Hybrid", "Remote"];

const ALL: WorkMode[] = ["On-site", "Hybrid", "Remote"];

export const baseRoles: Role[] = [
  {
    slug: "sales",
    code: "SLS-01",
    title: "Sales",
    hiring: true,
    icon: "target",
    modes: ALL,
    type: "Full-time",
    shift: SHIFT_NIGHT,
    freshers: true,
    experience: "Freshers to 3+ years",
    hook: "Open doors with brands in the US, UK and worldwide, and turn conversations into long-term clients.",
    about:
      "You'll be the first voice many of our clients hear. You'll find and qualify leads, run discovery calls, understand what a business really needs, and match it to the right mix of our services, from websites and apps to marketing and branding. You'll work closely with our strategists, so you'll never pitch alone.",
    responsibilities: [
      "Find and reach out to new leads through LinkedIn, email, marketplaces and referrals",
      "Run discovery calls and understand each client's goals, budget and timeline",
      "Prepare proposals and quotes with the delivery team",
      "Follow up consistently and keep the CRM clean and up to date",
      "Hit monthly targets and share what you learn from the market",
    ],
    requirements: [
      "Fluent, confident spoken and written English",
      "Comfortable on calls with international clients",
      "Organised, persistent and good at follow-up",
      "Curious about digital services and how businesses grow online",
    ],
    niceToHave: ["Experience selling agency, IT or software services", "Upwork, Fiverr or LinkedIn Sales Navigator experience"],
    tools: ["LinkedIn", "CRM", "Google Workspace", "Zoom"],
  },
  {
    slug: "marketing",
    code: "MKT-02",
    title: "Marketing",
    hiring: true,
    icon: "search",
    modes: ALL,
    type: "Full-time",
    shift: SHIFT_NIGHT,
    freshers: true,
    experience: "Freshers to 3+ years",
    hook: "Run Meta, Google and TikTok campaigns where every dollar has to earn its place.",
    about:
      "You'll plan, launch and optimise paid campaigns across Meta, Google and TikTok. You'll test audiences and creatives, read the data, and keep cost per result moving in the right direction. Freshers who have run even small campaigns of their own are welcome.",
    responsibilities: [
      "Set up and manage campaigns on Meta, Google and TikTok Ads",
      "Research keywords and audiences and plan budgets",
      "A/B test creatives and copy with the design and content teams",
      "Track conversions and report ROAS, CPA and CTR clearly",
      "Spot wasted spend and fix it fast",
    ],
    requirements: [
      "Hands-on knowledge of Meta Ads Manager or Google Ads",
      "Comfortable with numbers, spreadsheets and analytics",
      "Analytical, curious and detail-oriented",
      "Good written English",
    ],
    niceToHave: ["Google Ads or Meta certification", "GA4 and Google Tag Manager experience"],
    tools: ["Meta Ads Manager", "Google Ads", "GA4", "TikTok Ads"],
  },
  {
    slug: "marketplace",
    code: "MKP-03",
    title: "Marketplace",
    hiring: true,
    icon: "store",
    modes: ALL,
    type: "Full-time",
    shift: SHIFT_MARKETPLACE,
    freshers: true,
    experience: "Freshers to 3+ years",
    hook: "Manage stores and listings on Amazon, Walmart, eBay, Etsy, TikTok Shop and Shopify.",
    about:
      "You'll help online sellers grow. You'll create and optimise listings, manage inventory and orders, handle account health, and work with the ads team on sponsored campaigns. You'll learn how the biggest marketplaces work from the inside.",
    responsibilities: [
      "Create and optimise product listings, titles, bullets and A+ content",
      "Manage inventory, orders, pricing and account health",
      "Do product and keyword research",
      "Support Amazon PPC and other marketplace ads",
      "Report on sales and suggest ways to grow",
    ],
    requirements: [
      "Knowledge of at least one of Amazon, Walmart, eBay, Etsy, TikTok Shop or Shopify",
      "Good written English for listings and seller support",
      "Organised and comfortable with spreadsheets",
      "Eager to learn fast-changing marketplace rules",
    ],
    niceToHave: ["Amazon PPC experience", "Helium 10 or Jungle Scout"],
    tools: ["Seller Central", "Shopify", "Helium 10", "Google Sheets"],
  },
  {
    slug: "social-media-management",
    code: "SMM-04",
    title: "Social Media Management",
    hiring: false,
    icon: "megaphone",
    modes: ALL,
    type: "Full-time",
    shift: SHIFT_NIGHT,
    freshers: true,
    experience: "Freshers to 3+ years",
    hook: "Plan, post and grow communities on Instagram, Facebook, TikTok and LinkedIn for brands that want to be noticed.",
    about:
      "This team runs our clients' social channels from strategy to the last reply. Newer members handle scheduling, community replies and trend spotting; experienced members own content calendars, guide designers and writers, and present results to clients. Whichever end you start at, you'll learn why one post flies and another flops.",
    responsibilities: [
      "Plan monthly content calendars around each brand's goals",
      "Schedule and publish posts, reels and stories across platforms",
      "Reply to comments and messages and keep every community active",
      "Spot trends, sounds and formats early and turn them into ideas",
      "Track reach and engagement and report what to do next",
    ],
    requirements: [
      "A genuine love for social media and short-form content",
      "Good written English and an eye for detail",
      "Able to look after several brands at once",
      "For senior seats: 2+ years managing brand or agency accounts",
    ],
    niceToHave: ["Canva or CapCut skills", "Influencer or UGC campaign experience", "A page or account you've grown yourself"],
    tools: ["Meta Business Suite", "TikTok", "Canva", "CapCut"],
  },
  {
    slug: "creative-designer",
    code: "DSN-05",
    title: "Creative Designer",
    hiring: false,
    icon: "pen",
    modes: ALL,
    type: "Full-time",
    shift: SHIFT_NIGHT,
    freshers: true,
    experience: "Freshers to 3+ years",
    hook: "Design brand identities, social creatives, ads, packaging and ebook covers that stop the scroll.",
    about:
      "You'll shape how our clients look to the world. One day it's a logo and brand kit, the next it's a set of ad creatives, a website mockup, product packaging or an ebook cover. You'll get variety, feedback from experienced designers and the freedom to push ideas.",
    responsibilities: [
      "Create social media posts, carousels, stories and ad creatives",
      "Design logos, brand kits, packaging and print materials",
      "Design ebook covers and interior layouts",
      "Turn briefs into fresh concepts and take feedback well",
      "Keep files organised and export assets for every platform",
    ],
    requirements: [
      "A portfolio that shows your style and range (student work counts)",
      "Good sense of typography, colour and layout",
      "Working knowledge of Photoshop, Illustrator or Figma",
      "Able to meet deadlines across several projects",
    ],
    niceToHave: ["Motion graphics or video editing", "UI design experience"],
    tools: ["Figma", "Photoshop", "Illustrator", "Canva"],
  },
  {
    slug: "web-developer",
    code: "WEB-06",
    title: "Web Developer",
    hiring: false,
    icon: "code",
    modes: ALL,
    type: "Full-time",
    shift: SHIFT_NIGHT,
    freshers: true,
    experience: "Freshers to 3+ years",
    hook: "Build fast, beautiful websites and stores, from WordPress and Shopify to custom React and Next.js.",
    about:
      "You'll turn designs into fast, responsive, search-friendly websites. Some projects are WordPress or Shopify builds, others are custom web apps in React and Next.js. You'll work with designers and SEO specialists and see your work go live for clients around the world.",
    responsibilities: [
      "Build and maintain websites in WordPress, Shopify or React/Next.js",
      "Turn Figma designs into pixel-accurate, responsive pages",
      "Keep sites fast, secure and search-friendly",
      "Integrate forms, payments, analytics and third-party APIs",
      "Fix bugs and support clients after launch",
    ],
    requirements: [
      "Solid HTML, CSS and JavaScript",
      "Experience with at least one of WordPress, Shopify or React",
      "A GitHub profile, live projects or a portfolio to show",
      "Problem-solving attitude and clean, readable code",
    ],
    niceToHave: ["Next.js, TypeScript or Tailwind", "Experience with Core Web Vitals and technical SEO"],
    tools: ["React / Next.js", "WordPress", "Shopify", "Git"],
  },
  {
    slug: "app-developer",
    code: "APP-07",
    title: "App Developer",
    hiring: false,
    icon: "phone",
    modes: ALL,
    type: "Full-time",
    shift: SHIFT_NIGHT,
    freshers: true,
    experience: "Freshers to 3+ years",
    hook: "Ship iOS and Android apps people actually keep on their home screen.",
    about:
      "You'll build mobile apps for startups and growing businesses, from first prototype to App Store and Play Store release. You'll work with designers on smooth, intuitive experiences and with backend developers on reliable APIs.",
    responsibilities: [
      "Build cross-platform apps with Flutter or React Native",
      "Turn designs into smooth, responsive mobile screens",
      "Connect apps to APIs, databases, auth and payments",
      "Test, debug and publish to the App Store and Google Play",
      "Maintain and improve apps after launch",
    ],
    requirements: [
      "Experience with Flutter, React Native, Swift or Kotlin (projects count)",
      "Understanding of REST APIs and app state management",
      "At least one app or demo you can show",
      "Careful about performance and user experience",
    ],
    niceToHave: ["Firebase or Supabase", "Published apps on either store"],
    tools: ["Flutter", "React Native", "Firebase", "Git"],
  },
  {
    slug: "quality-assurance",
    code: "QA-08",
    title: "Quality Assurance",
    hiring: false,
    icon: "check",
    modes: ALL,
    type: "Full-time",
    shift: SHIFT_NIGHT,
    freshers: true,
    experience: "Freshers to 3+ years",
    hook: "Break things before our clients' customers do, so every website and app ships clean.",
    about:
      "You'll be the last line of defence before anything goes live. You'll test websites, web apps and mobile apps, write clear bug reports, check fixes and make sure what we deliver works on every device and browser. Over time you'll help us automate the checks we run again and again.",
    responsibilities: [
      "Write test cases from requirements and designs",
      "Test websites, web apps and mobile apps across devices and browsers",
      "Log clear, reproducible bug reports and verify fixes",
      "Run regression checks before every release",
      "Help set up automated tests where they save time",
    ],
    requirements: [
      "A sharp eye for detail and a curious, sceptical mindset",
      "Understanding of how websites and apps work",
      "Clear written English for bug reports",
      "Organised and comfortable with repetitive checks",
    ],
    niceToHave: ["Playwright, Cypress or Selenium", "ISTQB or similar QA course", "API testing with Postman"],
    tools: ["Jira / Trello", "Postman", "Playwright", "BrowserStack"],
  },
  {
    slug: "content-writer",
    code: "WRT-09",
    title: "Content Writer",
    hiring: false,
    icon: "book",
    modes: ALL,
    type: "Full-time",
    shift: SHIFT_NIGHT,
    freshers: true,
    experience: "Freshers to 3+ years",
    hook: "Write the hooks, captions, scripts and ebooks that make people stop, read and act.",
    about:
      "Our writers work on two kinds of projects. Short-form: captions, carousel copy, reel scripts and ad copy for social media. Long-form: ebooks, guides and lead magnets for clients and authors, prepared for publishing. You can lean toward one side or write across both, adapting to each brand's voice.",
    responsibilities: [
      "Write captions, carousel copy, hooks and short video scripts",
      "Research, outline and write ebooks, guides and long-form pieces",
      "Match each brand's voice, audience and goals",
      "Prepare manuscripts for design and publishing, including Amazon KDP",
      "Proofread and fact-check everything before it goes out",
    ],
    requirements: [
      "Excellent written English and grammar",
      "Writing samples of any kind (personal blogs and posts count)",
      "Strong research skills and comfort with deadlines",
      "Open to feedback and quick revisions",
    ],
    niceToHave: ["Copywriting or storytelling courses", "Ghostwriting or self-publishing experience", "Basic SEO knowledge"],
    tools: ["Google Docs", "Grammarly", "Notion", "Amazon KDP"],
  },
  {
    slug: "project-management",
    code: "PM-10",
    title: "Project Management",
    hiring: false,
    icon: "clock",
    modes: ALL,
    type: "Full-time",
    shift: SHIFT_NIGHT,
    freshers: false,
    experience: "2+ years",
    hook: "Keep designers, developers and marketers in sync, and keep every client project on time.",
    about:
      "You'll be the bridge between our clients and our team. You'll plan projects, set milestones, run stand-ups and client calls, remove blockers and make sure what we promised is what we deliver, on time and on budget. You'll work across websites, apps, marketing and branding projects.",
    responsibilities: [
      "Plan projects, scope, timelines and milestones with clients",
      "Assign and track work across design, development, content and marketing",
      "Run client calls and send clear progress updates",
      "Manage risks, changes and deadlines",
      "Run handovers and gather feedback after each project",
    ],
    requirements: [
      "2+ years managing digital, IT or agency projects",
      "Excellent spoken and written English",
      "Very organised, calm under pressure and a clear communicator",
      "Understanding of how websites, apps or campaigns are built",
    ],
    niceToHave: ["Agile / Scrum experience", "PMP, PRINCE2 or Scrum certification"],
    tools: ["Jira / ClickUp", "Notion", "Slack", "Google Workspace"],
  },
];

/* ------------------------------------------------------------------------------------------------
 * Hiring campaign: E-Commerce Marketplace Specialist (Amazon UAE + Noon UAE), open until the end of
 * 10 January 2027 (Pakistan time). While it runs, Marketplace is the only department hiring and its card
 * and page use the text below. After the deadline everything switches back on its own: Sales and Marketing
 * hire again (their `hiring: true` above) and Marketplace shows "not hiring right now".
 * ---------------------------------------------------------------------------------------------- */
export const CAMPAIGN = {
  slug: "marketplace",
  designation: "E-Commerce Marketplace Specialist",
  applyBy: "10 January 2027",
  ends: Date.parse("2027-01-10T23:59:59+05:00"),
  validThrough: "2027-01-10T23:59:59+05:00",
  datePosted: "2026-12-22",
};

const campaignRole: Partial<Role> = {
  designation: CAMPAIGN.designation,
  applyBy: CAMPAIGN.applyBy,
  validThrough: CAMPAIGN.validThrough,
  hiring: true,
  freshers: false,
  experience: "2+ years in e-commerce",
  minYears: 2,
  modes: ["On-site"],
  hook: "Run Amazon UAE and Noon UAE seller accounts end to end, from sourcing and listings to PPC and profit.",
  about:
    "We're looking for an E-Commerce Marketplace Specialist to take ownership of Amazon and Noon seller accounts in the UAE. You'll find the right products and suppliers, build listings that rank and convert, run the advertising, and keep inventory, pricing and account health in shape. You'll manage several accounts on your own and report on how each one is growing.",
  responsibilities: [
    "Manage and optimise Amazon and Noon seller accounts",
    "Carry out product research, market analysis and competitor analysis",
    "Find, evaluate and coordinate with suppliers and distributors for sourcing, pricing and procurement",
    "Create and optimise product listings to improve visibility and conversions",
    "Manage PPC and marketplace advertising campaigns",
    "Monitor inventory, pricing, order fulfilment and account health",
    "Develop and carry out strategies that drive sales growth and profitability",
    "Analyse marketplace performance and prepare regular reports",
  ],
  requirements: [
    "At least 2 years of relevant e-commerce experience",
    "Hands-on experience with Amazon UAE and Noon UAE",
    "Knowledge of Amazon FBA, FBM and Noon fulfilment models",
    "Strong analytical, problem-solving and communication skills",
    "Able to manage several marketplace accounts independently",
  ],
  niceToHave: [],
  tools: ["Amazon Seller Central", "Noon Seller Lab", "Amazon Ads", "Google Sheets"],
};

export const campaignLive = (now: number) => now <= CAMPAIGN.ends;

/** Departments as they stand at a moment: during the campaign only Marketplace is hiring. */
export function rolesAt(now: number): Role[] {
  const live = campaignLive(now);
  return baseRoles.map((r) => {
    if (r.slug === CAMPAIGN.slug) return live ? { ...r, ...campaignRole } : { ...r, hiring: false };
    return live ? { ...r, hiring: false } : r;
  });
}

/** Build time (set in next.config.mjs). Server-rendered pages use it; the browser then re-checks the real date. */
export const BUILD_NOW = Number(process.env.NEXT_PUBLIC_BUILD_TIME) || Date.now();
export const roles: Role[] = rolesAt(BUILD_NOW);

export const getRole = (slug: string, list: Role[] = roles) => list.find((r) => r.slug === slug);

export const experienceLevels = [
  { value: "none", label: "No experience", sub: "Fresher / student", years: 0 },
  { value: "lt1", label: "Under 1 year", sub: "Getting started", years: 0 },
  { value: "1-2", label: "1 to 2 years", sub: "Building momentum", years: 1 },
  { value: "2-5", label: "2 to 5 years", sub: "Seasoned", years: 2 },
  { value: "5+", label: "5+ years", sub: "Veteran", years: 5 },
] as const;

/** Can someone at this experience level apply for this role? */
export const meetsExperience = (role: Pick<Role, "minYears"> | undefined, label: string) =>
  !role?.minYears || (experienceLevels.find((x) => x.label === label)?.years ?? 0) >= role.minYears;

export const startOptions = ["Immediately", "Within 2 weeks", "Within a month", "In more than a month"];

// "Find your seat" quiz: what someone loves doing -> roles that fit.
export const passions: { label: string; icon: AnyIcon; roles: string[] }[] = [
  { label: "Talking to people & closing deals", icon: "target", roles: ["sales"] },
  { label: "Numbers, data & ads", icon: "search", roles: ["marketing"] },
  { label: "Selling products online", icon: "store", roles: ["marketplace"] },
  { label: "Living on social media", icon: "megaphone", roles: ["social-media-management"] },
  { label: "Making things look beautiful", icon: "pen", roles: ["creative-designer"] },
  { label: "Building with code", icon: "code", roles: ["web-developer", "app-developer"] },
  { label: "Finding bugs before anyone else", icon: "check", roles: ["quality-assurance"] },
  { label: "Writing words people feel", icon: "book", roles: ["content-writer"] },
  { label: "Leading projects & people", icon: "clock", roles: ["project-management"] },
];

export const hiringNow = roles.filter((r) => r.hiring);
export const hiringOf = (list: Role[]) => list.filter((r) => r.hiring);

/** Shown on departments that aren't hiring right now. */
export const NOT_HIRING_NOTE =
  "We're not hiring for this department right now, but you can still apply. If your profile stands out, we'll email you when a seat opens. Stay tuned.";

// Limits for the CV upload. Vercel caps a function request at about 4.5 MB, so the file stays under 4 MB.
export const CV_MAX_BYTES = 4 * 1024 * 1024;
export const CV_EXT = [".pdf", ".doc", ".docx"];

/** Card text for a role. */
export const modeLabel = (r: Role) => r.modes.join(" · ");
export const expLabel = (r: Role) => r.experience;

/** Everything the boarding-pass card needs for a role. */
export const passFor = (r: Role) => ({
  code: r.code,
  title: r.title,
  hiring: r.hiring,
  type: r.type,
  mode: modeLabel(r),
  exp: expLabel(r),
  shift: r.shift,
  icon: r.icon,
  hook: r.hook,
  designation: r.designation,
  applyBy: r.applyBy,
});
