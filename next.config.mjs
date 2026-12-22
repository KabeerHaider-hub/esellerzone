/** @type {import('next').NextConfig} */
// NEXT_PUBLIC_BASE_PATH is set by the GitHub Pages workflow (e.g. "/esellerzone-website").
// Leave it empty on Vercel or a custom domain.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  // Static export everywhere except Vercel. On Vercel the pages are still prerendered, and the
  // form function in app/api/contact/ runs as a serverless function.
  output: process.env.VERCEL ? undefined : "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  // When the site was built. Time-limited content (e.g. a hiring campaign in lib/careers.ts) renders for this
  // moment, then the browser re-checks the real date, so it switches on time even without a new build.
  env: { NEXT_PUBLIC_BUILD_TIME: String(Date.now()) },
};
export default nextConfig;
