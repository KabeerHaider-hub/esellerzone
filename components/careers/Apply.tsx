"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode, type DragEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { workModes, NOT_HIRING_NOTE, experienceLevels, meetsExperience, startOptions, CAMPAIGN, campaignLive, CV_MAX_BYTES, CV_EXT, type Role } from "@/lib/careers";
import { site } from "@/lib/site";
import { Icon } from "../Icon";
import { getLenis } from "../Experience";
import { BoardingPass } from "./Pass";
import { useRoles } from "./useRoles";

/* ------------------------------------------------------------------ context */

const Ctx = createContext<(slug?: string) => void>(() => {});
export const useApply = () => useContext(Ctx);

/** Wrap a careers page in this; any ApplyButton inside opens the application with that role picked. */
export function ApplyProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState<null | { slug?: string }>(null);
  const [brief, setBrief] = useState(false);
  const start = useCallback((slug?: string) => {
    // During the hiring campaign, "Apply now" on the Marketplace card first shows the job brief,
    // unless the visitor has already opened the role's page or seen the brief.
    if (slug === CAMPAIGN.slug && campaignLive(Date.now()) && !briefSeen()) return setBrief(true);
    setOpen({ slug });
  }, []);
  return (
    <Ctx.Provider value={start}>
      <BriefCtx.Provider value={{ open: brief, show: () => setBrief(true), close: () => { markBriefSeen(); setBrief(false); }, apply: () => { markBriefSeen(); setBrief(false); setOpen({ slug: CAMPAIGN.slug }); } }}>
        {children}
      </BriefCtx.Provider>
      <AnimatePresence>{open && <ApplyFlight key="apply" initialSlug={open.slug} onClose={() => setOpen(null)} />}</AnimatePresence>
    </Ctx.Provider>
  );
}

const SEEN_KEY = `ez-seen-${CAMPAIGN.slug}`;
const BRIEF_KEY = `ez-campaign-dismissed-${CAMPAIGN.slug}`;
function briefSeen() {
  try { return !!(localStorage.getItem(SEEN_KEY) || sessionStorage.getItem(BRIEF_KEY)); } catch { return false; }
}
function markBriefSeen() {
  try { sessionStorage.setItem(BRIEF_KEY, "1"); } catch {}
}
/** State of the campaign job brief pop-up (rendered by CampaignPopup). */
export const BriefCtx = createContext({ open: false, show: () => {}, close: () => {}, apply: () => {} });
export const briefWasSeen = briefSeen;

export function ApplyButton({ slug, children, className = "btn-primary" }: { slug?: string; children: ReactNode; className?: string }) {
  const apply = useApply();
  return (
    <button type="button" onClick={() => apply(slug)} className={className}>
      {children}
    </button>
  );
}

/* ------------------------------------------------------------------ form */

type Data = {
  role: string; mode: string; name: string; email: string; phone: string; location: string;
  experience: string; learned: string; portfolio: string; start: string; note: string;
};

const STEPS = [
  { key: "seat", label: "Choose your seat", sub: "Which department, and how you'd like to work." },
  { key: "you", label: "Who's boarding", sub: "So we know who you are and how to reach you." },
  { key: "log", label: "Flight log", sub: "Your experience so far. Zero counts." },
  { key: "cargo", label: "Cargo", sub: "Your CV and a few words about you." },
] as const;

const field =
  "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white placeholder:text-white/30 outline-none transition focus:border-brand-500/70 focus:bg-white/[0.06]";
const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.trim());
const fmtSize = (n: number) => (n > 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);

function ApplyFlight({ initialSlug, onClose }: { initialSlug?: string; onClose: () => void }) {
  const roles = useRoles();
  const initial = roles.find((r) => r.slug === initialSlug);
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [d, setD] = useState<Data>({
    role: initial?.title ?? "", mode: "", name: "", email: "", phone: "", location: "",
    experience: "", learned: "", portfolio: "", start: "", note: "",
  });
  const [cv, setCv] = useState<File | null>(null);
  const [cvErr, setCvErr] = useState("");
  const [err, setErr] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [ticket] = useState(() => `EZ-${Math.random().toString(36).slice(2, 7).toUpperCase()}`);
  const honey = useRef<HTMLInputElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const set = (k: keyof Data) => (v: string) => setD((o) => ({ ...o, [k]: v }));
  const role: Role | undefined = roles.find((r) => r.title === d.role);

  // Keep mode and experience valid for the chosen department (e.g. on-site only, 2+ years).
  useEffect(() => {
    if (!role) return;
    setD((o) => ({
      ...o,
      mode: role.modes.length === 1 ? role.modes[0] : role.modes.includes(o.mode as never) ? o.mode : "",
      experience: o.experience && meetsExperience(role, o.experience) ? o.experience : "",
    }));
  }, [role]);

  // Lock page scroll (Lenis + native) while open; Esc closes.
  useEffect(() => {
    const lenis = getLenis();
    lenis?.stop();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => { lenis?.start(); document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [onClose]);

  useEffect(() => { panel.current?.scrollTo({ top: 0 }); setErr(""); }, [step]);

  const check = (s: number): string => {
    if (s === 0) {
      if (!d.role) return "Pick the department you're applying for.";
      if (!d.mode) return "Pick how you'd like to work.";
    }
    if (s === 1) {
      if (!d.name.trim()) return "Please add your full name.";
      if (!isEmail(d.email)) return "Please add a valid email address.";
      if (!d.phone.trim()) return "Please add a phone or WhatsApp number.";
      if (!d.location.trim()) return "Please add your city and country.";
    }
    if (s === 2) {
      if (!d.experience) return "Pick your years of experience.";
      if (!meetsExperience(role, d.experience)) return `This role needs at least ${role?.minYears} years of experience.`;
      if (d.experience === "No experience" && d.learned.trim().length < 20) return "Tell us a little about what you've learned or built (a couple of lines).";
      if (!/^(https?:\/\/)?[^\s.]+\.[^\s]{2,}$/i.test(d.portfolio.trim())) return "Please add a link to your portfolio, LinkedIn or GitHub.";
      if (!d.start) return "Let us know when you could start.";
    }
    if (s === 3) {
      if (!cv) return "Please attach your CV (PDF or Word, up to 4 MB).";
      if (d.note.trim().length < 20) return "Tell us a little about yourself (a couple of lines).";
    }
    return "";
  };

  const go = (to: number) => {
    if (to > step) {
      const e = check(step);
      if (e) return setErr(e);
    }
    setDir(to > step ? 1 : -1);
    setStep(to);
  };

  const pickFile = (f?: File | null) => {
    setCvErr("");
    if (!f) return;
    const ext = (f.name.match(/\.[a-z0-9]+$/i)?.[0] || "").toLowerCase();
    if (!CV_EXT.includes(ext)) return setCvErr("Please upload a PDF or Word file (.pdf, .doc, .docx).");
    if (f.size > CV_MAX_BYTES) return setCvErr(`That file is ${fmtSize(f.size)}. Please keep it under 4 MB.`);
    setCv(f);
  };
  const [dragging, setDragging] = useState(false);
  const onDrop = (e: DragEvent) => { e.preventDefault(); setDragging(false); pickFile(e.dataTransfer.files?.[0]); };

  const submit = async () => {
    for (let s = 0; s < STEPS.length; s++) {
      const e = check(s);
      if (e) { setDir(s > step ? 1 : -1); setStep(s); setErr(e); return; }
    }
    setState("sending");
    const fd = new FormData();
    Object.entries(d).forEach(([k, v]) => fd.append(k, v));
    fd.append("page", window.location.href);
    fd.append("ref", ticket);
    fd.append("_honey", honey.current?.value ?? "");
    if (cv) fd.append("cv", cv);
    try {
      const endpoint = process.env.NEXT_PUBLIC_CAREERS_ENDPOINT || `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/api/careers/`;
      const res = await fetch(endpoint, { method: "POST", body: fd });
      const json = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string };
      if (res.ok && json.success) setState("done");
      else { setState("error"); setErr(json.message || ""); }
    } catch {
      setState("error");
    }
  };

  const expLabel = d.experience ? (d.experience === "No experience" ? "Fresher" : d.experience) : "—";
  const pass = useMemo(
    () => ({
      code: role?.code ?? "EZ-00",
      title: role?.title ?? "Pick your department",
      passenger: d.name,
      hiring: role?.hiring,
      designation: role?.designation,
      applyBy: role?.applyBy,
      type: role?.type,
      mode: d.mode || "—",
      exp: expLabel,
      shift: role?.shift ?? "—",
      icon: role?.icon ?? ("spark" as const),
    }),
    [role, d.name, d.mode, expLabel],
  );

  return (
    <motion.div
      className="fixed inset-0 z-[120] flex bg-ink-950/90 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label="Apply for a role at eSeller Zone"
    >
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <button onClick={onClose} className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-ink-900/80 text-white/70 hover:text-white" aria-label="Close application">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}><path d="M6 6l12 12M18 6L6 18" /></svg>
      </button>

      <div className="relative mx-auto grid w-full max-w-7xl lg:grid-cols-[1fr_1.1fr]">
        {/* Live boarding pass */}
        <aside className="relative hidden flex-col justify-center px-10 lg:flex">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-brand-400">{state === "done" ? "Pass issued" : "Your pass is printing…"}</p>
          <h2 className="h-display mt-4 text-4xl leading-tight">
            {state === "done" ? <>Welcome to the <span className="text-gradient">boarding lounge.</span></> : <>Every answer <span className="text-gradient">prints your pass.</span></>}
          </h2>
          <motion.div
            className="mt-10 max-w-[560px]"
            animate={state === "sending" ? { y: [0, -6, 0], transition: { repeat: Infinity, duration: 0.9 } } : state === "done" ? { rotate: -2, y: 0 } : { rotate: 0, y: 0 }}
          >
            <BoardingPass d={{ ...pass, stamp: state === "done" ? <Stamp ticket={ticket} /> : null }} highlight />
          </motion.div>
          <ol className="mt-10 flex gap-2">
            {STEPS.map((s, i) => (
              <li key={s.key} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${state === "done" || i < step ? "bg-brand-500" : i === step ? "bg-brand-500/50" : "bg-white/10"}`} />
            ))}
          </ol>
        </aside>

        {/* Steps */}
        <div ref={panel} data-lenis-prevent className="relative flex max-h-[100svh] flex-col overflow-y-auto overscroll-contain px-5 pb-8 pt-20 sm:px-10 lg:border-l lg:border-white/10 lg:bg-ink-900/40">
          {state === "done" ? (
            <Done hiring={role?.hiring !== false} name={d.name} role={d.role} email={d.email} ticket={ticket} pass={pass} onClose={onClose} />
          ) : (
            <>
              {/* Mobile mini pass */}
              <div className="mb-6 lg:hidden"><BoardingPass d={pass} compact highlight /></div>

              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-white/40">
                <span className="text-brand-400">Step {step + 1}/{STEPS.length}</span>
                <span className="h-px flex-1 bg-white/10" />
              </div>
              <AnimatePresence mode="wait" custom={dir} initial={false}>
                <motion.div
                  key={step}
                  custom={dir}
                  initial={{ opacity: 0, x: dir * 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: dir * -40 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-4"
                >
                  <h3 className="h-display text-3xl sm:text-4xl">{STEPS[step].label}</h3>
                  <p className="mt-2 text-white/55">{step === 2 && role?.minYears ? "Your experience so far." : STEPS[step].sub}</p>

                  <div className="mt-8 space-y-6">
                    {step === 0 && (
                      <>
                        <Group label="Department">
                          <div className="grid gap-2 sm:grid-cols-2">
                            {roles.map((r) => (
                              <Choice key={r.slug} on={d.role === r.title} onClick={() => set("role")(r.title)}>
                                <Icon name={r.icon} className={`h-4 w-4 shrink-0 ${r.hiring ? "text-brand-400" : "text-white/35"}`} />
                                <span className="min-w-0">
                                  <span className={`block truncate text-sm font-medium ${r.hiring ? "text-white" : "text-white/60"}`}>{r.title}</span>
                                  <span className={`block text-[11px] ${r.hiring ? "text-brand-300" : "text-white/35"}`}>{r.hiring ? (r.designation ? `Hiring: ${r.designation}` : "Hiring now") : "Not hiring right now"}</span>
                                </span>
                              </Choice>
                            ))}
                          </div>
                          {role && !role.hiring && (
                            <p className="mt-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm leading-relaxed text-white/60">{NOT_HIRING_NOTE}</p>
                          )}
                        </Group>
                        <Group label="Preferred work mode">
                          <div className="grid grid-cols-3 gap-2">
                            {workModes.map((m) => {
                              const ok = !role || role.modes.includes(m);
                              return (
                                <Choice key={m} on={d.mode === m} onClick={() => set("mode")(m)} center disabled={!ok}>
                                  <span className={`text-sm font-medium ${ok ? "text-white" : "text-white/40"}`}>{m}</span>
                                </Choice>
                              );
                            })}
                          </div>
                          {role && role.modes.length < workModes.length && (
                            <p className="mt-3 text-sm text-brand-200">This role is {role.modes.join(" or ").toLowerCase()} only.</p>
                          )}
                        </Group>
                      </>
                    )}

                    {step === 1 && (
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Text label="Full name" value={d.name} onChange={set("name")} placeholder="Your full name" autoComplete="name" />
                        <Text label="Email" type="email" value={d.email} onChange={set("email")} placeholder="you@example.com" autoComplete="email" />
                        <Text label="Phone / WhatsApp" type="tel" value={d.phone} onChange={set("phone")} placeholder="+92 300 0000000" autoComplete="tel" />
                        <Text label="City & country" value={d.location} onChange={set("location")} placeholder="e.g. Lahore, Pakistan" autoComplete="address-level2" />
                      </div>
                    )}

                    {step === 2 && (
                      <>
                        {role?.minYears && (
                          <p className="flex items-center gap-3 rounded-xl border border-brand-500/40 bg-brand-500/10 px-4 py-3 text-sm font-medium text-brand-100">
                            <Icon name="check" className="h-4 w-4 shrink-0 text-brand-400" />
                            Minimum {role.minYears} years of experience required for this job.
                          </p>
                        )}
                        <Group label="Years of experience">
                          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                            {experienceLevels.map((x) => {
                              const ok = meetsExperience(role, x.label);
                              return (
                                <Choice key={x.value} on={d.experience === x.label} onClick={() => set("experience")(x.label)} disabled={!ok}>
                                  <span>
                                    <span className={`block text-sm font-medium ${ok ? "text-white" : "text-white/40"}`}>{x.label}</span>
                                    <span className="block text-[11px] text-white/45">{ok ? x.sub : `Needs ${role?.minYears}+ years`}</span>
                                  </span>
                                </Choice>
                              );
                            })}
                          </div>
                        </Group>
                        <AnimatePresence initial={false}>
                          {d.experience === "No experience" && (
                            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                              <div className="rounded-2xl border border-brand-500/30 bg-brand-500/[0.06] p-4">
                                <p className="text-sm font-medium text-brand-200">No experience? That&apos;s fine. Show us your spark.</p>
                                <textarea
                                  value={d.learned}
                                  onChange={(e) => set("learned")(e.target.value)}
                                  rows={4}
                                  className={`${field} mt-3`}
                                  placeholder="Courses, self-taught skills, personal projects, a page you grew, freelance gigs, university work… anything that shows what you can do."
                                />
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                        <Text label="Portfolio, LinkedIn or GitHub link" type="url" value={d.portfolio} onChange={set("portfolio")} placeholder="https://" />
                        <Group label="When could you start?">
                          <div className="grid grid-cols-2 gap-2">
                            {startOptions.map((s) => (
                              <Choice key={s} on={d.start === s} onClick={() => set("start")(s)} center>
                                <span className="text-sm font-medium text-white">{s}</span>
                              </Choice>
                            ))}
                          </div>
                        </Group>
                      </>
                    )}

                    {step === 3 && (
                      <>
                        <Group label="Resume / CV (PDF or Word, up to 4 MB)">
                          <label
                            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                            onDragLeave={() => setDragging(false)}
                            onDrop={onDrop}
                            className={`relative flex cursor-pointer flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border-2 border-dashed px-6 py-10 text-center transition ${
                              dragging ? "border-brand-500 bg-brand-500/10" : cv ? "border-brand-500/50 bg-brand-500/[0.05]" : "border-white/15 bg-white/[0.02] hover:border-brand-500/50"
                            }`}
                          >
                            <input type="file" accept={CV_EXT.join(",")} className="sr-only" onChange={(e) => pickFile(e.target.files?.[0])} />
                            <span className={`grid h-14 w-14 place-items-center rounded-2xl ${cv ? "bg-brand-500 text-ink-950" : "border border-white/10 bg-white/5 text-brand-400"}`}>
                              <Icon name={cv ? "check" : "upload"} className="h-6 w-6" />
                            </span>
                            {cv ? (
                              <span>
                                <span className="block max-w-[260px] truncate text-sm font-medium text-white">{cv.name}</span>
                                <span className="text-xs text-white/50">{fmtSize(cv.size)} · Loaded into the cargo hold. Click to replace.</span>
                              </span>
                            ) : (
                              <span>
                                <span className="block text-sm font-medium text-white">Drop your CV here, or click to browse</span>
                                <span className="text-xs text-white/45">PDF, DOC or DOCX</span>
                              </span>
                            )}
                          </label>
                          {cv && <button type="button" onClick={() => setCv(null)} className="mt-2 text-xs text-white/50 underline underline-offset-2 hover:text-white">Remove file</button>}
                          {cvErr && <p className="mt-2 text-sm text-red-400">{cvErr}</p>}
                        </Group>
                        <label className="block">
                          <span className="mb-2 block text-sm text-white/60">Tell us about yourself, and why this role</span>
                          <textarea value={d.note} onChange={(e) => set("note")(e.target.value)} rows={5} className={field} placeholder="What you're great at, what you want to learn, and why eSeller Zone." />
                        </label>
                        <input ref={honey} type="text" name="company_site" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
                      </>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>

              {(err || state === "error") && (
                <p className="mt-6 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300" role="alert">
                  {err || <>Something went wrong sending your application. Please try again, or email your CV to <a className="underline" href={`mailto:${site.careersEmail}`}>{site.careersEmail}</a>.</>}
                </p>
              )}

              <div className="mt-auto flex items-center justify-between gap-3 pt-10">
                <button type="button" onClick={() => (step === 0 ? onClose() : go(step - 1))} className="btn-ghost !px-5">
                  {step === 0 ? "Cancel" : "Back"}
                </button>
                {step < STEPS.length - 1 ? (
                  <button type="button" onClick={() => go(step + 1)} className="btn-primary">
                    Next: {STEPS[step + 1].label} <Icon name="arrow" className="h-4 w-4" />
                  </button>
                ) : (
                  <button type="button" disabled={state === "sending"} onClick={submit} className="btn-primary disabled:opacity-60">
                    {state === "sending" ? "Launching…" : "Launch application"} <Icon name="plane" className="h-4 w-4" />
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function Group({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p className="mb-3 text-sm text-white/60">{label}</p>
      {children}
    </div>
  );
}

function Choice({ on, onClick, children, center = false, disabled = false }: { on: boolean; onClick: () => void; children: ReactNode; center?: boolean; disabled?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={on}
      className={`relative flex min-h-[52px] items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition ${center ? "justify-center text-center" : ""} ${
        disabled ? "cursor-not-allowed border-white/5 bg-white/[0.015] opacity-50 grayscale" : on ? "border-brand-500 bg-brand-500/15 shadow-[0_0_24px_-8px_rgba(255,89,13,0.8)]" : "border-white/10 bg-white/[0.03] hover:border-white/25"
      }`}
    >
      {children}
      {on && <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-brand-400 shadow-[0_0_8px_2px_rgba(255,89,13,0.8)]" />}
    </button>
  );
}

function Text({ label, value, onChange, ...rest }: { label: string; value: string; onChange: (v: string) => void; type?: string; placeholder?: string; autoComplete?: string }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm text-white/60">{label}</span>
      <input value={value} onChange={(e) => onChange(e.target.value)} className={field} {...rest} />
    </label>
  );
}

function Stamp({ ticket }: { ticket: string }) {
  return (
    <motion.div
      initial={{ scale: 2.4, opacity: 0, rotate: -30 }}
      animate={{ scale: 1, opacity: 1, rotate: -14 }}
      transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.15 }}
      className="pointer-events-none absolute right-24 top-1/2 -translate-y-1/2 rounded-xl border-[3px] border-brand-500 px-4 py-2 text-center font-mono uppercase text-brand-400 mix-blend-screen sm:right-32"
    >
      <span className="block text-lg font-bold tracking-[0.2em]">Received</span>
      <span className="block text-[10px] tracking-[0.3em]">{ticket}</span>
    </motion.div>
  );
}

function Done({ hiring, name, role, email, ticket, pass, onClose }: { hiring: boolean; name: string; role: string; email: string; ticket: string; pass: Parameters<typeof BoardingPass>[0]["d"]; onClose: () => void }) {
  return (
    <div className="flex flex-1 flex-col justify-center">
      <div className="mb-8 lg:hidden"><BoardingPass d={{ ...pass, stamp: <Stamp ticket={ticket} /> }} compact highlight /></div>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-500 text-ink-950"><Icon name="check" className="h-7 w-7" /></span>
        <h3 className="h-display mt-6 text-3xl sm:text-4xl">You&apos;re on the list, {name.split(" ")[0]}.</h3>
        <p className="mt-4 max-w-md leading-relaxed text-white/60">
          Your application for <span className="text-white">{role}</span> has landed with our team.{" "}
          {hiring ? (
            <>We read every application, and if your profile is a fit we&apos;ll reach out at <span className="text-white">{email}</span> to set up a chat.</>
          ) : (
            <>We&apos;re not hiring for this department right now, but we keep every application. If your profile stands out, we&apos;ll email you at <span className="text-white">{email}</span> when a seat opens.</>
          )}
        </p>
        <p className="mt-3 font-mono text-xs uppercase tracking-[0.25em] text-white/40">Reference · {ticket}</p>
        <button onClick={onClose} className="btn-primary mt-8">Back to careers</button>
      </motion.div>
    </div>
  );
}
