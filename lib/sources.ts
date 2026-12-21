// Official resources linked at the end of each guide, so readers (and AI search) can check the facts at the source.
// Only official sites of the platforms a guide discusses. Add new posts here when they cite a platform.

type Src = { label: string; url: string };

const S = {
  gsc: { label: "Google Search Central documentation", url: "https://developers.google.com/search/docs" },
  gbp: { label: "Google Business Profile", url: "https://www.google.com/business/" },
  gads: { label: "Google Ads Help Center", url: "https://support.google.com/google-ads" },
  meta: { label: "Meta Business Help Center", url: "https://www.facebook.com/business/help" },
  linkedin: { label: "LinkedIn Marketing Solutions", url: "https://business.linkedin.com/marketing-solutions" },
  sellAmazon: { label: "Sell on Amazon (official)", url: "https://sell.amazon.com/" },
  sellerCentral: { label: "Amazon Seller Central", url: "https://sellercentral.amazon.com/" },
  amazonAds: { label: "Amazon Ads", url: "https://advertising.amazon.com/" },
  brandRegistry: { label: "Amazon Brand Registry", url: "https://brandservices.amazon.com/" },
  fba: { label: "Fulfillment by Amazon", url: "https://sell.amazon.com/fulfillment-by-amazon" },
  kdp: { label: "Amazon Kindle Direct Publishing", url: "https://kdp.amazon.com/" },
  walmart: { label: "Walmart Marketplace", url: "https://marketplace.walmart.com/" },
  tiktok: { label: "TikTok Shop Seller Center", url: "https://seller-us.tiktok.com/" },
  shopify: { label: "Shopify pricing", url: "https://www.shopify.com/pricing" },
  woo: { label: "WooCommerce", url: "https://woocommerce.com/" },
  flutter: { label: "Flutter documentation", url: "https://docs.flutter.dev/" },
  rn: { label: "React Native documentation", url: "https://reactnative.dev/docs/getting-started" },
  webdev: { label: "web.dev by Google", url: "https://web.dev/" },
  uspto: { label: "USPTO trademarks", url: "https://www.uspto.gov/trademarks" },
} satisfies Record<string, Src>;

export const postSources: Record<string, Src[]> = {
  "linkedin-marketing-for-b2b": [S.linkedin],
  "technical-seo-checklist": [S.gsc, S.webdev],
  "google-ads-audit-checklist": [S.gads],
  "self-publish-book-amazon-kdp": [S.kdp],
  "shopify-vs-woocommerce": [S.shopify, S.woo],
  "website-redesign-checklist": [S.gsc, S.webdev],
  "google-ads-vs-meta-ads": [S.gads, S.meta],
  "flutter-vs-react-native": [S.flutter, S.rn],
  "business-website-development-guide": [S.webdev, S.gsc],
  "sell-on-amazon-uk-europe-from-us": [S.sellAmazon, S.sellerCentral],
  "amazon-account-suspension-appeal": [S.sellerCentral],
  "outsource-ecommerce-management": [S.sellerCentral, S.walmart],
  "amazon-ppc-management": [S.amazonAds],
  "amazon-fba-vs-fbm": [S.fba, S.sellAmazon],
  "walmart-marketplace-seller-guide": [S.walmart],
  "tiktok-shop-setup-guide": [S.tiktok],
  "ecommerce-seo-guide": [S.gsc],
  "amazon-brand-registry-guide": [S.brandRegistry, S.uspto],
  "amazon-account-management-services": [S.sellerCentral],
  "shopify-store-development-cost": [S.shopify],
  "social-media-marketing-for-ecommerce": [S.meta],
  "amazon-listing-optimization-guide": [S.sellerCentral, S.amazonAds],
  "shopify-vs-custom-store": [S.shopify],
  "local-seo-checklist": [S.gbp, S.gsc],
};
