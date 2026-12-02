"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { priceParts, type CompareRow, type Package } from "@/lib/packages";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { PackageRequest, CUSTOM } from "./PackageRequest";

const gridCols = (n: number) => (n === 4 ? "md:grid-cols-2 xl:grid-cols-4" : n === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3");

/** Package cards (each with a "View full package" toggle), a custom package card, and a comparison chart. */
export function Packages({ packages, compare, serviceTitle }: { packages: Package[]; compare: CompareRow[]; serviceTitle: string }) {
  const [req, setReq] = useState<string | null>(null);
  return (
    <>
      <PackageRequest open={req !== null} onClose={() => setReq(null)} serviceTitle={serviceTitle} packages={packages} initial={req ?? packages[0].name} />
      <div className={`mt-14 grid items-start gap-5 ${gridCols(packages.length)}`}>
        {packages.map((p, i) => <PackageCard key={p.name} p={p} i={i} onRequest={() => setReq(p.name)} />)}
      </div>

      <Reveal>
        <div className="relative mt-5 flex flex-col items-start gap-6 overflow-hidden rounded-3xl border border-dashed border-brand-500/50 bg-white/[0.02] p-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-brand-400">Custom package</p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-white">Create your own custom package</h3>
            <p className="mt-2 max-w-xl text-sm text-white/55">Need something different? Pick exactly what you need and we&apos;ll build a package and quote around it.</p>
          </div>
          <button type="button" onClick={() => setReq(CUSTOM)} className="btn-primary shrink-0">Build my package <Icon name="arrow" className="h-4 w-4" /></button>
        </div>
      </Reveal>

      {compare.length > 0 && <CompareChart packages={packages} rows={compare} onRequest={setReq} />}
    </>
  );
}

function PackageCard({ p, i, onRequest }: { p: Package; i: number; onRequest: () => void }) {
  const [open, setOpen] = useState(false);
  const featured = !!p.popular;
  return (
    <Reveal delay={i * 0.06}>
      <div className={`relative flex h-full flex-col rounded-3xl border p-7 ${featured ? "border-brand-500/60 bg-gradient-to-b from-brand-500/15 to-ink-900 shadow-[0_0_60px_-20px_rgba(255,89,13,0.7)]" : "border-white/10 bg-white/[0.03]"}`}>
        {featured && <span className="absolute -top-3 left-7 rounded-full bg-brand-500 px-3 py-1 text-xs font-semibold text-ink-950">Most popular</span>}
        <h3 className="font-display text-xl font-semibold text-white">{p.name}</h3>
        <p className="mt-1 text-sm text-white/50">Ideal for {p.ideal.charAt(0).toLowerCase() + p.ideal.slice(1)}</p>
        <p className="mt-6 text-xs uppercase tracking-[0.2em] text-white/40">Starting at</p>
        <p className="mt-1 flex items-baseline gap-2"><span className="h-display text-4xl">{priceParts(p.price).amount}</span><span className="text-sm text-white/50">{priceParts(p.price).label}</span></p>
        <ul className="mt-7 space-y-3 text-sm">
          {p.highlights.map((f) => (
            <li key={f} className="flex gap-3 text-white/75"><Icon name="check" className="h-5 w-5 shrink-0 text-brand-500" />{f}</li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="mt-6 inline-flex items-center gap-2 self-start text-sm font-medium text-brand-400 transition hover:text-brand-300"
        >
          {open ? "Hide full package" : "View full package"}
          <span className={`grid h-5 w-5 place-items-center rounded-full border border-brand-500/60 text-xs leading-none transition ${open ? "rotate-45" : ""}`}>+</span>
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-4 border-t border-white/10 pt-4">
                <p className="text-xs uppercase tracking-[0.2em] text-white/40">Everything included</p>
                <ul className="mt-3 space-y-2.5 text-sm">
                  {p.details.map((d) => (
                    <li key={d} className="flex gap-3 text-white/65"><span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-brand-500" />{d}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex-1" />
        <button type="button" onClick={onRequest} className={`${featured ? "btn-primary" : "btn-ghost"} mt-7 w-full`}>Get started</button>
      </div>
    </Reveal>
  );
}

function Cell({ v }: { v: string | boolean }) {
  if (v === true) return <span className="inline-flex"><Icon name="check" className="mx-auto h-5 w-5 text-brand-500" /><span className="sr-only">Included</span></span>;
  if (v === false) return <span className="text-white/20">—<span className="sr-only">Not included</span></span>;
  return <span className="text-white/75">{v}</span>;
}

function CompareChart({ packages, rows, onRequest }: { packages: Package[]; rows: CompareRow[]; onRequest: (name: string) => void }) {
  const pop = packages.findIndex((p) => p.popular);
  const col = (i: number) => (i === pop ? "bg-brand-500/[0.07]" : "");
  return (
    <Reveal>
      <div id="compare" className="mt-20 scroll-mt-28">
        <h3 className="text-center font-display text-2xl font-semibold text-white sm:text-3xl">Compare packages</h3>
        <p className="mt-2 text-center text-sm text-white/50">See what each package includes, side by side.</p>
        <div className="mt-8 overflow-x-auto rounded-3xl border border-white/10 bg-white/[0.02]">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-white/10">
                <th scope="col" className="sticky left-0 z-10 w-36 bg-ink-900 px-4 py-5 text-left text-xs sm:w-56 sm:px-5 font-medium uppercase tracking-[0.2em] text-white/40">Package</th>
                {packages.map((p, i) => (
                  <th key={p.name} scope="col" className={`min-w-[8rem] px-3 py-5 text-center align-bottom sm:px-4 ${col(i)}`}>
                    {i === pop && <span className="mb-2 inline-block rounded-full bg-brand-500 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-ink-950">Popular</span>}
                    <span className="block font-display text-base font-semibold text-white">{p.name}</span>
                    <span className="mt-1 block font-display text-lg text-brand-400">{priceParts(p.price).amount}</span>
                    <span className="block text-[11px] font-normal text-white/45">{priceParts(p.price).label}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                  <tr key={r.label} className="border-b border-white/5 last:border-0">
                    <th scope="row" className="sticky left-0 z-10 bg-ink-900 px-4 py-3.5 text-left text-[13px] font-normal text-white/60 sm:px-5 sm:text-sm">{r.label}</th>
                    {r.values.map((v, i) => (
                      <td key={i} className={`px-3 py-3.5 text-center sm:px-4 ${col(i)}`}><Cell v={v} /></td>
                    ))}
                  </tr>
              ))}
              <tr>
                <th scope="row" className="sticky left-0 z-10 bg-ink-900 px-5 py-5" />
                {packages.map((p, i) => (
                  <td key={p.name} className={`px-4 py-5 text-center ${col(i)}`}>
                    <button type="button" onClick={() => onRequest(p.name)} className={`${i === pop ? "btn-primary" : "btn-ghost"} !px-4 !py-2 text-xs`}>Choose</button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-center text-xs text-white/35 md:hidden">Swipe the table sideways to see every package.</p>
      </div>
    </Reveal>
  );
}
