"use client";
import { useEffect, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { priceParts, type Package } from "@/lib/packages";
import { site } from "@/lib/site";
import { sendForm } from "@/lib/form";
import { Icon } from "./Icon";

export const CUSTOM = "Custom package";

const field =
  "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white placeholder:text-white/30 outline-none transition focus:border-brand-500/70 focus:bg-white/[0.06]";

/** Pop-up request form for a service package. Every submission is emailed to info@esellerzone.com. */
export function PackageRequest({
  open, onClose, serviceTitle, packages, initial,
}: { open: boolean; onClose: () => void; serviceTitle: string; packages: Package[]; initial: string }) {
  const [mounted, setMounted] = useState(false);
  const [choice, setChoice] = useState(initial);
  const [picked, setPicked] = useState<string[]>([]);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error" | "invalid">("idle");

  useEffect(() => setMounted(true), []);
  useEffect(() => { if (open) { setChoice(initial); setState("idle"); setPicked([]); } }, [open, initial]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.classList.add("lenis-stopped");
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; document.documentElement.classList.remove("lenis-stopped"); window.removeEventListener("keydown", onKey); };
  }, [open, onClose]);

  const pkg = packages.find((p) => p.name === choice);
  const isCustom = choice === CUSTOM;
  // Everything offered across this service's packages, for building a custom package.
  const allFeatures = Array.from(new Set(packages.flatMap((p) => p.details)));

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (d.website_url) return; // spam trap
    if (isCustom && picked.length === 0 && !d.message?.trim()) { setState("invalid"); return; }
    setState("sending");
    const ok = await sendForm(`Package request: ${serviceTitle}, ${choice} (${d.name})`, {
      Name: d.name,
      Email: d.email,
      "Phone / WhatsApp": d.phone,
      "Company / website": d.company,
      Service: serviceTitle,
      "Requested package": isCustom ? CUSTOM : `${choice} (${pkg ? `${priceParts(pkg.price).amount} ${priceParts(pkg.price).label}` : ""})`,
      "Package includes": isCustom ? "" : (pkg?.details ?? []).map((x) => `• ${x}`).join("\n"),
      "Custom package: selected items": isCustom ? picked.map((x) => `• ${x}`).join("\n") : "",
      "Budget range": d.budget,
      "Ideal start": d.timeline,
      Message: d.message,
      Page: window.location.href,
    });
    setState(ok ? "done" : "error");
  };

  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[120] flex items-end justify-center bg-ink-950/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
        >
          <motion.div
            role="dialog" aria-modal="true" aria-labelledby="pkg-req-title"
            data-lenis-prevent
            initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-h-[92svh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-t-3xl border border-white/10 bg-ink-900 p-6 shadow-2xl sm:rounded-3xl sm:p-8"
          >
            <button type="button" onClick={onClose} aria-label="Close" className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-white/70 hover:text-white">
              <span className="text-xl leading-none">×</span>
            </button>

            {state === "done" ? (
              <div className="py-10 text-center">
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-brand-500 text-ink-950"><Icon name="check" className="h-8 w-8" /></div>
                <h3 className="mt-6 font-display text-2xl font-semibold text-white">Request received.</h3>
                <p className="mx-auto mt-3 max-w-sm text-white/60">Thanks! We&apos;ve got your {serviceTitle.toLowerCase()} request and will get back to you within one business day.</p>
                <button type="button" onClick={onClose} className="btn-ghost mt-8">Close</button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-4">
                <div className="pr-12">
                  <p className="text-xs uppercase tracking-[0.2em] text-brand-400">{serviceTitle}</p>
                  <h3 id="pkg-req-title" className="mt-2 font-display text-2xl font-semibold text-white">Request a package</h3>
                  <p className="mt-1 text-sm text-white/50">Fill in your details and we&apos;ll confirm scope, timeline and next steps.</p>
                </div>

                <label className="block">
                  <span className="mb-2 block text-sm text-white/60">Package</span>
                  <select name="package" value={choice} onChange={(e) => setChoice(e.target.value)} className={`${field} [&>option]:bg-ink-900`}>
                    {packages.map((p) => <option key={p.name} value={p.name}>{p.name} ({priceParts(p.price).amount} {priceParts(p.price).short})</option>)}
                    <option value={CUSTOM}>{CUSTOM}</option>
                  </select>
                </label>

                {pkg && (
                  <details className="rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-sm">
                    <summary className="cursor-pointer text-white/70">What&apos;s included in {pkg.name} ({pkg.details.length} items)</summary>
                    <ul className="mt-3 space-y-1.5">
                      {pkg.details.map((x) => <li key={x} className="flex gap-2 text-white/55"><span className="mt-2 h-1 w-1 shrink-0 bg-brand-500" />{x}</li>)}
                    </ul>
                  </details>
                )}

                {isCustom && (
                  <fieldset className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                    <legend className="px-1 text-sm text-white/70">Pick what you need</legend>
                    <div className="mt-1 grid max-h-64 gap-2 overflow-y-auto pr-1 sm:grid-cols-2">
                      {allFeatures.map((x) => (
                        <label key={x} className="flex cursor-pointer items-start gap-2.5 rounded-lg p-1.5 text-sm text-white/65 hover:bg-white/[0.04]">
                          <input
                            type="checkbox"
                            checked={picked.includes(x)}
                            onChange={(e) => setPicked((v) => (e.target.checked ? [...v, x] : v.filter((y) => y !== x)))}
                            className="mt-0.5 h-4 w-4 shrink-0 accent-[#FF590D]"
                          />
                          {x}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block"><span className="mb-2 block text-sm text-white/60">Full name *</span><input required name="name" autoComplete="name" className={field} placeholder="Jane Smith" /></label>
                  <label className="block"><span className="mb-2 block text-sm text-white/60">Email *</span><input required type="email" name="email" autoComplete="email" className={field} placeholder="you@company.com" /></label>
                  <label className="block"><span className="mb-2 block text-sm text-white/60">Phone / WhatsApp</span><input name="phone" autoComplete="tel" className={field} placeholder="+1 555 000 0000" /></label>
                  <label className="block"><span className="mb-2 block text-sm text-white/60">Company or website</span><input name="company" className={field} placeholder="yourbrand.com" /></label>
                  <label className="block">
                    <span className="mb-2 block text-sm text-white/60">Budget range</span>
                    <select name="budget" defaultValue="" className={`${field} [&>option]:bg-ink-900`}>
                      <option value="">Prefer not to say</option>
                      <option>Under $1,000</option><option>$1,000 to $3,000</option><option>$3,000 to $7,000</option><option>$7,000+</option>
                    </select>
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm text-white/60">Ideal start</span>
                    <select name="timeline" defaultValue="" className={`${field} [&>option]:bg-ink-900`}>
                      <option value="">Flexible</option>
                      <option>As soon as possible</option><option>Within a month</option><option>In 1 to 3 months</option>
                    </select>
                  </label>
                </div>
                <label className="block">
                  <span className="mb-2 block text-sm text-white/60">{isCustom ? "Describe what you need" : "Anything else we should know?"}</span>
                  <textarea name="message" rows={4} className={field} placeholder={isCustom ? "Goals, platforms, quantities, deadlines…" : "Goals, current setup, questions…"} />
                </label>
                <input type="text" name="website_url" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

                <button disabled={state === "sending"} className="btn-primary w-full disabled:opacity-60">
                  {state === "sending" ? "Sending…" : "Send request"} <Icon name="arrow" className="h-4 w-4" />
                </button>
                {state === "invalid" && <p className="text-sm text-red-400">Pick at least one item or describe what you need.</p>}
                {state === "error" && <p className="text-sm text-red-400">Something went wrong. Please try again or email us at {site.email}.</p>}
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
