"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { roles, departments, passions, passFor, type Role } from "@/lib/careers";
import { Icon } from "../Icon";
import { BoardingPass, Tilt } from "./Pass";
import { ApplyButton } from "./Apply";

/** "Now boarding: <role>" with a scramble effect between role names. */
export function NowBoarding() {
  const [text, setText] = useState(roles[0].title);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*+<>/";
    let i = 0, raf = 0, timer: ReturnType<typeof setTimeout>;
    const next = () => {
      i = (i + 1) % roles.length;
      const target = roles[i].title;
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
  }, []);
  return (
    <p className="mt-8 flex flex-wrap items-center gap-3 font-mono text-sm uppercase tracking-[0.2em]">
      <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/40 bg-brand-500/10 px-3 py-1 text-brand-300">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-400" /> Now boarding
      </span>
      <span className="text-white" aria-live="off">{text}</span>
      <span className="ez-caret text-brand-500">_</span>
    </p>
  );
}

/** The role board: pick what you love (or a department), and the matching boarding passes light up. */
export function RoleBoard() {
  const [passion, setPassion] = useState<number>(-1);
  const [dept, setDept] = useState<string>("All");
  const match = (r: Role) => (passion >= 0 ? passions[passion].roles.includes(r.slug) : dept === "All" || r.department === dept);
  const shown = roles.filter(match);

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
              onClick={() => { setPassion(passion === i ? -1 : i); setDept("All"); }}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm transition ${
                passion === i ? "border-brand-500 bg-brand-500 text-ink-950" : "border-white/10 bg-white/[0.03] text-white/75 hover:border-brand-500/50 hover:text-white"
              }`}
            >
              <Icon name={p.icon} className="h-4 w-4" /> {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Department filter */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex max-w-full gap-1 overflow-x-auto rounded-full border border-white/10 bg-white/[0.03] p-1 [scrollbar-width:none]" role="tablist" aria-label="Departments">
          {["All", ...departments].map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={passion < 0 && dept === t}
              onClick={() => { setDept(t); setPassion(-1); }}
              className={`relative shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm transition ${passion < 0 && dept === t ? "text-ink-950" : "text-white/60 hover:text-white"}`}
            >
              {passion < 0 && dept === t && <motion.span layoutId="dept-pill" className="absolute inset-0 -z-0 rounded-full bg-brand-500" />}
              <span className="relative">{t}</span>
            </button>
          ))}
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/40">
          <span className="text-brand-400">{String(shown.length).padStart(2, "0")}</span> / {String(roles.length).padStart(2, "0")} seats shown
        </p>
      </div>

      <motion.div layout className="mt-8 grid gap-6 lg:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {shown.map((r, i) => (
            <motion.div
              key={r.slug}
              layout
              initial={{ opacity: 0, y: 30, rotateX: -12 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.45, delay: Math.min(i, 6) * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="group"
            >
              <Tilt className="h-full">
                <BoardingPass
                  d={{
                    ...passFor(r),
                    footer: (
                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <ApplyButton slug={r.slug} className="btn-primary !px-5 !py-2.5">Apply now <Icon name="plane" className="h-4 w-4" /></ApplyButton>
                        <Link href={`/careers/${r.slug}/`} className="inline-flex items-center gap-1.5 text-sm font-medium text-white/70 hover:text-brand-300">
                          View role <Icon name="arrow" className="h-4 w-4" />
                        </Link>
                      </div>
                    ),
                  }}
                />
              </Tilt>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
