import { site } from "./site";

/**
 * Send a website form to the inbox (info@esellerzone.com by default, via FormSubmit).
 * `fields` become the rows of the email. `subject` is the email subject line.
 */
export async function sendForm(subject: string, fields: Record<string, string>): Promise<boolean> {
  const clean = Object.fromEntries(Object.entries(fields).filter(([, v]) => v && v.trim()));
  try {
    const res = await fetch(site.formEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        ...clean,
        _subject: subject,
        _template: "table",
        _captcha: "false",
        ...(clean.Email ? { _replyto: clean.Email } : {}),
        _honey: "",
      }),
    });
    if (!res.ok) return false;
    const json = (await res.json().catch(() => ({}))) as { success?: string | boolean };
    return json.success === undefined || json.success === true || json.success === "true";
  } catch {
    return false;
  }
}
