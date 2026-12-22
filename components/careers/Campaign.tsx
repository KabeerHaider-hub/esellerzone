"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { CAMPAIGN, campaignLive, BUILD_NOW, rolesAt } from "@/lib/careers";
import { Icon } from "../Icon";
import { getLenis } from "../Experience";
import { useApply } from "./Apply";
import { useRoles } from "./useRoles";

/** True while the hiring campaign runs. Starts from build time, then checks the real date in the browser. */
function useCampaignLive() {
  const [live, setLive] = useState(() => campaignLive(BUILD_NOW));
  useEffect(() => setLive(campaignLive(Date.now())), []);
  return live;
}

const join = (xs: string[]) => xs.join(", ").replace(/, ([^,]*)$/, " and $1");

/** Hero eyebrow on /careers/: who we're hiring right now. */
export function HiringEyebrow() {
  const roles = useRoles();
  const hiring = roles.filter((r) => r.hiring);
  const text = hiring.length === 1 && hiring[0].designation
    ? `Now hiring: ${hiring[0].designation}`
    : hiring.length
      ? `Now hiring in ${join(hiring.map((r) => r.title))}`
      : "Future openings";
  return <span className="eyebrow">Careers · {text}</span>;
}

/** The three numbers under the careers hero. */
export function HiringStats() {
  const roles = useRoles();
  const n = roles.filter((r) => r.hiring).length;
  const stats: [string, string][] = [
    [String(n), n === 1 ? "department hiring now" : "departments hiring now"],
    [String(roles.length), "departments to join"],
    ["3", "ways to work"],
  ];
  return (
    <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-6">
      {stats.map(([v, l]) => (
        <div key={l}>
          <dt className="font-display text-3xl font-semibold text-white sm:text-4xl">{v}</dt>
          <dd className="mt-1 text-xs uppercase tracking-[0.18em] text-white/45">{l}</dd>
        </div>
      ))}
    </dl>
  );
}

const SEEN = `ez-seen-${CAMPAIGN.slug}`;
const DISMISSED = `ez-campaign-dismissed-${CAMPAIGN.slug}`;

/**
 * Pop-up on /careers/ during the campaign, for visitors who haven't opened the Marketplace page yet.
 * Shown once per visit (closing it hides it until the next visit).
 */
export function CampaignPopup() {
  const live = useCampaignLive();
  const apply = useApply();
  const [open, setOpen] = useState(false);
  const role = rolesAt(Date.now()).find((r) => r.slug === CAMPAIGN.slug)!;

  useEffect(() => {
    if (!live) return;
    try {
      if (localStorage.getItem(SEEN) || sessionStorage.getItem(DISMISSED)) return;
    } catch {}
    const t = setTimeout(() => setOpen(true), 2200);
    return () => clearTimeout(t);
  }, [live]);

  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", onKey);
    return () => { lenis?.start(); window.removeEventListener("keydown", onKey); };
  });

  const close = () => {
    setOpen(false);
    try { sessionStorage.setItem(DISMISSED, "1"); } catch {}
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[110] flex items-end justify-center bg-ink-950/75 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-labelledby="ez-campaign-title"
        >
          <motion.div
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            initial={{ y: 40, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 30, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            className="relative max-h-[92svh] w-full max-w-xl overflow-y-auto overscroll-contain rounded-t-3xl border border-brand-500/40 bg-ink-900 shadow-[0_0_80px_-20px_rgba(255,89,13,0.8)] sm:rounded-3xl"
          >
            <div className="grid-bg pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-500/30 blur-[80px]" />
            <button onClick={close} aria-label="Close" className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-ink-950/70 text-white/70 hover:text-white">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
            <div className="relative p-7 sm:p-9">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/50 bg-brand-500/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.28em] text-brand-200">
                <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" /></span>
                Now hiring · Marketplace
              </span>
              <p className="mt-6 text-white/60">Dear candidate,</p>
              <h2 id="ez-campaign-title" className="h-display mt-2 text-3xl leading-tight sm:text-4xl">
                eSeller Zone is looking for an <span className="text-gradient">{CAMPAIGN.designation}.</span>
              </h2>
              <p className="mt-4 leading-relaxed text-white/65">
                Take a look at the key responsibilities and requirements. If you&apos;re the right fit, apply now. The last date to apply is <strong className="text-white">{CAMPAIGN.applyBy}</strong>.
              </p>
              <ul className="mt-6 space-y-2.5">
                {role.requirements.slice(0, 3).map((x) => (
                  <li key={x} className="flex gap-3 text-sm leading-relaxed text-white/75">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-500/15 text-brand-400"><Icon name="check" className="h-3 w-3" /></span>
                    {x}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button type="button" onClick={() => { close(); apply(CAMPAIGN.slug); }} className="btn-primary">
                  Apply now <Icon name="plane" className="h-4 w-4" />
                </button>
                <Link href={`/careers/${CAMPAIGN.slug}/`} onClick={close} className="btn-ghost">
                  See responsibilities & requirements
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Small floating "We're hiring" card for the homepage while the campaign runs. */
export function HiringBanner() {
  const live = useCampaignLive();
  const [hidden, setHidden] = useState(true);
  useEffect(() => {
    if (!live) return;
    let dismissed = false;
    try { dismissed = !!sessionStorage.getItem("ez-hiring-banner-closed"); } catch {}
    if (dismissed) return;
    const t = setTimeout(() => setHidden(false), 1500);
    return () => clearTimeout(t);
  }, [live]);
  const close = () => {
    setHidden(true);
    try { sessionStorage.setItem("ez-hiring-banner-closed", "1"); } catch {}
  };
  return (
    <AnimatePresence>
      {live && !hidden && (
        <motion.aside
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          transition={{ type: "spring", stiffness: 240, damping: 24 }}
          className="fixed inset-x-3 bottom-3 z-[70] sm:inset-x-auto sm:bottom-6 sm:left-6 sm:max-w-sm"
          aria-label="We're hiring"
        >
          <div className="relative overflow-hidden rounded-2xl border border-brand-500/50 bg-ink-900/95 p-4 pr-12 shadow-[0_0_50px_-14px_rgba(255,89,13,0.9)] backdrop-blur-xl">
            <button onClick={close} aria-label="Close" className="absolute right-2 top-2 grid h-9 w-9 place-items-center rounded-full text-white/50 hover:text-white">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2}><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
            <Link href={`/careers/${CAMPAIGN.slug}/`} className="group flex items-start gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-500 text-ink-950"><Icon name="store" className="h-5 w-5" /></span>
              <span className="min-w-0">
                <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-brand-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-400" /> We&apos;re hiring
                </span>
                <span className="mt-1 block font-display text-base font-semibold leading-snug text-white">{CAMPAIGN.designation}</span>
                <span className="mt-1 flex items-center gap-1 text-xs text-white/55 group-hover:text-brand-200">
                  Apply by {CAMPAIGN.applyBy} <Icon name="arrow" className="h-3.5 w-3.5" />
                </span>
              </span>
            </Link>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
