"use client";
import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/** Hero text block that drifts up and fades away as you scroll past. */
export function HeroCopy({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, -160]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);
  return (
    <motion.div ref={ref} style={{ y, opacity }} className="container-x relative pt-36 sm:pt-44">
      {children}
    </motion.div>
  );
}

/** Simple timed entrance for hero elements. */
export function FadeIn({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    // Plain CSS animation: it starts with the first paint instead of waiting for JavaScript to load,
    // so the hero text (Google's "largest contentful paint") shows almost immediately.
    <div className={`hero-fade ${className}`} style={{ animationDelay: `${delay}s` }}>
      {children}
    </div>
  );
}
