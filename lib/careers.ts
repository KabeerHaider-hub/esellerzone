// Careers: open roles shown on /careers/ and /careers/<slug>/. Edit this file to add, remove or change a role.
// Applications from the form go to /api/careers/ (app/api/careers/route.ts), which emails them with the CV to info@.
import type { AnyIcon } from "@/components/Icon";

export type WorkMode = "On-site" | "Hybrid" | "Remote";
export type Department = "Sales" | "Marketing" | "Design" | "Content" | "Engineering" | "E-commerce" | "Operations";

export type Role = {
  slug: string;
  code: string; // short code printed on the boarding pass, e.g. "WEB-03"
  title: string;
  department: Department;
  icon: AnyIcon;
  modes: WorkMode[];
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
};

export const datePosted = "2026-12-18";

export const departments: Department[] = ["Sales", "Marketing", "Design", "Content", "Engineering", "E-commerce", "Operations"];

// Working hours. Most roles use the night shift; a role can set its own `shift`.
export const SHIFT_NIGHT = "9 PM to 6 AM (PKT)";
export const SHIFT_MARKETPLACE = "3 PM to 12 AM (PKT)";
export const workModes: WorkMode[] = ["On-site", "Hybrid", "Remote"];

const ALL: WorkMode[] = ["On-site", "Hybrid", "Remote"];

export const roles: Role[] = [
  {
    slug: "sales-executive",
    code: "SLS-01",
    title: "Sales Executive",
    department: "Sales",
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
    slug: "social-media-executive",
    code: "SOC-02",
    title: "Social Media Executive",
    department: "Marketing",
    icon: "megaphone",
    modes: ALL,
    type: "Full-time",
    shift: SHIFT_NIGHT,
    freshers: true,
    experience: "Freshers to 2 years",
    hook: "Post, engage and grow communities across Instagram, Facebook, TikTok and LinkedIn for real brands.",
    about:
      "You'll run the day-to-day of our clients' social channels: scheduling posts, replying to comments and messages, spotting trends early, and reporting what works. If you live on social media and notice why one post flies and another flops, this is your seat.",
    responsibilities: [
      "Schedule and publish content across Instagram, Facebook, TikTok and LinkedIn",
      "Engage with followers, reply to comments and DMs, and grow each community",
      "Track trends, audio and formats and suggest timely ideas",
      "Prepare simple weekly and monthly performance reports",
      "Work with designers and writers to keep content on brand",
    ],
    requirements: [
      "A genuine love for social media and short-form content",
      "Good written English and an eye for detail",
      "Basic understanding of reach, engagement and insights",
      "Able to manage several brands at once",
    ],
    niceToHave: ["Basic Canva or CapCut skills", "A personal page or project you've grown"],
    tools: ["Meta Business Suite", "TikTok", "Canva", "CapCut"],
  },
  {
    slug: "social-media-manager",
    code: "SMM-03",
    title: "Social Media Manager",
    department: "Marketing",
    icon: "chat",
    modes: ALL,
    type: "Full-time",
    shift: SHIFT_NIGHT,
    freshers: false,
    experience: "2+ years",
    hook: "Own the strategy, lead the calendar and turn followers into customers for a portfolio of brands.",
    about:
      "You'll set the direction for our clients' social presence. You'll build content strategies and calendars, guide designers, writers and executives, plan campaigns with our paid team, and report results in a way clients understand. You'll be the person who knows why the numbers moved.",
    responsibilities: [
      "Build social strategies and monthly content calendars for each client",
      "Lead and review the work of social executives, designers and writers",
      "Plan launches and campaigns with the paid marketing team",
      "Analyse performance and present clear reports and next steps to clients",
      "Keep every brand's voice consistent across platforms",
    ],
    requirements: [
      "2+ years managing social media for brands or an agency",
      "Strong strategic thinking and excellent written English",
      "Confident presenting to clients",
      "A portfolio of accounts or campaigns you've grown",
    ],
    niceToHave: ["Experience with influencer or UGC campaigns", "Basic paid social knowledge"],
    tools: ["Meta Business Suite", "Later / Buffer", "Notion", "Google Sheets"],
  },
  {
    slug: "graphic-designer",
    code: "DSN-04",
    title: "Graphic Designer",
    department: "Design",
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
    code: "WEB-05",
    title: "Web Developer",
    department: "Engineering",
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
    code: "APP-06",
    title: "App Developer",
    department: "Engineering",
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
    slug: "content-writer-social-media",
    code: "WRT-07",
    title: "Content Writer (Social Media)",
    department: "Content",
    icon: "spark",
    modes: ALL,
    type: "Full-time",
    shift: SHIFT_NIGHT,
    freshers: true,
    experience: "Freshers to 2+ years",
    hook: "Write hooks, captions and scripts that people stop, read, share and act on.",
    about:
      "You'll write the words behind our clients' social presence: captions, carousels, reel and TikTok scripts, hooks and ad copy. You'll adapt to different brand voices and learn what makes people stop scrolling.",
    responsibilities: [
      "Write captions, carousel copy, hooks and short video scripts",
      "Adapt tone of voice for each brand and platform",
      "Research trends, topics and competitors",
      "Write short ad copy with the paid marketing team",
      "Proofread everything before it goes out",
    ],
    requirements: [
      "Excellent written English with a creative, punchy style",
      "Understanding of how different platforms work",
      "Writing samples (personal posts and blogs count)",
      "Open to feedback and quick turnarounds",
    ],
    niceToHave: ["Copywriting or storytelling courses", "Basic SEO knowledge"],
    tools: ["Google Docs", "ChatGPT / Claude", "Notion", "Canva"],
  },
  {
    slug: "content-writer-ebooks",
    code: "BK-08",
    title: "Content Writer (eBooks)",
    department: "Content",
    icon: "book",
    modes: ALL,
    type: "Full-time",
    shift: SHIFT_NIGHT,
    freshers: true,
    experience: "Freshers to 3+ years",
    hook: "Research, outline and write ebooks and long-form content that people finish reading.",
    about:
      "You'll write long-form content for clients and authors: non-fiction ebooks, guides, lead magnets and publishing projects. You'll research deeply, structure ideas clearly and keep readers turning pages, working with our designers on layout and covers.",
    responsibilities: [
      "Research topics and build clear chapter outlines",
      "Write and edit ebooks, guides and long-form content",
      "Match each client's voice, audience and goals",
      "Prepare manuscripts for design and publishing (e.g. Amazon KDP)",
      "Proofread and fact-check thoroughly",
    ],
    requirements: [
      "Excellent written English and grammar",
      "Able to write long, well-structured content on deadline",
      "Writing samples of long-form work (any topic)",
      "Strong research skills",
    ],
    niceToHave: ["Ghostwriting or self-publishing experience", "Knowledge of Amazon KDP"],
    tools: ["Google Docs", "Grammarly", "Notion", "Amazon KDP"],
  },
  {
    slug: "paid-marketing-specialist",
    code: "ADS-09",
    title: "Paid Marketing Specialist",
    department: "Marketing",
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
    slug: "marketplace-ecommerce-specialist",
    code: "COM-10",
    title: "Marketplace & E-commerce Specialist",
    department: "E-commerce",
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
    slug: "qa-engineer",
    code: "QA-11",
    title: "QA Engineer",
    department: "Engineering",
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
    slug: "project-manager",
    code: "PM-12",
    title: "Project Manager",
    department: "Operations",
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

export const getRole = (slug: string) => roles.find((r) => r.slug === slug);

export const experienceLevels = [
  { value: "none", label: "No experience", sub: "Fresher / student" },
  { value: "lt1", label: "Under 1 year", sub: "Getting started" },
  { value: "1-2", label: "1 to 2 years", sub: "Building momentum" },
  { value: "3-5", label: "3 to 5 years", sub: "Seasoned" },
  { value: "5+", label: "5+ years", sub: "Veteran" },
] as const;

export const startOptions = ["Immediately", "Within 2 weeks", "Within a month", "In more than a month"];

// "Find your seat" quiz: what someone loves doing -> roles that fit.
export const passions: { label: string; icon: AnyIcon; roles: string[] }[] = [
  { label: "Talking to people & closing deals", icon: "target", roles: ["sales-executive"] },
  { label: "Making things look beautiful", icon: "pen", roles: ["graphic-designer"] },
  { label: "Writing words people feel", icon: "book", roles: ["content-writer-social-media", "content-writer-ebooks"] },
  { label: "Building with code", icon: "code", roles: ["web-developer", "app-developer"] },
  { label: "Living on social media", icon: "megaphone", roles: ["social-media-executive", "social-media-manager"] },
  { label: "Numbers, data & ads", icon: "search", roles: ["paid-marketing-specialist"] },
  { label: "Selling products online", icon: "store", roles: ["marketplace-ecommerce-specialist"] },
  { label: "Finding bugs before anyone else", icon: "check", roles: ["qa-engineer"] },
  { label: "Leading projects & people", icon: "clock", roles: ["project-manager"] },
];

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
  dept: r.department,
  mode: modeLabel(r),
  exp: expLabel(r),
  shift: r.shift,
  icon: r.icon,
  hook: r.hook,
});
