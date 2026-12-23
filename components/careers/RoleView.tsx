"use client";
import { useEffect } from "react";
import Link from "next/link";
import { getRole, passFor, modeLabel, expLabel, NOT_HIRING_NOTE } from "@/lib/careers";
import { Reveal } from "../Reveal";
import { Icon } from "../Icon";
import { ApplyProvider, ApplyButton } from "./Apply";
import { CampaignPopup } from "./Campaign";
import { BoardingPass, Tilt } from "./Pass";
import { useRoles } from "./useRoles";

function List({ title, items, icon = "check" }: { title: string; items: string[]; icon?: "check" | "spark" }) {
  return (
    <Reveal>
      <h2 className="font-display text-2xl font-semibold text-white">{title}</h2>
      <ul className="mt-5 space-y-3">
        {items.map((x) => (
          <li key={x} className="flex gap-3 leading-relaxed text-white/70">
            <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-brand-500/40 bg-brand-500/10 text-brand-400">
              <Icon name={icon} className="h-3.5 w-3.5" />
            </span>
            {x}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

/** A department page. Client-side so a time-limited hiring campaign switches off on its date without a rebuild. */
export function RoleView({ slug }: { slug: string }) {
  const roles = useRoles();
  const r = getRole(slug, roles)!;
  // Remember that this visitor has seen the campaign role, so the careers pop-up doesn't nag them.
  useEffect(() => {
    if (r.designation) try { localStorage.setItem(`ez-seen-${r.slug}`, "1"); } catch {}
  }, [r.slug, r.designation]);
  const others = roles.filter((x) => x.slug !== r.slug).sort((a, b) => Number(b.hiring) - Number(a.hiring)).slice(0, 3);
  const facts: [string, string][] = [
    ["Department", r.title],
    ["Status", r.hiring ? "Hiring now" : "Not hiring right now"],
    ...(r.hiring && r.designation ? ([["Position", r.designation]] as [string, string][]) : []),
    ...(r.hiring && r.applyBy ? ([["Apply by", r.applyBy]] as [string, string][]) : []),
    ["Type", r.type],
    ["Work mode", modeLabel(r)],
    ["Experience", expLabel(r)],
    ["Shift", r.shift],
  ];

  return (
    <ApplyProvider>
      <section className="relative overflow-hidden pb-14 pt-36 sm:pt-40">
        <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
        <div className="pointer-events-none absolute right-0 top-10 h-[420px] w-[620px] max-w-full rounded-full bg-brand-500/20 blur-[130px]" />
        <div className="container-x relative">
          <Link href="/careers/" className="inline-flex items-center gap-2 text-sm text-white/55 hover:text-brand-300">
            <Icon name="arrow" className="h-4 w-4 rotate-180" /> All departments
          </Link>
          <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
            <Reveal>
              <span className="eyebrow">{r.hiring ? "Now hiring" : "Future openings"} · {r.code}</span>
              <h1 className="h-display mt-6 text-4xl leading-[1.05] sm:text-6xl">{r.title}</h1>
              {r.hiring && r.designation && (
                <p className="mt-4 font-display text-xl font-semibold text-brand-300 sm:text-2xl">We&apos;re looking for an {r.designation}</p>
              )}
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/60">{r.hook}</p>
              {r.hiring && r.applyBy && (
                <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-brand-500/40 bg-brand-500/10 px-4 py-2 text-sm text-brand-100">
                  <Icon name="clock" className="h-4 w-4 text-brand-400" /> Last date to apply: <strong className="font-semibold text-white">{r.applyBy}</strong>
                </p>
              )}
              {!r.hiring && <p className="mt-5 max-w-xl rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm leading-relaxed text-white/60">{NOT_HIRING_NOTE}</p>}
              <div className="mt-8 flex flex-wrap gap-3">
                <ApplyButton slug={r.slug} className={r.hiring ? "btn-primary" : "btn-ghost"}>{r.hiring ? "Apply now" : "Apply for future openings"} <Icon name="plane" className="h-4 w-4" /></ApplyButton>
                <a href="#details" className="btn-ghost">Read the details</a>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="group">
              <Tilt>
                <BoardingPass d={passFor(r)} highlight={r.hiring} />
              </Tilt>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="details" className="container-x grid scroll-mt-28 gap-12 lg:grid-cols-[1fr_360px]">
        <div className="space-y-14">
          <Reveal>
            <h2 className="font-display text-2xl font-semibold text-white">About the team</h2>
            <p className="mt-4 text-lg leading-relaxed text-white/65">{r.about}</p>
          </Reveal>
          <List title={r.designation && r.hiring ? "Key responsibilities" : "What you'll do"} items={r.responsibilities} />
          <List title={r.designation && r.hiring ? "Requirements" : "What we're looking for"} items={r.requirements} />
          {r.niceToHave.length > 0 && <List title="Nice to have" items={r.niceToHave} icon="spark" />}
          <Reveal>
            <h2 className="font-display text-2xl font-semibold text-white">Tools you&apos;ll use</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {r.tools.map((t) => (
                <span key={t} className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/75">{t}</span>
              ))}
            </div>
          </Reveal>
          {r.freshers && (
            <Reveal>
              <div className="rounded-2xl border border-brand-500/30 bg-brand-500/[0.06] p-6">
                <p className="font-display text-lg font-semibold text-white">No experience? You can still apply.</p>
                <p className="mt-2 leading-relaxed text-white/65">Pick &ldquo;No experience&rdquo; in the form and tell us what you&apos;ve learned or built. Courses, personal projects and freelance work all count.</p>
              </div>
            </Reveal>
          )}
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="glass p-6">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-brand-400">At a glance</p>
            <dl className="mt-5 divide-y divide-white/5">
              {facts.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-3 text-sm">
                  <dt className="text-white/45">{k}</dt>
                  <dd className="text-right text-white/85">{v}</dd>
                </div>
              ))}
            </dl>
            <ApplyButton slug={r.slug} className={`${r.hiring ? "btn-primary" : "btn-ghost"} mt-6 w-full`}>{r.hiring ? "Apply now" : "Apply for future openings"} <Icon name="plane" className="h-4 w-4" /></ApplyButton>
            <p className="mt-3 text-center text-xs text-white/40">Takes about 3 minutes · CV required</p>
          </div>
        </aside>
      </section>

      <section className="container-x pt-24">
        <h2 className="h-display text-2xl sm:text-3xl">Other seats on board</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {others.map((o) => (
            <Link key={o.slug} href={`/careers/${o.slug}/`} className="glass group flex items-start gap-4 p-5 transition hover:border-brand-500/40">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-brand-500/30 bg-brand-500/10 text-brand-400"><Icon name={o.icon} className="h-5 w-5" /></span>
              <span>
                <span className="block font-medium text-white group-hover:text-brand-300">{o.title}</span>
                <span className={`mt-1 block text-xs ${o.hiring ? "text-brand-300" : "text-white/45"}`}>{o.hiring ? "Hiring now" : "Future openings"} · {o.shift}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <CampaignPopup auto={false} />
    </ApplyProvider>
  );
}
