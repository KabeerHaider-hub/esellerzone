"use client";
import { useEffect, useRef } from "react";
import type { SceneKind } from "./serviceSceneEngine";

const kinds: Record<string, SceneKind> = {
  "marketplace-management": "marketplace",
  "ecommerce-development": "ecommerce",
  "website-development": "website",
  "mobile-app-development": "mobile",
  "software-solutions": "software",
  "ai-automation": "ai",
  "seo-services": "seo",
  "ppc-paid-advertising": "ppc",
  "social-media-marketing": "social",
  "branding-creative": "branding",
  "ebook-writing-publishing": "ebook",
};

// Animated particle banner for a service page (see serviceSceneEngine.ts). Like the home page hero,
// three.js loads only after the page has painted and the browser is idle, so text shows instantly.
export function ServiceScene({ slug }: { slug: string }) {
  const mount = useRef<HTMLDivElement>(null);
  const kind = kinds[slug];

  useEffect(() => {
    const el = mount.current;
    if (!el || !kind) return;
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    const load = () => import("./serviceSceneEngine").then(({ startServiceScene }) => { if (!cancelled) cleanup = startServiceScene(el, kind); });
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    let idle = 0;
    const timer = window.setTimeout(() => { if (w.requestIdleCallback) idle = w.requestIdleCallback(load, { timeout: 2000 }); else load(); }, 600);
    return () => { cancelled = true; window.clearTimeout(timer); if (idle && w.cancelIdleCallback) w.cancelIdleCallback(idle); cleanup?.(); };
  }, [kind]);

  if (!kind) return null;
  return (
    <>
      <div ref={mount} className="pointer-events-none absolute inset-0" aria-hidden="true" />
      {/* Keeps the headline readable over the animation. */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink-950/85 via-ink-950/25 to-transparent max-lg:bg-ink-950/45" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink-950 to-transparent" aria-hidden="true" />
    </>
  );
}
