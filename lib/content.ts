export const projects = [
  {
    client: "EasyBoxCutter",
    title: "Complete store growth & paid marketing",
    tag: "E-Commerce Growth",
    services: ["Marketplace Management", "PPC", "Listing Optimisation"],
  },
  {
    client: "The Club Price",
    title: "Online store development & management",
    tag: "E-Commerce Solutions",
    services: ["Store Development", "Catalogue", "Operations"],
  },
  {
    client: "AgriShield US",
    title: "Website development & digital support",
    tag: "Digital Web Solutions",
    services: ["Website", "Social Media", "Lead Generation"],
  },
  {
    client: "The Embroider",
    title: "Website development & ongoing support",
    tag: "Custom Web Solutions",
    services: ["Website", "Maintenance", "SEO"],
  },
  {
    client: "Waleed Peerzada",
    title: "POS software & website development",
    tag: "POS & Web Technology",
    services: ["Software", "Website", "Integrations"],
  },
  {
    client: "Haysar",
    title: "Amazon & eBay store management",
    tag: "Marketplace Growth",
    services: ["Amazon", "eBay", "Account Health"],
  },
];

export const faqs = [
  {
    q: "Which marketplaces do you manage?",
    a: "Amazon, Walmart, eBay, TikTok Shop, Etsy and Shopify stores. We handle private label, wholesale and dropshipping models.",
  },
  {
    q: "Can you build a custom solution for my business?",
    a: "Yes. We start with a short discovery call to understand your goals, budget and timeline, then propose a plan built around them.",
  },
  {
    q: "How do you price projects?",
    a: "By service, scope, integrations and support level. Many services have starting packages; anything custom gets a fixed quote before work begins.",
  },
  {
    q: "Do you offer support after launch?",
    a: "Always. Every build includes a support window, and we offer monthly care, management and growth plans after that.",
  },
  {
    q: "Do you work with international clients?",
    a: "Most of our clients are in the US, UK and Europe. Our team works your business hours, so communication stays fast.",
  },
];

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  /** Last meaningful update (YYYY-MM-DD). Shown to Google as dateModified. */
  updated?: string;
  /** Related service slugs, linked at the end of the article. */
  services?: string[];
  /** Optional questions and answers, shown at the end and marked up as FAQPage. */
  faq?: { q: string; a: string }[];
  readMins: number;
  category: string;
  body: { h?: string; p?: string; list?: string[] }[];
};

// Starter articles for SEO. Add new posts to this array; pages and the sitemap update automatically.
export const posts: Post[] = [
  {
    slug: "amazon-account-suspension-appeal",
    services: ["marketplace-management"],
    title: "Amazon Account Suspended? How to Write an Appeal That Works",
    excerpt: "Why Amazon deactivates seller accounts, how to read the notice, and how to write a Plan of Action that answers root cause, fixes and prevention.",
    date: "2026-12-02",
    readMins: 8,
    category: "Amazon",
    body: [
      { p: "Few emails worry a seller more than an Amazon account deactivation notice. Sales stop, funds can be held, and every day offline costs ranking. The good news is that many suspensions can be reinstated when the seller responds with a clear, specific Plan of Action instead of a rushed apology. This guide walks through how to read the notice, what to fix first, and how to write an appeal Amazon's reviewers can approve." },
      { h: "Suspension, deactivation and listing removal: know which one you have", list: ["Listing-level action: one ASIN is suppressed or removed for a policy, safety or authenticity complaint. The account still trades.", "Account at risk: the Account Health rating has dropped and Amazon warns that the account could be deactivated if nothing changes.", "Deactivated (suspended) account: selling privileges are removed and you must submit an appeal to get them back.", "Related-account or identity verification issues: Amazon asks for documents to confirm who runs the account, often with a deadline."] },
      { p: "Start in Seller Central under Performance > Account Health. It shows the policy areas involved, the ASINs affected and an Appeal or Reactivate button. Read the notice line by line, because the exact policy wording tells you what Amazon expects you to address." },
      { h: "The most common reasons accounts are deactivated", list: ["High order defect rate: negative feedback, A-to-z claims and chargebacks above Amazon's target", "Late shipment, cancellation or valid tracking rates outside the targets for merchant-fulfilled orders", "Inauthentic or counterfeit complaints, often from a brand owner, when you cannot prove your supply chain", "Intellectual property complaints: trademark, copyright or patent notices against your listings", "Product safety and restricted products issues, including missing certificates or compliance documents", "Review manipulation, such as incentivised reviews or asking only happy buyers for feedback", "Identity verification problems or Amazon linking your account to another account that was removed"] },
      { h: "Before you write anything: gather evidence", p: "An appeal without evidence rarely succeeds. Collect what supports your case before you start writing, and keep everything in one folder so you can attach the right files." },
      { list: ["Supplier invoices for the affected ASINs, showing your business name and address, supplier contact details and quantities that cover your sales", "Letters of authorisation from the brand owner, if you resell branded products", "Test reports, certificates of conformity or safety data sheets for restricted or regulated products", "Order reports and shipping records for performance-related suspensions", "Any correspondence with a rights owner, including a retraction if the complaint was resolved"] },
      { p: "Make sure every document is genuine and readable. Amazon checks invoices with suppliers, and edited or fake documents usually end the account permanently." },
      { h: "How to write the Plan of Action", p: "Amazon reviewers read a large number of appeals. Keep yours short, factual and structured into three parts. Use bullet points and plain language, take responsibility, and avoid blaming buyers, competitors or Amazon." },
      { list: ["Root cause: explain exactly what went wrong and why. 'A supplier sent units without the required labels, and our receiving check did not catch it' is a root cause. 'We made a mistake' is not.", "Actions already taken: list what you have done to fix the issue, such as removing the affected listings, refunding buyers, changing suppliers or contacting the rights owner.", "Preventive measures: describe the processes that stop it from happening again, such as a new inspection checklist, a named person reviewing listings before they go live, or a switch to FBA for faster shipping."] },
      { p: "Address every policy and ASIN named in the notice. If the notice lists three issues and your plan answers two, expect a rejection asking for more information." },
      { h: "Common mistakes that get appeals rejected", list: ["Sending a generic template that does not match your notice", "Writing long emotional explanations instead of specific facts", "Promising to 'be more careful' without a concrete process change", "Attaching invoices from retailers rather than authorised distributors or manufacturers", "Opening several cases at once or resubmitting the same plan repeatedly, which can slow the review", "Ignoring a deadline in the notice"] },
      { h: "After you submit", p: "Amazon usually replies through Account Health or by email. If it asks for more information, answer exactly what was asked and update the Plan of Action rather than starting from scratch. If a decision is negative, read the reason carefully: it often names the missing piece. Keep monitoring the account daily once it is reinstated, because a repeat of the same issue is judged more strictly." },
      { h: "How to avoid the next suspension", list: ["Check Account Health at least weekly and act on any warning before it becomes a deactivation", "Buy only from manufacturers or authorised distributors and keep invoices on file", "Read the compliance requirements for each new product category before you list it", "Respond to buyer messages within 24 hours and resolve problems before they become A-to-z claims", "Never offer anything in exchange for reviews; use Amazon's Request a Review button instead", "Keep listing content accurate and avoid using other brands' trademarks in titles or keywords"] },
      { p: "Good listing hygiene helps too. Our [Amazon listing optimization guide](/blog/amazon-listing-optimization-guide/) covers accurate titles, bullets and backend keywords, and the [Amazon Brand Registry guide](/blog/amazon-brand-registry-guide/) explains how brand owners protect listings from hijackers that trigger authenticity complaints." },
      { p: "If your account has been deactivated or is at risk, eSeller Zone can review the notice, help you gather the right documents and draft a Plan of Action you can submit with confidence. We work with sellers in the US, UK and worldwide as part of our marketplace management service." },
    ],
    faq: [
      { q: "How long does an Amazon suspension appeal take?", a: "It varies. Some appeals get a response within a few days, others take longer, especially when Amazon asks for more documents. A clear, complete first submission is the best way to avoid back-and-forth." },
      { q: "Can I open a new Amazon seller account if mine is suspended?", a: "No, not without Amazon's permission. Opening a new account while one is deactivated breaks Amazon's policies and can lead to the new account being removed as a related account." },
      { q: "Should I hire someone to write my Plan of Action?", a: "You can write it yourself if the issue is simple and you have the evidence. For authenticity, IP or related-account cases, an experienced reviewer helps you avoid mistakes that cost you a second attempt. Never share your main login; add helpers as users with limited permissions." },
    ],
  },
  {
    slug: "outsource-ecommerce-management",
    services: ["marketplace-management", "ecommerce-development", "seo-services"],
    title: "How to Outsource E-Commerce Management: A Guide for US and UK Brands",
    excerpt: "What to hand over to an e-commerce agency, what it costs, how to vet a partner, and the red flags that should end the conversation.",
    date: "2026-11-27",
    readMins: 7,
    category: "Outsourcing",
    body: [
      { p: "Running an online store means juggling marketplaces, ads, listings, a website and customer service at the same time. More and more brands in the US, UK and Europe hand that work to a specialist e-commerce agency instead of hiring a full in-house team. Here is what to expect and how to choose well." },
      { h: "Why brands outsource e-commerce management", list: ["Deep marketplace experience: a good agency has run Amazon FBA, wholesale and private label accounts across many categories", "Lower cost than building an in-house team with the same range of skills", "A team that works your business hours, so problems get fixed the same day", "One partner can cover listings, PPC, web development, design and social media"] },
      { h: "What you can hand over", list: ["Amazon, Walmart, eBay, Etsy and TikTok Shop account management", "Product research, listing creation and A+ content", "PPC campaign management on Amazon, Google and Meta", "Shopify and WooCommerce store builds and maintenance", "SEO, content writing and social media management", "Customer service, order handling and reporting"] },
      { h: "What it costs", p: "Pricing depends on scope, but most agencies charge a monthly retainer for ongoing management and a fixed price for builds. At eSeller Zone, marketplace management starts at $499 a month, Shopify stores start at $999, and SEO starts at $849 a month. Ask every agency for a written scope so you can compare like with like." },
      { h: "How to vet an e-commerce agency", list: ["Ask for user permissions, never your main account password", "Ask who will actually work on your account and how many other accounts they manage", "Request examples or references in your product category", "Agree on reporting: which numbers, how often, and in which format", "Start with a trial month or a fixed project before a long contract", "Confirm you keep ownership of every account, listing, design file and line of code"] },
      { h: "Time zones and communication", p: "Ask any agency which hours they work and how fast they reply. The best partners overlap with your working day and give you one point of contact. Our team works US mornings and UK afternoons, with weekly reports and a shared channel for quick questions." },
      { h: "Red flags", list: ["Guaranteed rankings, sales or 'page one in a week'", "Review manipulation or anything against marketplace terms", "No written contract or unclear payment terms", "Reluctance to put you on a call with the people doing the work"] },
      { p: "eSeller Zone is an e-commerce and digital growth agency working with brands in the US, UK and worldwide, with a partner company in Texas. Book a free strategy call and we'll show you exactly what we would do in your first 90 days." },
    ],
    faq: [
      { q: "Is it safe to give an agency access to my Amazon account?", a: "Yes, if you add them as a user in Seller Central with only the permissions they need. Never share your main login, and remove access when the work ends." },
      { q: "Can an outsourced e-commerce team work US or UK hours?", a: "Yes. Good agencies, including eSeller Zone, schedule their team so it overlaps with the US and UK working day." },
      { q: "How do I pay an e-commerce agency?", a: "Most agencies invoice in US dollars and accept bank transfer, Payoneer, Wise or card payments. Agree the currency and payment terms in writing before you start." },
    ],
  },
  {
    slug: "amazon-ppc-management",
    services: ["ppc-paid-advertising", "marketplace-management"],
    title: "Amazon PPC Management: How to Lower ACoS Without Losing Sales",
    excerpt: "A step-by-step Amazon PPC framework: campaign structure, keyword harvesting, bids and the numbers to watch, from an agency that runs it daily.",
    date: "2026-11-27",
    readMins: 7,
    category: "Advertising",
    body: [
      { p: "Amazon advertising is where most sellers win or lose their margin. A well-run account spends money on searches that convert and cuts the rest quickly. Here is the framework we use to bring ACoS down while keeping sales growing." },
      { h: "Know your numbers first", list: ["ACoS (advertising cost of sale): ad spend divided by ad sales", "TACoS (total ACoS): ad spend divided by all sales, ads and organic", "Break-even ACoS: your profit margin before ad spend. Above it, every ad sale loses money", "Conversion rate and click-through rate per keyword"] },
      { h: "A simple campaign structure", list: ["Auto campaigns to discover new search terms", "Manual broad and phrase campaigns to test and scale proven terms", "Exact match campaigns for your best keywords, with their own budgets", "Product targeting campaigns on competitor and complementary products", "Sponsored Brands and Sponsored Display once Sponsored Products are profitable"] },
      { h: "Harvest and negate every week", p: "Download the search term report weekly. Move search terms with sales into exact match campaigns, and add terms that spend without converting as negative keywords in the campaigns that found them. This one habit does more for ACoS than any bidding trick." },
      { h: "Bid by results, not by guesswork", list: ["Raise bids on keywords below your target ACoS that still have impression share to win", "Lower bids on keywords above target before you pause them", "Use placement adjustments when top-of-search converts much better", "Give new keywords enough clicks to judge them, usually 15 to 30, before you cut them"] },
      { h: "Fix the listing, not just the ads", p: "Ads send traffic; the listing converts it. Poor images, thin bullets, few reviews or an uncompetitive price push ACoS up whatever you do with bids. Check conversion rate by ASIN before you blame the campaigns." },
      { h: "What good looks like", p: "There is no universal target ACoS. Launches run high on purpose to build ranking. Mature products should sit below break-even, and TACoS should fall over time as organic sales grow." },
      { p: "Want an expert look at your campaigns? Our PPC team will audit your account for free and show you where spend is leaking." },
    ],
    faq: [
      { q: "What is a good ACoS on Amazon?", a: "It depends on your margin. A good ACoS is below your break-even ACoS, which equals your profit margin before advertising. During a launch it is normal to run above it for a few weeks." },
      { q: "How often should Amazon PPC be optimised?", a: "Bids and negative keywords should be reviewed at least weekly, and search terms harvested every one to two weeks." },
      { q: "How much does Amazon PPC management cost?", a: "Agencies charge a monthly fee, a percentage of ad spend, or both. eSeller Zone includes PPC management in marketplace plans from $999 a month." },
    ],
  },
  {
    slug: "amazon-fba-vs-fbm",
    services: ["marketplace-management"],
    title: "Amazon FBA vs FBM: Which Fulfilment Method Is Right for You?",
    excerpt: "Fulfilled by Amazon or fulfilled by merchant? Compare costs, Prime eligibility, control and risk, and see when a hybrid setup makes sense.",
    date: "2026-11-27",
    readMins: 6,
    category: "Marketplaces",
    body: [
      { p: "Every Amazon seller has to decide who stores, packs and ships the orders. With FBA, Amazon does it. With FBM, you or your warehouse do. The right choice depends on your product, margin and how much control you want." },
      { h: "How FBA works", p: "You send inventory to Amazon's fulfilment centres. Amazon stores it, ships each order, handles returns and answers delivery questions. Your listings become Prime eligible, which usually lifts conversion." },
      { h: "How FBM works", p: "You keep inventory in your own space or a third-party warehouse and ship orders yourself. You control packaging and stock, and you avoid Amazon's storage fees, but you must hit Amazon's shipping and tracking standards." },
      { h: "FBA: pros and cons", list: ["Pro: Prime badge and fast delivery, which customers trust", "Pro: Amazon handles shipping, returns and delivery customer service", "Con: fulfilment, storage and long-term storage fees", "Con: inventory limits and strict prep and labelling rules"] },
      { h: "FBM: pros and cons", list: ["Pro: lower fees on large, heavy or slow-moving items", "Pro: full control of stock, packaging and inserts", "Con: no Prime badge unless you qualify for Seller Fulfilled Prime", "Con: you carry the workload and the delivery performance risk"] },
      { h: "When a hybrid makes sense", p: "Many brands use FBA for fast sellers and FBM for oversized, seasonal or slow items. Running FBM as a backup also keeps listings live if FBA stock runs out or inbound shipments are delayed." },
      { h: "How to decide", list: ["Work out total fulfilment cost per unit for both options", "Check how fast the product sells and how much storage it needs", "Compare conversion rate with and without Prime in your category", "Consider your team's capacity to pick, pack and ship every day"] },
      { p: "Not sure which fits your catalogue? We'll model the costs for your top products on a free strategy call." },
    ],
    faq: [
      { q: "Is FBA or FBM more profitable?", a: "FBA usually converts better because of Prime, while FBM often has lower fees for large or slow-selling items. Compare total cost per unit and conversion rate for your own products." },
      { q: "Can I use FBA and FBM at the same time?", a: "Yes. You can fulfil some products through FBA and others yourself, or offer the same product both ways as a backup." },
    ],
  },
  {
    slug: "walmart-marketplace-seller-guide",
    services: ["marketplace-management"],
    title: "How to Sell on Walmart Marketplace: Approval, Setup and Growth",
    excerpt: "What Walmart looks for when it approves sellers, how to set up your account and listings, and how to grow sales once you're live.",
    date: "2026-11-27",
    readMins: 6,
    category: "Marketplaces",
    body: [
      { p: "Walmart Marketplace is one of the largest online marketplaces in the US, and it has far fewer sellers than Amazon. Approval takes more preparation, but brands that get in often face less competition for the same searches." },
      { h: "What Walmart looks for", list: ["A registered business with a US business tax ID and documentation", "Marketplace or e-commerce sales history that shows you can fulfil reliably", "Products that fit Walmart's catalogue and pricing", "Fast, tracked shipping and a clear returns policy"] },
      { h: "Setting up your account", list: ["Apply through Walmart Marketplace with your business details", "Complete tax, payment and shipping settings in Seller Center", "Map your products to existing Walmart items or create new ones with GTINs", "Set shipping templates and fulfilment, including Walmart Fulfillment Services if it suits you"] },
      { h: "Listings that convert on Walmart", list: ["Clear titles that start with the brand and product type", "Key features written as short, scannable bullets", "High-quality images that meet Walmart's image requirements", "Complete attributes, because Walmart's search relies on them heavily", "Competitive pricing, since Walmart compares prices across the web"] },
      { h: "Growing sales after launch", list: ["Walmart Sponsored Search ads on your best products", "Pro Seller badge by meeting performance standards", "Reviews through Walmart's own review programmes", "Keeping stock and price in line with your other channels"] },
      { p: "We set up and manage Walmart stores alongside Amazon and eBay, so one team keeps every channel in sync. Book a call to check whether your brand is ready to apply." },
    ],
    faq: [
      { q: "How long does Walmart Marketplace approval take?", a: "It varies, from a few days to a few weeks, depending on how complete your application is and Walmart's current review volume." },
      { q: "Can sellers outside the US sell on Walmart.com?", a: "Walmart's US marketplace requires a US business presence and tax ID for most sellers. Check Walmart's current requirements before you apply." },
    ],
  },
  {
    slug: "tiktok-shop-setup-guide",
    services: ["marketplace-management", "social-media-marketing"],
    title: "TikTok Shop Seller Registration and Setup: A Guide for Brands",
    excerpt: "How to register a TikTok Shop seller account step by step, what documents you need, and how to get your first sales with creators and ads.",
    date: "2026-11-27",
    updated: "2026-11-30",
    readMins: 8,
    category: "Social Commerce",
    body: [
      { p: "TikTok Shop lets people buy without leaving the app, straight from a video or a live stream. For the right products it can drive sales faster than any other channel, but only with a plan for content and creators." },
      { h: "Is your product a fit?", list: ["Easy to show in a short video: before and after, unboxing, demonstrations", "Priced for impulse buying", "Margins that leave room for creator commission and ads", "Stock and shipping ready for sudden spikes"] },
      { h: "Setting up your shop", list: ["Register in TikTok Shop Seller Center with your business documents", "Connect your TikTok account and add bank and tax details", "Upload products with clear images, prices and shipping times", "Link your Shopify store if you use one, so stock stays in sync"] },
      { h: "Creators do the heavy lifting", p: "Most TikTok Shop sales come from creator videos, not the brand's own account. Set up an open affiliate plan with a fair commission, send samples to creators in your niche, and give them talking points rather than scripts." },
      { h: "Your own content", list: ["Post short product videos several times a week", "Go live regularly, even for small audiences at first", "Reply to comments with video answers", "Repost and pin your best-performing creator videos"] },
      { h: "Scaling with ads", p: "Once a video sells organically, put ad spend behind it. TikTok's shopping ads work best with content that already proves it can convert." },
      { h: "TikTok Shop seller registration, step by step", list: ["Go to TikTok Shop Seller Center for your country (US or UK) and sign up with a phone number or email", "Choose the business type: individual or corporation (brands should register as a business)", "Upload your business registration and the owner's photo ID", "Add the warehouse or pickup address products ship from", "Link a business bank account for payouts and complete the tax form", "Connect the TikTok account you'll sell through as the official shop account", "Add your first products and wait for review, usually 1 to 3 business days"] },
      { h: "Documents you need for a TikTok Shop seller account", list: ["Business registration document (US: EIN letter or articles of incorporation; UK: Companies House number)", "Government photo ID of the business owner", "A local warehouse or return address in the country you sell to", "A bank account in the shop's currency", "Brand authorisation or trademark if you sell another company's brand"] },
      { h: "Common setup mistakes", list: ["Registering as an individual, which limits categories and payouts", "Listing restricted products, which gets the shop flagged", "Shipping times that are too slow for TikTok's delivery standards", "Product titles stuffed with keywords instead of clear names"] },
      { p: "We run TikTok Shop alongside Amazon and Shopify for e-commerce brands. Book a call and we'll tell you honestly whether your product suits it." },
    ],
    faq: [
      { q: "How much does TikTok Shop charge sellers?", a: "TikTok Shop charges a referral fee on each sale, plus any commission you agree with affiliate creators. Fees change by region and category, so check Seller Center for current rates." },
      { q: "Do I need followers to sell on TikTok Shop?", a: "No. Affiliate creators and ads can drive sales even if your own account is new." },
      { q: "How do I register as a TikTok Shop seller?", a: "Sign up in TikTok Shop Seller Center for your country, choose a business account, upload your business registration and ID, add your shipping address and bank details, then link your TikTok account and list products." },
      { q: "How long does TikTok Shop seller approval take?", a: "Account verification and product reviews usually take 1 to 3 business days if your documents match." },
      { q: "Can non-US businesses open a US TikTok Shop?", a: "Cross-border sellers have a separate programme with its own rules. Most brands sell in the US through a US-registered entity with a US warehouse or fulfilment partner." },
    ],
  },
  {
    slug: "ecommerce-seo-guide",
    services: ["seo-services", "ecommerce-development"],
    title: "E-Commerce SEO: How to Rank Your Online Store on Google",
    excerpt: "Keyword research, category and product pages, technical fixes and content that bring free, buying traffic to Shopify and WooCommerce stores.",
    date: "2026-11-27",
    readMins: 8,
    category: "SEO",
    body: [
      { p: "Paid ads stop the moment you stop paying. SEO keeps bringing in buyers month after month. For online stores, it comes down to four things: the right keywords, strong category and product pages, a fast and crawlable site, and helpful content." },
      { h: "1. Keyword research for stores", list: ["Start with what customers type: product type, material, size, use case", "Target category pages at broad terms like 'women's running shoes'", "Target product pages at specific terms with model, colour or feature", "Use blog posts for questions such as 'how to choose' and 'best for'", "Check search volume and how strong the current top results are"] },
      { h: "2. Category pages", p: "Category pages usually rank for the biggest keywords. Give each one a unique title and heading, a short intro that helps shoppers choose, useful filters, and links to subcategories and top products." },
      { h: "3. Product pages", list: ["Write unique descriptions; never copy the manufacturer's text", "Use descriptive titles and image alt text", "Add product structured data so Google can show price, stock and reviews", "Show reviews, shipping and returns information near the buy button", "Keep out-of-stock pages live when the product is coming back"] },
      { h: "4. Technical SEO", list: ["Fast pages: compress images, limit apps and scripts", "One canonical URL per product, even when it sits in several collections", "Clean XML sitemap submitted to Google Search Console and Bing", "No thin or duplicate pages from filters and tags being indexed", "Mobile-friendly layout and readable text"] },
      { h: "5. Content and links", p: "Buying guides, comparisons and how-to articles earn links and bring in shoppers earlier in their search. Link each article to the categories and products it mentions, so the authority flows to the pages that sell." },
      { h: "How long SEO takes", p: "New stores usually see early movement in three to six months, and meaningful traffic in six to twelve, depending on competition and how much content you publish." },
      { p: "Our SEO team audits online stores for free. We'll show you the quickest wins for your site and a realistic plan for the next six months." },
    ],
    faq: [
      { q: "Is Shopify good for SEO?", a: "Yes. Shopify handles most technical basics. You still need unique content, good collection pages, fast themes and careful control of duplicate URLs." },
      { q: "How much does e-commerce SEO cost?", a: "Most agencies charge a monthly retainer. eSeller Zone's SEO plans start at $849 a month for 10 target keywords." },
      { q: "Should I write a blog for my online store?", a: "Yes, if the articles answer real buying questions and link to your products. A blog is one of the best ways to win links and long-tail searches." },
    ],
  },
  {
    slug: "amazon-brand-registry-guide",
    services: ["marketplace-management", "branding-creative"],
    title: "Amazon Brand Registry: Requirements and Step-by-Step Enrollment",
    excerpt: "How to get your brand registered on Amazon: requirements, Brand Registry enrollment step by step, the no-trademark route, timelines and the tools it unlocks.",
    date: "2026-11-27",
    updated: "2026-11-30",
    readMins: 8,
    category: "Marketplaces",
    body: [
      { p: "Brand Registry is Amazon's programme for brand owners. It protects your listings from hijackers and unlocks marketing tools that most successful private label sellers rely on." },
      { h: "What you need", list: ["A registered or pending trademark in a country Amazon supports", "The brand name shown on your products or packaging", "An Amazon account in your name as the trademark owner or an authorised agent", "Product and packaging images that show the brand"] },
      { h: "How to enrol", list: ["Sign in at Amazon Brand Registry with your Seller Central account", "Enter your trademark details and registration number", "Add product categories and images showing your branding", "Confirm the verification code Amazon sends to your trademark contact", "Wait for approval, usually a few days once verified"] },
      { h: "What it unlocks", list: ["Control over product detail pages under your brand", "A+ content with richer images and comparison charts", "Sponsored Brands and Sponsored Brands video ads", "Amazon Stores: your own multi-page brand storefront", "Brand Analytics with search term and customer data", "Tools to report counterfeits and infringements"] },
      { h: "Getting the trademark", p: "If you don't have a trademark yet, Amazon's IP Accelerator connects you with vetted law firms, and an application in progress can be enough to start. Plan for this early in your launch." },
      { h: "Amazon Brand Registry enrollment, step by step", list: ["Step 1: File your trademark (or get a pending application number) with the USPTO, UKIPO, EUIPO or another office Amazon accepts", "Step 2: Make sure the exact brand name appears permanently on the product or its packaging", "Step 3: Go to brandservices.amazon.com and sign in with the Seller Central account you sell from", "Step 4: Choose Enroll a brand and enter the trademark office, the registration or serial number and the brand name exactly as filed", "Step 5: Upload photos of the branded product and packaging and list the categories you sell in", "Step 6: Amazon emails a verification code to the trademark correspondent (often your lawyer); send it back through the Brand Registry case", "Step 7: Once approved, add other users and connect your existing listings to the brand"] },
      { h: "Brand Registry without a registered trademark", p: "You don't have to wait months for the trademark to register. If you file through Amazon IP Accelerator, Amazon accepts the pending application and you can enroll within weeks. Outside IP Accelerator, most marketplaces also accept a pending application with a serial number, but approval is less predictable. Either way, file the trademark before you launch, not after a competitor copies your listing." },
      { h: "How long it takes", p: "With a registered trademark and a responsive correspondent, enrollment usually takes 2 to 10 days. The slowest step is almost always the verification code, so tell your trademark attorney to expect Amazon's email." },
      { h: "Why applications get rejected", list: ["The brand name on the product doesn't match the trademark exactly", "Images show the brand only on a sticker or label that can be removed", "The verification code isn't returned within 30 days", "The trademark is a design mark without the brand's words, or is filed in a class unrelated to the product"] },
      { p: "We help brands enrol, then build the A+ content, storefront and Sponsored Brands campaigns that make Brand Registry pay off." },
    ],
    faq: [
      { q: "Can I join Amazon Brand Registry without a registered trademark?", a: "Yes, in many marketplaces a pending trademark application is accepted, especially through Amazon's IP Accelerator programme." },
      { q: "Is Amazon Brand Registry free?", a: "Enrolment is free. You only pay for the trademark itself and any legal help you use." },
      { q: "How do I get my brand registered on Amazon?", a: "File a trademark, put the brand name permanently on your product or packaging, then enroll at brandservices.amazon.com with your trademark number and product photos. Amazon verifies you through a code sent to the trademark contact." },
      { q: "How long does Amazon Brand Registry take?", a: "Usually 2 to 10 days once your trademark details are submitted, depending mostly on how quickly the verification code is returned." },
      { q: "What does Amazon Brand Registry enrollment cost?", a: "Enrollment is free. The cost is the trademark filing, typically a few hundred dollars per class plus any attorney fees." },
    ],
  },
  {
    slug: "amazon-account-management-services",
    services: ["marketplace-management", "ppc-paid-advertising"],
    title: "Amazon Account Management Services: What's Included and What It Costs",
    excerpt: "What a good Amazon account management agency actually does each week, how pricing works, and the questions to ask before you hire one.",
    date: "2026-11-27",
    readMins: 6,
    category: "Marketplaces",
    body: [
      { p: "Amazon rewards sellers who show up every day: fresh listings, healthy inventory, tuned ads and fast answers to customers. Account management services exist because most founders can't do all of that and still run the business. Here is what you should expect, and what it typically costs." },
      { h: "What's included in Amazon account management", list: ["Listing creation and optimisation: titles, bullets, A+ content, backend search terms and image direction", "Sponsored Products, Brands and Display campaigns managed against ACoS and TACoS targets", "Inventory planning so you never stock out before a peak or pay long-term storage fees", "Account health: policy warnings, suppressed listings, cases and reinstatement support", "Customer messages, returns and review monitoring", "Weekly or monthly reporting on sales, profit and ad spend"] },
      { h: "Walmart, eBay and TikTok Shop too", p: "Most brands that grow on Amazon expand to Walmart Marketplace, eBay or TikTok Shop next. Managing them with the same team keeps pricing, inventory and branding consistent, and one report shows every channel side by side." },
      { h: "How pricing usually works", p: "Agencies charge a fixed monthly fee, a percentage of sales, or a mix. Fixed fees are easier to budget. At eSeller Zone, management starts at $499 a month for one marketplace, $999 for up to two with PPC management, and $1,499 for up to four with a dedicated account manager." },
      { h: "Questions to ask before you hire", list: ["Who exactly will work on my account, and how many accounts do they handle?", "Which metrics will you report, and how often?", "Do I keep full ownership of my Seller Central account and brand registry?", "What happens to my listings and data if we stop working together?", "Can you show results for brands in my category?"] },
      { h: "Red flags", list: ["Guaranteed rankings or sales figures", "Asking for your account login instead of user permissions", "Review schemes or anything against Amazon's terms of service", "Long lock-in contracts before any results"] },
      { p: "Want a second opinion on your account? Book a free strategy call and we'll audit your listings, ads and account health." },
    ],
  },
  {
    slug: "shopify-store-development-cost",
    services: ["ecommerce-development", "website-development"],
    title: "How Much Does It Cost to Build a Shopify Store in 2026?",
    excerpt: "A clear breakdown of Shopify store development costs: platform fees, themes, apps, custom design and ongoing support.",
    date: "2026-11-26",
    readMins: 5,
    category: "E-Commerce",
    body: [
      { p: "The honest answer is anywhere from a few hundred dollars to tens of thousands. What moves the price is how much is custom, how many products you have, and what has to connect to the store. Here is how the budget breaks down." },
      { h: "1. Platform and app fees (monthly)", p: "Shopify charges a monthly plan fee plus payment processing, and most stores add a handful of paid apps for reviews, upsells, email and subscriptions. Check Shopify's current pricing page, and budget for apps separately: they add up quickly." },
      { h: "2. Theme or custom design (one-off)", list: ["Premium theme, customised to your brand: the fastest and cheapest route", "Custom design on top of a theme: unique look, faster launch than a full build", "Fully custom or headless storefront (for example Next.js on Shopify): best performance and flexibility, highest cost"] },
      { h: "3. Setup and build work", list: ["Product upload, collections and filters", "Payment gateways, shipping rates and taxes", "Integrations with inventory, ERP, POS or marketplaces", "Speed optimisation, basic SEO and analytics", "Testing on phones, tablets and desktops"] },
      { h: "Typical packages", p: "As a guide, eSeller Zone builds start at $999 for a customised store with up to 100 products, $1,699 for a custom design with unlimited products and integrations, and $2,999 for a growth-ready store with automation flows and 90 days of support." },
      { h: "Costs people forget", list: ["Product photography and copywriting", "Ongoing updates, backups and app maintenance", "Marketing to bring the first visitors in: SEO, ads and social media"] },
      { p: "Send us your product count and must-have features and we'll give you a fixed quote, usually within one business day." },
    ],
  },
  {
    slug: "social-media-marketing-for-ecommerce",
    services: ["social-media-marketing", "branding-creative"],
    title: "Social Media Marketing for E-Commerce Brands: A 90-Day Plan",
    excerpt: "A practical 90-day social media plan for online stores: which platforms to pick, what to post, and how to turn followers into sales.",
    date: "2026-11-25",
    readMins: 6,
    category: "Social Media",
    body: [
      { p: "Posting every day without a plan burns time and rarely sells. Online brands that grow on social media pick the right platforms, post content that answers buying questions, and connect every post to a measurable next step." },
      { h: "Days 1 to 30: foundations", list: ["Choose two platforms where your buyers already are: Instagram and TikTok for consumer products, LinkedIn for B2B", "Make bios, links and highlights point to your best-selling products", "Set up tracking so you can see which posts drive store visits and sales", "Build a library of product photos, short videos and customer content"] },
      { h: "Days 31 to 60: a content rhythm", list: ["Three content pillars: product in use, behind the scenes, and customer stories", "Short videos first; they reach new people on every major platform", "Reply to every comment and message within a day", "Test one small paid campaign to boost your best organic post"] },
      { h: "Days 61 to 90: scale what works", list: ["Turn top posts into ads aimed at lookalike audiences", "Retarget store visitors who didn't buy", "Partner with two or three creators in your niche", "Review the numbers and cut what isn't driving sales"] },
      { h: "What to measure", list: ["Reach and follower growth (awareness)", "Saves, shares and comments (interest)", "Clicks to the store and add-to-carts (intent)", "Sales and return on ad spend (results)"] },
      { p: "Want this run for you? Our social media team plans, creates and manages content and campaigns for e-commerce brands." },
    ],
  },
  {
    slug: "amazon-listing-optimization-guide",
    services: ["marketplace-management", "ppc-paid-advertising"],
    title: "How to Optimize an Amazon Listing: Step-by-Step Guide for 2026",
    excerpt: "What Amazon listing optimization is and how to do it: keyword research, titles, bullets, images, A+ content, backend terms and a checklist to rank and convert.",
    date: "2026-11-10",
    updated: "2026-11-30",
    readMins: 9,
    category: "Marketplaces",
    body: [
      { p: "A great product with a weak listing rarely wins on Amazon. The listing is your shelf, your salesperson and your SEO all at once, so small improvements compound into more traffic and a higher conversion rate." },
      { h: "1. Write titles for humans and the algorithm", p: "Lead with the brand and the main keyword, then the key differentiator, size or quantity. Keep it readable on mobile, where most shoppers only see the first 80 characters." },
      { h: "2. Bullets that answer objections", p: "Each bullet should handle one buying question: what it is, who it's for, why it's better, what's included, and the guarantee. Put benefits first and specs second." },
      { h: "3. Images do most of the selling", list: ["A clean main image on pure white that fills 85% of the frame", "Lifestyle images that show scale and use", "Infographics that compare you to alternatives", "A short video when the category allows it"] },
      { h: "4. Use backend search terms properly", p: "Add synonyms, alternate spellings and Spanish terms you couldn't fit on the page. Don't repeat words already in the title, and don't use competitor brand names." },
      { h: "5. Measure, then iterate", p: "Track sessions, unit session percentage and search query performance in Brand Analytics. Change one element at a time so you know what worked." },
      { h: "What is Amazon listing optimization?", p: "Amazon listing optimization is the work of improving a product detail page so it ranks for more relevant searches and converts more of the shoppers who see it. It covers keywords, copy, images, A+ content, pricing and reviews. Amazon's A10 algorithm rewards listings that sell, so ranking and conversion rise together." },
      { h: "Start with keyword research", list: ["Pull the top search terms for your category from Brand Analytics or a tool like Helium 10", "Group them into one main keyword, three to five secondary keywords and long-tail phrases", "Check which terms already drive sales in your Sponsored Products search term report", "Map each group to a place: title, bullets, description or backend"] },
      { h: "A+ content and the brand story", p: "Brand-registered sellers can add A+ content, which typically lifts conversion by several percent. Use comparison charts to cross-sell your other products, answer the questions buyers ask in reviews, and keep text inside images short so it reads on mobile." },
      { h: "Price, reviews and the buy box", p: "The best listing won't convert at the wrong price. Watch competitor pricing, keep enough stock to hold the buy box, and use Amazon Vine or the Request a Review button to build reviews early. Never offer incentives for reviews: it breaks Amazon policy." },
      { h: "Amazon product listing optimization checklist", list: ["Title under 200 characters with brand, main keyword and key spec", "Five bullets, each answering one buying question", "Seven or more images, including lifestyle, infographic and size reference", "A+ content and a brand story module", "Backend search terms under 250 bytes with no repeats", "Correct category and every relevant attribute filled in", "Competitive price, healthy stock and at least a 4-star rating"] },
      { p: "Need a hand? Our marketplace team audits listings for free on a discovery call." },
    ],
    faq: [
      { q: "How do you optimize an Amazon listing?", a: "Research keywords, then put the main keyword in the title, cover buyer questions in the bullets, use seven or more strong images, add A+ content and fill the backend search terms. Then track sessions and conversion and adjust one element at a time." },
      { q: "How often should I update my Amazon listing?", a: "Review it monthly and after any big change in reviews, competitors or seasonality. Avoid rewriting the whole listing at once, so you can see what made a difference." },
      { q: "Does listing optimization improve Amazon rankings?", a: "Yes. Relevant keywords make the listing eligible for more searches, and a higher conversion rate pushes it up the results over time." },
    ],
  },
  {
    slug: "shopify-vs-custom-store",
    services: ["ecommerce-development", "website-development"],
    title: "Shopify vs a Custom E-Commerce Store: Which Is Right for You?",
    excerpt: "Speed to launch, cost, flexibility and scale. How to pick the platform that matches your stage of growth.",
    date: "2026-10-28",
    readMins: 5,
    category: "E-Commerce",
    body: [
      { p: "Choosing a platform is one of the biggest early decisions for an online brand. The right answer depends on your catalogue, your budget and how unusual your operations are." },
      { h: "When Shopify wins", list: ["You want to launch in weeks, not months", "Your catalogue and checkout are fairly standard", "You'd rather pay a monthly fee than maintain servers", "You rely on the app ecosystem for reviews, upsells and subscriptions"] },
      { h: "When a custom build wins", list: ["You have complex pricing, B2B rules or configurators", "You need deep integration with ERP or POS software", "Transaction and app fees are eating your margin at scale", "Performance and full design control are critical"] },
      { h: "The middle path: headless", p: "Many growing brands keep Shopify for products and checkout but build the storefront in Next.js. You get Shopify's reliability with a fast, fully custom front end." },
      { p: "Not sure which fits? We'll map your requirements and recommend the leanest option, even if it's the simplest one." },
    ],
  },
  {
    slug: "ai-automation-for-online-sellers",
    services: ["ai-automation", "software-solutions"],
    title: "5 AI Automations Every Online Seller Should Set Up",
    excerpt: "From customer replies to inventory alerts, these automations save hours each week without adding headcount.",
    date: "2026-10-14",
    readMins: 4,
    category: "AI & Automation",
    body: [
      { p: "AI is no longer a buzzword for e-commerce teams. It's the fastest way to scale operations without scaling payroll. Here are five automations with the quickest payback." },
      { h: "1. Instant customer replies", p: "An AI assistant trained on your policies and order data answers 'where is my order?' and return questions in seconds, and hands complex cases to a human." },
      { h: "2. Low-stock and reorder alerts", p: "Connect sales velocity to supplier lead times and get a message before you stock out, not after." },
      { h: "3. Review monitoring", p: "Flag negative reviews and summarise recurring complaints so product and listing fixes happen quickly." },
      { h: "4. Listing drafts at scale", p: "Generate first-draft titles, bullets and descriptions from product specs, then have a human polish them." },
      { h: "5. Weekly performance digests", p: "Pull sales, ad spend and profit into one automated report delivered to your inbox every Monday." },
    ],
  },
  {
    slug: "local-seo-checklist",
    services: ["seo-services", "website-development"],
    title: "The Small Business SEO Checklist That Actually Moves Rankings",
    excerpt: "Skip the noise. These are the technical, on-page and local SEO tasks with the biggest impact for small businesses.",
    date: "2026-09-30",
    readMins: 5,
    category: "SEO",
    body: [
      { p: "SEO can feel endless, but most small business sites are held back by the same handful of issues. Fix these first." },
      { h: "Technical foundations", list: ["Site loads in under 2.5 seconds on mobile", "Every page is indexable and in your XML sitemap", "HTTPS everywhere, no broken links or redirect chains"] },
      { h: "On-page essentials", list: ["One clear primary keyword per page", "Unique title tags and meta descriptions", "Descriptive headings and internal links between related pages"] },
      { h: "Local signals", list: ["A complete, verified Google Business Profile", "Consistent name, address and phone across directories", "A steady flow of genuine customer reviews"] },
      { h: "Content that earns links", p: "Publish genuinely useful guides like this one. They attract links and answer the questions your buyers are already searching." },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

/** Up to `n` other posts, ranked by how many related services they share with `p`. */
export function relatedPosts(p: Post, n = 3): Post[] {
  const mine = new Set(p.services ?? []);
  return posts
    .filter((o) => o.slug !== p.slug)
    .map((o, i) => ({ o, i, score: (o.services ?? []).filter((x) => mine.has(x)).length + (o.category === p.category ? 0.5 : 0) }))
    .sort((a, b) => b.score - a.score || a.i - b.i)
    .slice(0, n)
    .map((x) => x.o);
}
