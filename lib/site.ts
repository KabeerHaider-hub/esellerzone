// Central place for business details. Update these and every page follows.
export const site = {
  name: "eSeller Zone",
  domain: "https://esellerzone.com",
  tagline: "Empowering businesses with the future of digital.",
  founded: "2023",
  founder: { name: "Shiraz Siddiqui", title: "Founder & CEO" },
  description:
    "eSeller Zone is a full-service digital agency for brands in the USA, Canada, the UK, Europe, Australia and the UAE: marketplace management, online stores, websites, apps, AI automation, SEO, paid ads and branding under one roof.",
  email: "info@esellerzone.com",
  careersEmail: "career@esellerzone.com", // job applications from /careers/ only; everything else goes to info@
  phone: "+1 707-786-3133", // US line via Zenvyra Digital; Karachi number is offices[0].phone
  whatsapp: "", // digits only, e.g. "923000000000"
  address: "Tariq Center, Office 211, Tariq Rd, P.E.C.H.S Block 2, Karachi 75400, Pakistan",
  hours: "Mon to Fri, 7 AM to 4 PM US Eastern, 12 PM to 9 PM UK (winter time). Saturday and Sunday closed.",
  // Offices: Karachi (eSeller Zone) and the US office of our partner company, Zenvyra Digital.
  offices: [
    {
      id: "karachi",
      label: "Head office",
      city: "Karachi",
      address: "Tariq Center, Office 211, Tariq Rd, P.E.C.H.S Block 2, Karachi 75400, Pakistan",
      phone: "+92 333 3128078",
      // Structured address for Google (schema.org). Keep it identical to Google Business Profile and directory listings.
      street: "Tariq Center, Office 211, Tariq Rd, P.E.C.H.S Block 2",
      locality: "Karachi",
      region: "Sindh",
      postalCode: "75400",
      country: "PK",
    },
    {
      id: "us",
      label: "US office",
      city: "Missouri City, TX",
      address: "5680 Highway 6, #253, Missouri City, TX 77459, United States",
      phone: "+1 707-786-3133",
      street: "5680 Highway 6, #253",
      locality: "Missouri City",
      region: "TX",
      postalCode: "77459",
      country: "US",
    },
  ],
  partner: {
    name: "Zenvyra Digital",
    url: "https://zenvyradigital.com/",
    blurb: "Our US partner company. Together we serve brands across the USA, Canada, the UK, Europe, Australia and the UAE with one team and one plan.",
    address: "5680 Highway 6, #253, Missouri City, TX 77459, United States",
    phone: "+1 707-786-3133",
  },
  // Opening hours in schema.org form (PKT). Closing after midnight is fine: Google reads 17:00-02:00 as overnight.
  openingHours: { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "17:00", closes: "02:00" },
  // Main markets we serve (country names), used in structured data. User focus 2026-12-24: USA, Canada, UK, Europe, Australia, UAE; Pakistan too, but international markets lead.
  areaServed: ["United States", "Canada", "United Kingdom", "Australia", "Ireland", "Germany", "France", "Netherlands", "Spain", "Italy", "Sweden", "United Arab Emirates", "Pakistan"],
  // Add every official profile here (LinkedIn, YouTube, TikTok, Clutch, etc.). They feed the footer and Google's sameAs.
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/ESellerZone" },
    { label: "Instagram", href: "https://www.instagram.com/esellerzone/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/esellerzone/" },
  ],
  // Google Search Console ownership token (public by design; it appears in every page's <head>).
  googleSiteVerification: "fn9Y3V42TFSStuxpCDpWYsdNMhePRa0di2x3ef-DZeQ",
  // Google Analytics 4 measurement ID (property "esellerzone.com"). NEXT_PUBLIC_GA_ID overrides it.
  gaMeasurementId: "G-5KDPQ4PN2R",
  // Where website forms are sent: the site's own Vercel function (app/api/contact/route.ts), which emails
  // info@esellerzone.com through the info@ mailbox's SMTP. Needs SMTP_PASS set in Vercel. Override with NEXT_PUBLIC_FORM_ENDPOINT.
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/api/contact/`,
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services/" },
  { label: "About", href: "/about/" },
  { label: "Portfolio", href: "/portfolio/" },
  { label: "Blog", href: "/blog/" },
  { label: "Careers", href: "/careers/" },
  { label: "Contact", href: "/contact/" },
];
