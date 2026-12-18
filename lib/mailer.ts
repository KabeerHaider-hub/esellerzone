import nodemailer from "nodemailer";

// Shared SMTP sender for the website's form functions (app/api/contact, app/api/careers).
// Emails go out from the info@esellerzone.com mailbox. Set SMTP_PASS (and optionally SMTP_HOST/PORT/USER,
// FORM_TO, CAREERS_TO) in Vercel > Project > Settings > Environment Variables.

export const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
export const isEmail = (s?: string) => !!s && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);

export function smtpUser() {
  return process.env.SMTP_USER || "info@esellerzone.com";
}

export function transport(pass: string) {
  const port = Number(process.env.SMTP_PORT || 465);
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || "giowm1172.siteground.biz",
    port,
    secure: port === 465,
    auth: { user: smtpUser(), pass },
  });
}

/** The rows of a form as a plain-text body and a simple HTML table. */
export function renderRows(rows: (readonly [string, string])[]) {
  return {
    text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
    html: `<table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${rows
      .map(([k, v]) => `<tr><td style="border:1px solid #ddd;font-weight:bold;vertical-align:top">${esc(k)}</td><td style="border:1px solid #ddd;white-space:pre-wrap">${esc(v)}</td></tr>`)
      .join("")}</table>`,
  };
}
