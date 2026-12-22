import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { roles, getRole } from "@/lib/careers";
import { pageMeta, JsonLd, ldBreadcrumbs, ldJob } from "@/lib/seo";
import { RoleView } from "@/components/careers/RoleView";

export function generateStaticParams() {
  return roles.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const r = getRole((await params).slug);
  if (!r) return {};
  return pageMeta({
    title: r.hiring && r.designation ? `${r.designation} Job: Apply by ${r.applyBy}` : r.hiring ? `${r.title} Jobs: Now Hiring` : `${r.title} Careers`,
    description: `${r.hiring ? "Now hiring. " : ""}${r.hook} ${r.freshers ? "Freshers welcome. " : ""}Apply online at eSeller Zone.`.slice(0, 160),
    path: `/careers/${r.slug}/`,
  });
}

export default async function RolePage({ params }: { params: Promise<{ slug: string }> }) {
  const r = getRole((await params).slug);
  if (!r) notFound();
  return (
    <>
      <RoleView slug={r.slug} />
      <JsonLd data={[ldBreadcrumbs([["Careers", "/careers/"], [r.title, `/careers/${r.slug}/`]]), ...(r.hiring ? [ldJob(r)] : [])]} />
    </>
  );
}
