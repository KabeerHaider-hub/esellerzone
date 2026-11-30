"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { IconName } from "@/lib/services";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "./Logo";
import { nav } from "@/lib/site";
import { Icon } from "./Icon";
import { useHomeHref } from "./useHomeHref";

export type NavService = { slug: string; title: string; short: string; icon: IconName; category: string };

const CATS = ["Commerce", "Build", "Growth", "Create"];

export function Header({ services = [] }: { services?: NavService[] }) {
  const [menu, setMenu] = useState(false);
  const [mobileSvc, setMobileSvc] = useState(false);
  const closeT = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openMenu = () => { if (closeT.current) clearTimeout(closeT.current); setMenu(true); };
  const closeMenu = () => { if (closeT.current) clearTimeout(closeT.current); closeT.current = setTimeout(() => setMenu(false), 140); };
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const home = useHomeHref();
  const links = nav.map((n) => (n.href === "/" ? { ...n, href: home } : n));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { setOpen(false); setMenu(false); }, [path]);

  const isActive = (href: string) => (href === "/" || href === "/v1/" ? path === "/" || !!path?.startsWith("/v1") || !!path?.startsWith("/v2") : !!path?.startsWith(href.replace(/\/$/, "")));

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
      <div
        className={`container-x flex h-16 items-center justify-between rounded-2xl border transition-all duration-500 ${
          scrolled || open ? "border-white/10 bg-ink-900/70 backdrop-blur-xl" : "border-transparent bg-transparent"
        }`}
      >
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {links.map((n) => {
            const isSvc = n.href === "/services/" && services.length > 0;
            const link = (
              <Link
                key={n.href}
                href={n.href}
                aria-haspopup={isSvc ? "true" : undefined}
                aria-expanded={isSvc ? menu : undefined}
                className={`relative inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm transition ${isActive(n.href) ? "text-white" : "text-white/60 hover:text-white"}`}
              >
                {isActive(n.href) && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.06]" />
                )}
                {n.label}
                {isSvc && (
                  <svg viewBox="0 0 24 24" className={`h-3.5 w-3.5 transition ${menu ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                )}
              </Link>
            );
            if (!isSvc) return link;
            return (
              <div
                key={n.href}
                className="relative"
                onMouseEnter={openMenu}
                onMouseLeave={closeMenu}
                onFocus={openMenu}
                onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) closeMenu(); }}
                onKeyDown={(e) => { if (e.key === "Escape") setMenu(false); }}
              >
                {link}
                <AnimatePresence>
                  {menu && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, x: "-50%" }}
                      animate={{ opacity: 1, y: 0, x: "-50%" }}
                      exit={{ opacity: 0, y: 8, x: "-50%" }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-1/2 top-full z-50 w-[min(860px,calc(100vw-2rem))] pt-3"
                    >
                      <div className="rounded-2xl border border-white/10 bg-ink-900/95 p-3 shadow-2xl shadow-black/60 backdrop-blur-xl">
                        <div className="grid grid-cols-2 gap-1 xl:grid-cols-3">
                          {CATS.flatMap((c) => services.filter((x) => x.category === c)).map((x) => (
                            <Link key={x.slug} href={`/services/${x.slug}/`} className="group flex gap-3 rounded-xl p-3 transition hover:bg-white/[0.05]">
                              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-brand-400 transition group-hover:border-brand-500/50 group-hover:bg-brand-500/10">
                                <Icon name={x.icon} className="h-[18px] w-[18px]" />
                              </span>
                              <span className="min-w-0">
                                <span className="block text-sm font-medium text-white">{x.title}</span>
                                <span className="mt-0.5 line-clamp-2 block text-xs leading-relaxed text-white/45">{x.short}</span>
                              </span>
                            </Link>
                          ))}
                        </div>
                        <div className="mt-2 flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3">
                          <span className="text-xs text-white/50">Not sure what you need? See how everything fits together.</span>
                          <Link href="/services/" className="inline-flex items-center gap-2 text-sm font-medium text-brand-400 hover:text-brand-300">
                            All services overview <Icon name="arrow" className="h-4 w-4" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/contact/" className="btn-primary hidden !px-5 !py-2.5 sm:inline-flex">
            Get a free audit <Icon name="arrow" className="h-4 w-4" />
          </Link>
          <button
            onClick={() => setOpen((o) => !o)}
            className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 top-0 h-0.5 w-5 bg-white transition ${open ? "translate-y-[5px] rotate-45" : ""}`} />
              <span className={`absolute bottom-0 left-0 h-0.5 w-5 bg-white transition ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="container-x mt-2 max-h-[calc(100svh-6rem)] overflow-y-auto rounded-2xl border border-white/10 bg-ink-900/95 p-3 backdrop-blur-xl lg:hidden"
            aria-label="Mobile"
          >
            {links.map((n) =>
              n.href === "/services/" && services.length > 0 ? (
                <div key={n.href}>
                  <div className={`flex items-center rounded-xl ${isActive(n.href) ? "bg-white/5" : ""}`}>
                    <Link href={n.href} className={`flex-1 px-4 py-3 text-base ${isActive(n.href) ? "text-white" : "text-white/70"}`}>{n.label}</Link>
                    <button type="button" onClick={() => setMobileSvc((v) => !v)} aria-expanded={mobileSvc} aria-label="Show all services" className="grid h-11 w-11 place-items-center text-white/60">
                      <svg viewBox="0 0 24 24" className={`h-4 w-4 transition ${mobileSvc ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                    </button>
                  </div>
                  {mobileSvc && (
                    <div className="mb-2 ml-4 border-l border-white/10 pl-2">
                      {services.map((x) => (
                        <Link key={x.slug} href={`/services/${x.slug}/`} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/65 hover:text-white">
                          <Icon name={x.icon} className="h-4 w-4 text-brand-400" />{x.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link key={n.href} href={n.href} className={`block rounded-xl px-4 py-3 text-base ${isActive(n.href) ? "bg-white/5 text-white" : "text-white/70"}`}>
                  {n.label}
                </Link>
              )
            )}
            <Link href="/contact/" className="btn-primary mt-2 w-full">Get a free audit</Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
