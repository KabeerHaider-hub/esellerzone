"use client";
import { useRef, type ReactNode, type PointerEvent } from "react";
import { Icon, type AnyIcon } from "../Icon";

/** Deterministic barcode bars from a string, so every role (and applicant) gets its own pattern. */
export function Barcode({ seed, className = "" }: { seed: string; className?: string }) {
  let h = 2166136261;
  const bars: number[] = [];
  for (let i = 0; i < 38; i++) {
    h ^= seed.charCodeAt(i % Math.max(1, seed.length)) + i;
    h = Math.imul(h, 16777619) >>> 0;
    bars.push(1 + (h % 3));
  }
  let x = 0;
  return (
    <svg viewBox="0 0 32 120" preserveAspectRatio="none" className={className} aria-hidden="true">
      {bars.map((w, i) => {
        const r = <rect key={i} x={0} y={x} width={32} height={w} fill="currentColor" opacity={i % 7 === 0 ? 0.55 : 1} />;
        x += w + 1.2;
        return r;
      })}
    </svg>
  );
}

/** Wrapper that tilts its child in 3D toward the pointer and sweeps a glare across it. */
export function Tilt({ children, className = "", max = 9 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    ref.current.style.setProperty("--rx", `${(0.5 - py) * max}deg`);
    ref.current.style.setProperty("--ry", `${(px - 0.5) * max * 1.4}deg`);
    ref.current.style.setProperty("--gx", `${px * 100}%`);
    ref.current.style.setProperty("--gy", `${py * 100}%`);
  };
  const reset = () => {
    ref.current?.style.setProperty("--rx", "0deg");
    ref.current?.style.setProperty("--ry", "0deg");
  };
  return (
    <div className={`[perspective:1200px] ${className}`} onPointerMove={onMove} onPointerLeave={reset}>
      <div ref={ref} className="ez-tilt relative h-full">
        {children}
        <div className="ez-glare pointer-events-none absolute inset-0 rounded-[inherit]" />
      </div>
    </div>
  );
}

export type PassData = {
  code: string;
  title: string;
  passenger?: string;
  hiring?: boolean; // true = hiring now (lit up), false = not hiring (dimmed), undefined = neutral
  type?: string;
  designation?: string;
  applyBy?: string;
  shift: string;
  mode: string;
  exp: string;
  icon: AnyIcon;
  hook?: string;
  stamp?: ReactNode;
  footer?: ReactNode;
};

/** The boarding-pass card used for every role, and as the live preview inside the application form. */
export function BoardingPass({ d, compact = false, highlight = false }: { d: PassData; compact?: boolean; highlight?: boolean }) {
  const dim = d.hiring === false && !highlight;
  const lit = d.hiring === true || highlight;
  return (
    <div
      className={`ez-pass relative flex h-full overflow-hidden rounded-[22px] border backdrop-blur-xl transition-all duration-500 ${
        highlight
          ? "border-brand-500/70 bg-ink-900/80 shadow-[0_0_60px_-12px_rgba(255,89,13,0.65)]"
          : lit
            ? "ez-live border-brand-500/60 bg-ink-900/80 shadow-[0_0_50px_-16px_rgba(255,89,13,0.7)] group-hover:border-brand-400"
            : "border-white/[0.06] bg-ink-900/40 opacity-[0.62] grayscale group-hover:opacity-90 group-hover:grayscale-[0.4]"
      }`}
    >
      {/* holo sheen */}
      {!dim && <div className="ez-holo pointer-events-none absolute inset-0 opacity-40" />}
      {/* main section */}
      <div className={`relative flex min-w-0 flex-1 flex-col [&>*]:shrink-0 ${compact ? "p-5" : "p-6 sm:p-7"}`}>
        <div className="flex items-center justify-between gap-3">
          {d.hiring === true ? (
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/50 bg-brand-500/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.28em] text-brand-200">
              <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" /></span>
              Now hiring
            </span>
          ) : d.hiring === false ? (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.28em] text-white/45">
              <span className="h-2 w-2 rounded-full bg-white/25" /> Not hiring right now
            </span>
          ) : (
            <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-white/40">eSeller Zone · Boarding pass</span>
          )}
          <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl border ${dim ? "border-white/10 bg-white/[0.03] text-white/50" : "border-brand-500/30 bg-brand-500/10 text-brand-400"}`}>
            <Icon name={d.icon} className="h-[18px] w-[18px]" />
          </span>
        </div>
        <div className={`flex items-end gap-3 ${compact ? "mt-3" : "mt-5"}`}>
          <span className={`font-display font-bold leading-none tracking-tight text-white ${compact ? "text-3xl" : "text-4xl sm:text-5xl"}`}>{d.code.split("-")[0]}</span>
          <svg viewBox="0 0 60 12" className="mb-2 h-3 w-14 shrink-0 text-brand-500" aria-hidden="true">
            <path d="M0 6h52" stroke="currentColor" strokeDasharray="3 3" strokeWidth="1.4" />
            <path d="M52 1l7 5-7 5z" fill="currentColor" />
          </svg>
          <span className={`font-display font-bold leading-none tracking-tight text-outline ${compact ? "text-3xl" : "text-4xl sm:text-5xl"}`}>{d.code.split("-")[1]}</span>
        </div>
        <h3 className={`mt-4 font-display font-semibold leading-tight text-white ${compact ? "text-lg" : "text-xl sm:text-2xl"}`}>{d.title}</h3>
        {d.designation && d.hiring && (
          <p className={`mt-1.5 font-medium leading-snug text-brand-300 ${compact ? "text-sm" : "text-sm sm:text-base"}`}>Looking for: {d.designation}</p>
        )}
        {d.applyBy && d.hiring && (
          <p className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/75">
            <Icon name="clock" className="h-3 w-3 text-brand-400" /> Apply by {d.applyBy}
          </p>
        )}
        {d.passenger !== undefined && (
          <p className="mt-1 truncate font-mono text-xs uppercase tracking-[0.2em] text-brand-300">Passenger · {d.passenger || "Your name"}</p>
        )}
        {d.hook && <p className="mt-3 text-sm leading-relaxed text-white/55">{d.hook}</p>}
        <dl className={`mt-auto grid grid-cols-2 gap-x-4 gap-y-3 border-t border-dashed border-white/10 pt-4 ${compact ? "mt-4" : "mt-6"}`}>
          {[
            ["Type", d.type ?? "Full-time"],
            ["Experience", d.exp],
            ["Work mode", d.mode],
            ["Shift", d.shift],
          ].map(([k, v]) => (
            <div key={k} className="min-w-0">
              <dt className="font-mono text-[9px] uppercase tracking-[0.28em] text-white/35">{k}</dt>
              <dd className="mt-1 text-xs font-medium leading-snug text-white/85">{v}</dd>
            </div>
          ))}
        </dl>
        {d.footer}
      </div>
      {/* perforation */}
      <div className="relative w-px shrink-0">
        <span className="absolute -left-3 -top-3 h-6 w-6 rounded-full border border-white/10 bg-ink-950" />
        <span className="absolute -bottom-3 -left-3 h-6 w-6 rounded-full border border-white/10 bg-ink-950" />
        <span className="absolute inset-y-4 left-0 border-l border-dashed border-white/15" />
      </div>
      {/* stub */}
      <div className={`relative flex shrink-0 flex-col items-center justify-between ${compact ? "w-16 py-5" : "w-20 py-6 sm:w-24"}`}>
        <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-white/35 [writing-mode:vertical-rl]">{d.code}</span>
        <Barcode seed={d.code + (d.passenger ?? "")} className="h-24 w-7 text-white/70 sm:h-28" />
        <span className={`font-mono text-[9px] uppercase tracking-[0.3em] [writing-mode:vertical-rl] ${dim ? "text-white/35" : "text-brand-400"}`}>{d.hiring === false ? "Waitlist" : "Seat open"}</span>
      </div>
      {d.stamp}
    </div>
  );
}
