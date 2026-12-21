import { NextResponse, type NextRequest } from "next/server";

// The old WordPress site is gone for good. Answer its leftover URLs with 410 Gone (not 404),
// which tells Google the page was removed on purpose, so it drops them from search faster.
// Do NOT block these in robots.txt: Google must be able to crawl them to see the 410.
const GONE_PREFIXES = [
  "/wp-admin", "/wp-content", "/wp-includes", "/wp-json", "/wp-login", "/xmlrpc.php",
  "/project_category/", "/project/", "/projects", "/service/", "/tag/", "/category/", "/author/",
  "/feed", "/comments/feed", "/blog-grid", "/our-team",
];
const GONE_PAGES = new Set([
  "/how-to-bring-fold-to-your-startup/", "/five-ways-that-can-develop-your-business/",
  "/ways-of-lying-about-your-relationship/", "/10-ways-to-archieve-our-business-goal/",
  "/necesity-may-give-us-best-virtual-court/", "/how-to-manage-a-talented-design-team/",
]);

export function middleware(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl;
  const path = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const gone =
    GONE_PAGES.has(path) ||
    GONE_PREFIXES.some((p) => pathname === p || pathname.startsWith(p.endsWith("/") ? p : `${p}/`) || pathname === `${p}/`) ||
    (pathname === "/" && (searchParams.has("p") || searchParams.has("page_id")));
  if (!gone) return NextResponse.next();
  return new NextResponse("This page was removed.", {
    status: 410,
    headers: { "content-type": "text/plain; charset=utf-8", "x-robots-tag": "noindex" },
  });
}

export const config = {
  matcher: ["/((?!_next/|og/|brand/|portfolio/|api/|favicon).*)"],
};
