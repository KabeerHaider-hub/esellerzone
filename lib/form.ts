import { site } from "./site";

/**
 * Send a website form to the inbox (info@esellerzone.com). By default it posts to the site's own
 * /api/contact/ function on Vercel, which emails it through the info@ mailbox (see app/api/contact/route.ts).
 * `fields` become the rows of the email. `subject` is the email subject line.
 */
export async function sendForm(subject: string, fields: Record<string, string>): Promise<boolean> {
  const clean = Object.fromEntries(Object.entries(fields).filter(([, v]) => v && v.trim()));
  try {
    const res = await fetch(site.formEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ subject, fields: { ...clean, _honey: "" } }),
    });
    if (!res.ok) return false;
    const json = (await res.json().catch(() => ({}))) as { success?: string | boolean };
    return json.success === true || json.success === "true";
  } catch {
    return false;
  }
}
