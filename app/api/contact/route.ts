import nodemailer from "nodemailer";

// Website forms (contact + package requests) post here. The email is sent from the
// info@esellerzone.com mailbox through its own SMTP server, so no third-party form
// service is involved. Set SMTP_PASS (and optionally SMTP_HOST/PORT/USER, FORM_TO)
// in Vercel > Project > Settings > Environment Variables.
export const runtime = "nodejs";

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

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
  const replyTo = email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : undefined;
  const user = process.env.SMTP_USER || "info@esellerzone.com";
  const port = Number(process.env.SMTP_PORT || 465);

  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "giowm1172.siteground.biz",
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  try {
    await transport.sendMail({
      from: `"eSeller Zone Website" <${user}>`,
      to: process.env.FORM_TO || user,
      replyTo,
      subject,
      text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
      html: `<table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${rows
        .map(([k, v]) => `<tr><td style="border:1px solid #ddd;font-weight:bold;vertical-align:top">${esc(k)}</td><td style="border:1px solid #ddd;white-space:pre-wrap">${esc(v)}</td></tr>`)
        .join("")}</table>`,
    });
    return Response.json({ success: true });
  } catch (err) {
    console.error("Form email failed", err);
    return Response.json({ success: false, message: "Could not send email" }, { status: 502 });
  }
}
