"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { baseRoles as roles } from "@/lib/careers";
import { useRoles } from "./useRoles";
import { Icon } from "../Icon";

/**
 * Hero visual for /careers/: a slowly turning sphere of particles where every open role is a glowing
 * star joined to its neighbours, like a constellation. Role names float next to their star and link to
 * the role. Drag (or move the mouse) to turn it. Canvas 2D, pauses when off screen.
 */
export function CrewConstellation() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const labels = useRef<(HTMLAnchorElement | null)[]>([]);
  const hovered = useRef<number>(-1);
  const [active, setActive] = useState(-1);
  const live = useRoles();
  const hiringRef = useRef<boolean[]>(live.map((r) => r.hiring));
  hiringRef.current = live.map((r) => r.hiring);

  useEffect(() => {
    const cv = canvas.current!, box = wrap.current!;
    const ctx = cv.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, R = 0, dpr = 1;

    // Fibonacci sphere for even spacing.
    const fib = (n: number, i: number) => {
      const y = 1 - ((i + 0.5) / n) * 2, r = Math.sqrt(1 - y * y), t = i * Math.PI * (3 - Math.sqrt(5));
      return [Math.cos(t) * r, y, Math.sin(t) * r] as const;
    };
    const dust = Array.from({ length: 700 }, (_, i) => {
      const [x, y, z] = fib(700, i);
      const k = 0.96 + Math.random() * 0.08;
      return { x: x * k, y: y * k, z: z * k, s: Math.random() };
    });
    const ring = Array.from({ length: 260 }, (_, i) => {
      const a = (i / 260) * Math.PI * 2, rr = 1.45 + (Math.random() - 0.5) * 0.08;
      return { x: Math.cos(a) * rr, y: (Math.random() - 0.5) * 0.03, z: Math.sin(a) * rr };
    });
    const nodes = roles.map((_, i) => {
      const [x, y, z] = fib(roles.length, i);
      return { x: x * 1.02, y: y * 0.92, z: z * 1.02 };
    });
    // Each star links to its two nearest neighbours.
    const links: [number, number][] = [];
    nodes.forEach((a, i) => {
      nodes
        .map((b, j) => ({ j, d: (a.x - b.x) ** 2 + (a.y - b.y) ** 2 + (a.z - b.z) ** 2 }))
        .filter((o) => o.j !== i)
        .sort((p, q) => p.d - q.d)
        .slice(0, 2)
        .forEach(({ j }) => { if (!links.some(([p, q]) => (p === j && q === i))) links.push([i, j]); });
    });

    const resize = () => {
      const r = box.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = r.width; H = r.height; R = Math.min(W, H) * 0.34;
      cv.width = W * dpr; cv.height = H * dpr;
      cv.style.width = `${W}px`; cv.style.height = `${H}px`;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(box);

    let yaw = 0.6, pitch = -0.25, tYaw = 0, tPitch = -0.25, spin = 0;
    let drag: { x: number; y: number; yaw: number; pitch: number } | null = null;
    const onDown = (e: PointerEvent) => { drag = { x: e.clientX, y: e.clientY, yaw: spin, pitch: tPitch }; };
    const onMove = (e: PointerEvent) => {
      const r = box.getBoundingClientRect();
      if (drag) {
        spin = drag.yaw + (e.clientX - drag.x) * 0.008;
        tPitch = Math.max(-0.9, Math.min(0.9, drag.pitch + (e.clientY - drag.y) * 0.005));
      } else if (e.pointerType === "mouse") {
        tYaw = ((e.clientX - r.left) / r.width - 0.5) * 0.6;
        tPitch = -0.25 + ((e.clientY - r.top) / r.height - 0.5) * 0.5;
      }
    };
    const onUp = () => { drag = null; };
    box.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);

    const project = (p: { x: number; y: number; z: number }) => {
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      const x1 = p.x * cy - p.z * sy, z1 = p.x * sy + p.z * cy;
      const y2 = p.y * cp - z1 * sp, z2 = p.y * sp + z1 * cp;
      const f = 3.2 / (3.2 - z2);
      return { x: W / 2 + x1 * R * f, y: H / 2 + y2 * R * f, z: z2, f };
    };

    let raf = 0, visible = true, last = performance.now(), t = 0;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { last = performance.now(); raf = requestAnimationFrame(frame); } });
    io.observe(box);

    function frame(now: number) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now; t += dt;
      if (!drag && hovered.current < 0 && !reduce) spin += dt * 0.12;
      yaw += (spin + tYaw - yaw) * 0.06;
      pitch += (tPitch - pitch) * 0.06;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      // core glow
      const g = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, R * 1.5);
      g.addColorStop(0, "rgba(255,89,13,0.16)");
      g.addColorStop(0.5, "rgba(255,89,13,0.04)");
      g.addColorStop(1, "rgba(255,89,13,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      for (const p of dust) {
        const q = project(p);
        const a = 0.12 + (q.z + 1) * 0.28 + Math.sin(t * 2 + p.s * 20) * 0.06;
        ctx.fillStyle = `rgba(255,255,255,${a})`;
        const s = (0.6 + p.s * 0.9) * q.f;
        ctx.fillRect(q.x - s / 2, q.y - s / 2, s, s);
      }
      for (const p of ring) {
        const q = project(p);
        ctx.fillStyle = `rgba(255,120,56,${0.15 + (q.z + 1.5) * 0.18})`;
        ctx.fillRect(q.x, q.y, 1.2 * q.f, 1.2 * q.f);
      }

      const P = nodes.map(project);
      ctx.lineWidth = 1;
      for (const [i, j] of links) {
        const a = P[i], b = P[j];
        const hot = hovered.current === i || hovered.current === j;
        const alpha = hot ? 0.9 : 0.08 + ((a.z + b.z) / 2 + 1) * 0.16;
        ctx.strokeStyle = `rgba(255,89,13,${alpha})`;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        // a pulse travelling along the link
        const k = (t * 0.35 + i * 0.13) % 1;
        ctx.fillStyle = `rgba(255,200,170,${alpha})`;
        ctx.beginPath(); ctx.arc(a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k, 1.4, 0, Math.PI * 2); ctx.fill();
      }
      P.forEach((q, i) => {
        const front = (q.z + 1) / 2;
        const hot = hovered.current === i;
        const live = hiringRef.current[i];
        if (live) {
          // hiring now: big pulsing beacon
          const pulse = 0.5 + 0.5 * Math.sin(t * 3 + i);
          const r = (hot ? 8 : 5 + front * 3) * q.f;
          const halo = ctx.createRadialGradient(q.x, q.y, 0, q.x, q.y, r * (6 + pulse * 2));
          halo.addColorStop(0, `rgba(255,89,13,${0.5 + front * 0.45})`);
          halo.addColorStop(1, "rgba(255,89,13,0)");
          ctx.fillStyle = halo;
          ctx.beginPath(); ctx.arc(q.x, q.y, r * (6 + pulse * 2), 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = `rgba(255,120,56,${(1 - pulse) * 0.8 * (0.3 + front)})`;
          ctx.beginPath(); ctx.arc(q.x, q.y, r * (1.2 + pulse * 2.4), 0, Math.PI * 2); ctx.stroke();
          ctx.fillStyle = "#fff";
          ctx.beginPath(); ctx.arc(q.x, q.y, r * 0.6, 0, Math.PI * 2); ctx.fill();
        } else {
          // not hiring: a faint grey star
          const r = (hot ? 5 : 2.5 + front * 1.5) * q.f;
          ctx.fillStyle = hot ? "rgba(255,255,255,0.9)" : `rgba(200,200,210,${0.2 + front * 0.35})`;
          ctx.beginPath(); ctx.arc(q.x, q.y, r * 0.55, 0, Math.PI * 2); ctx.fill();
        }

        const el = labels.current[i];
        if (el) {
          const right = q.x > W / 2;
          el.style.transform = `translate3d(${q.x + (right ? 14 : -14)}px, ${q.y}px, 0) translate(${right ? "0" : "-100%"}, -50%)`;
          const o = Math.max(0.08, front * 1.1 - 0.15);
          el.style.opacity = String(hot ? 1 : live ? o : o * 0.55);
          el.style.zIndex = String(Math.round(front * 100));
          el.style.pointerEvents = front > 0.45 ? "auto" : "none";
        }
      });

      if (visible && !document.hidden) raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    const onVis = () => { if (!document.hidden && visible) { last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); } };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      box.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  const setHover = (i: number) => { hovered.current = i; setActive(i); };

  return (
    <div ref={wrap} className="relative h-full w-full touch-pan-y select-none" data-cursor>
      <canvas ref={canvas} className="absolute inset-0" aria-hidden="true" />
      <nav aria-label="Open roles" className="absolute inset-0">
        {roles.map((r, i) => (
          <Link
            key={r.slug}
            href={`/careers/${r.slug}/`}
            ref={(el) => { labels.current[i] = el; }}
            onPointerEnter={() => setHover(i)}
            onPointerLeave={() => setHover(-1)}
            onFocus={() => setHover(i)}
            onBlur={() => setHover(-1)}
            className={`absolute left-0 top-0 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-medium backdrop-blur-md transition-colors sm:text-xs ${
              active === i
                ? "border-brand-500 bg-brand-500 text-ink-950"
                : live[i]?.hiring
                  ? "border-brand-500/60 bg-brand-500/15 text-white shadow-[0_0_20px_-6px_rgba(255,89,13,0.9)]"
                  : "border-white/10 bg-ink-950/60 text-white/50"
            }`}
            style={{ opacity: 0 }}
          >
            <Icon name={r.icon} className="h-3 w-3" />
            {r.title}
            {live[i]?.hiring && <span className="ml-1 rounded-full bg-brand-500 px-1.5 py-px text-[9px] font-semibold uppercase tracking-wider text-ink-950">Hiring</span>}
          </Link>
        ))}
      </nav>
    </div>
  );
}
