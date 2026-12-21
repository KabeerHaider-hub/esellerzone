import { renderRows, smtpUser, transport, isEmail } from "@/lib/mailer";

// Website forms (contact + package requests) post here. The email is sent from the
// info@esellerzone.com mailbox through its own SMTP server, so no third-party form
// service is involved. Set SMTP_PASS (and optionally SMTP_HOST/PORT/USER, FORM_TO)
// in Vercel > Project > Settings > Environment Variables.
export const runtime = "nodejs";

export async function POST(req: Request) {
  const pass = process.env.SMTP_PASS;
  if (!pass) return Response.json({ success: false, message: "Email is not configured" }, { status: 500 });

  let body: { subject?: unknown; fields?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ success: false }, { status: 400 });
  }

  const subject = String(body.subject ?? "Website enquiry").slice(0, 200).replace(/[\r\n]+/g, " ");
  const raw = body.fields && typeof body.fields === "object" ? (body.fields as Record<string, unknown>) : {};
  if (raw._honey) return Response.json({ success: true }); // spam trap filled: pretend success

  const rows = Object.entries(raw)
    .filter(([k, v]) => !k.startsWith("_") && typeof v === "string" && v.trim())
    .slice(0, 30)
    .map(([k, v]) => [k.slice(0, 60), (v as string).slice(0, 5000)] as const);
  if (rows.length === 0) return Response.json({ success: false }, { status: 400 });

  const email = rows.find(([k]) => k.toLowerCase() === "email")?.[1].trim();
  const replyTo = isEmail(email) ? email : undefined;
  const user = smtpUser();

  try {
    await transport(pass).sendMail({
      from: `"eSeller Zone Website" <${user}>`,
      to: process.env.FORM_TO || user,
      replyTo,
      subject,
      ...renderRows(rows),
    });
    return Response.json({ success: true });
  } catch (err) {
    console.error("Form email failed", err);
    return Response.json({ success: false, message: "Could not send email" }, { status: 502 });
  }
}
