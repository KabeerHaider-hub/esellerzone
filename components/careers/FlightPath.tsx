"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Icon } from "../Icon";

const STEPS = [
  { t: "Apply", d: "Pick a department and send your details in about three minutes. CV optional." },
  { t: "We review", d: "A real person on our team reads every application. No bots deciding your future." },
  { t: "Intro chat", d: "If you're a fit, we'll call or message to get to know you and talk timings." },
  { t: "Skills check", d: "For some departments, a short practical task or a walk through your portfolio." },
  { t: "Welcome aboard", d: "Offer, onboarding and your first real project with the crew." },
];

/** Hiring steps on a flight path; the plane flies along as you scroll. */
export function FlightPath() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const pct = useTransform(p, (v) => `${Math.min(100, Math.max(0, v * 100))}%`);

  return (
    <div ref={ref} className="relative mt-14">
      {/* track: horizontal on desktop, vertical on mobile */}
      <div className="absolute left-[22px] top-0 h-full w-px bg-white/10 lg:left-0 lg:top-[22px] lg:h-px lg:w-full" />
      <motion.div style={{ height: pct }} className="absolute left-[22px] top-0 w-px bg-gradient-to-b from-brand-500/0 via-brand-500 to-brand-400 lg:hidden" />
      <motion.div style={{ width: pct }} className="absolute left-0 top-[22px] hidden h-px bg-gradient-to-r from-brand-500/0 via-brand-500 to-brand-400 lg:block" />
      <motion.div style={{ left: pct }} className="absolute top-[10px] hidden -translate-x-1/2 text-brand-400 drop-shadow-[0_0_10px_rgba(255,89,13,0.9)] lg:block" aria-hidden="true">
        <Icon name="plane" className="h-6 w-6 rotate-45" />
      </motion.div>

      <ol className="relative grid gap-10 lg:grid-cols-5 lg:gap-6">
        {STEPS.map((s, i) => (
          <motion.li
            key={s.t}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="relative flex gap-5 lg:block"
          >
            <span className="relative z-[1] grid h-11 w-11 shrink-0 place-items-center rounded-full border border-brand-500/50 bg-ink-950 font-mono text-sm text-brand-300 shadow-[0_0_20px_-4px_rgba(255,89,13,0.7)]">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="lg:mt-6 lg:pr-4">
              <h3 className="font-display text-xl font-semibold text-white">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{s.d}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
