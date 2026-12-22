"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { passions, passFor, NOT_HIRING_NOTE, type Role } from "@/lib/careers";
import { useRoles } from "./useRoles";
import { Icon } from "../Icon";
import { BoardingPass, Tilt } from "./Pass";
import { ApplyButton } from "./Apply";

/** "Now boarding: <role>" with a scramble effect between role names. */
export function NowBoarding() {
  const roles = useRoles();
  const hiringNow = roles.filter((r) => r.hiring);
  const label = (r: Role) => r.designation ?? r.title;
  const [text, setText] = useState(hiringNow[0] ? label(hiringNow[0]) : roles[0].title);
  useEffect(() => {
    if (hiringNow[0]) setText(label(hiringNow[0]));
    if (hiringNow.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*+<>/";
    let i = 0, raf = 0, timer: ReturnType<typeof setTimeout>;
    const next = () => {
      i = (i + 1) % hiringNow.length;
      const target = label(hiringNow[i]);
      const t0 = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - t0) / 700);
        const n = Math.floor(p * target.length);
        setText(target.slice(0, n) + Array.from({ length: Math.max(0, target.length - n) }, (_, k) => (target[n + k] === " " ? " " : chars[(Math.random() * chars.length) | 0])).join(""));
        if (p < 1) raf = requestAnimationFrame(tick);
        else timer = setTimeout(next, 1600);
      };
      raf = requestAnimationFrame(tick);
    };
    timer = setTimeout(next, 1800);
    return () => { clearTimeout(timer); cancelAnimationFrame(raf); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hiringNow.map((r) => r.slug).join()]);
  return (
    <p className="mt-8 flex flex-wrap items-center gap-3 font-mono text-sm uppercase tracking-[0.2em]">
      <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/40 bg-brand-500/10 px-3 py-1 text-brand-300">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-400" /> Now hiring
      </span>
      <span className="text-white" aria-live="off">{text}</span>
      <span className="ez-caret text-brand-500">_</span>
    </p>
  );
}

type Filter = "all" | "hiring" | "future";

function PassCard({ r, i }: { r: Role; i: number }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30, rotateX: -12 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.45, delay: Math.min(i, 6) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <Tilt className="h-full" max={r.hiring ? 9 : 4}>
        <BoardingPass
          d={{
            ...passFor(r),
            footer: r.hiring ? (
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <ApplyButton slug={r.slug} className="btn-primary !px-5 !py-2.5">Apply now <Icon name="plane" className="h-4 w-4" /></ApplyButton>
                <Link href={`/careers/${r.slug}/`} className="inline-flex items-center gap-1.5 text-sm font-medium text-white/70 hover:text-brand-300">
                  View details <Icon name="arrow" className="h-4 w-4" />
                </Link>
              </div>
            ) : (
              <div className="mt-5">
                <p className="text-xs leading-relaxed text-white/50">{NOT_HIRING_NOTE}</p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <ApplyButton slug={r.slug} className="btn-ghost !px-5 !py-2.5">Apply for future openings</ApplyButton>
                  <Link href={`/careers/${r.slug}/`} className="inline-flex items-center gap-1.5 text-sm font-medium text-white/55 hover:text-white">
                    View details <Icon name="arrow" className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ),
          }}
        />
      </Tilt>
    </motion.div>
  );
}

function Group({ title, note, list, live }: { title: string; note: string; list: Role[]; live: boolean }) {
  if (!list.length) return null;
  return (
    <div className="mt-10 first:mt-8">
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <h3 className={`font-display text-xl font-semibold ${live ? "text-white" : "text-white/55"}`}>
          {live && <span className="mr-2 inline-block h-2 w-2 -translate-y-0.5 animate-pulse rounded-full bg-brand-500 shadow-[0_0_10px_2px_rgba(255,89,13,0.8)]" />}
          {title}
        </h3>
        <p className="text-sm text-white/40">{note}</p>
      </div>
      <motion.div layout className={`mt-5 grid gap-6 lg:grid-cols-2 ${live && list.length === 3 ? "xl:grid-cols-3" : ""}`}>
        <AnimatePresence mode="popLayout">
          {list.map((r, i) => <PassCard key={r.slug} r={r} i={i} />)}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

/** The department board: departments hiring now glow at the top; the rest sit dimmed below. */
export function RoleBoard() {
  const roles = useRoles();
  const hiringNow = roles.filter((r) => r.hiring);
  const [passion, setPassion] = useState<number>(-1);
  const [filter, setFilter] = useState<Filter>("all");
  const match = (r: Role) =>
    passion >= 0 ? passions[passion].roles.includes(r.slug) : filter === "all" || (filter === "hiring" ? r.hiring : !r.hiring);
  const shown = roles.filter(match);
  const tabs: [Filter, string][] = [
    ["all", `All departments · ${roles.length}`],
    ["hiring", `Hiring now · ${hiringNow.length}`],
    ["future", `Future openings · ${roles.length - hiringNow.length}`],
  ];

  return (
    <div>
      {/* Find your seat */}
      <div className="glass relative overflow-hidden p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-500/20 blur-[90px]" />
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-brand-400">Find your seat · 1 tap</p>
        <h3 className="h-display mt-3 text-2xl sm:text-3xl">What lights you up?</h3>
        <div className="mt-6 flex flex-wrap gap-2">
          {passions.map((p, i) => (
            <button
              key={p.label}
              type="button"
              aria-pressed={passion === i}
              onClick={() => { setPassion(passion === i ? -1 : i); setFilter("all"); }}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm transition ${
                passion === i ? "border-brand-500 bg-brand-500 text-ink-950" : "border-white/10 bg-white/[0.03] text-white/75 hover:border-brand-500/50 hover:text-white"
              }`}
            >
              <Icon name={p.icon} className="h-4 w-4" /> {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Hiring filter */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex max-w-full gap-1 overflow-x-auto rounded-full border border-white/10 bg-white/[0.03] p-1 [scrollbar-width:none]" role="tablist" aria-label="Filter departments">
          {tabs.map(([k, label]) => (
            <button
              key={k}
              role="tab"
              aria-selected={passion < 0 && filter === k}
              onClick={() => { setFilter(k); setPassion(-1); }}
              className={`relative shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm transition ${passion < 0 && filter === k ? "text-ink-950" : "text-white/60 hover:text-white"}`}
            >
              {passion < 0 && filter === k && <motion.span layoutId="dept-pill" className="absolute inset-0 -z-0 rounded-full bg-brand-500" />}
              <span className="relative">{label}</span>
            </button>
          ))}
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/40">
          <span className="text-brand-400">{String(shown.length).padStart(2, "0")}</span> / {String(roles.length).padStart(2, "0")} departments shown
        </p>
      </div>

      <Group title="Hiring now" note="Seats open today. Apply and we'll be in touch." list={shown.filter((r) => r.hiring)} live />
      <Group title="Not hiring right now" note="You can still apply. Strong profiles hear from us when a seat opens." list={shown.filter((r) => !r.hiring)} live={false} />
    </div>
  );
}
