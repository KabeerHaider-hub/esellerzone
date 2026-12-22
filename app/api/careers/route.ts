import { renderRows, smtpUser, transport, isEmail } from "@/lib/mailer";
import { rolesAt, meetsExperience, CV_MAX_BYTES, CV_EXT } from "@/lib/careers";
import { site } from "@/lib/site";

// Job applications from /careers/ post here as multipart form data (every field plus a required CV file).
// The application is emailed with the CV attached to career@esellerzone.com (site.careersEmail), sent through
// the info@ mailbox's SMTP. Set CAREERS_TO in Vercel to send them somewhere else. Other forms still go to info@.
export const runtime = "nodejs";

const FIELDS: [key: string, label: string][] = [
  ["role", "Department"],
  ["name", "Full name"],
  ["email", "Email"],
  ["phone", "Phone / WhatsApp"],
  ["location", "City & country"],
  ["mode", "Preferred work mode"],
  ["experience", "Experience"],
  ["learned", "No experience: what they've learned or built"],
  ["portfolio", "Portfolio / LinkedIn"],
  ["start", "Can start"],
  ["note", "About them"],
  ["ref", "Reference"],
  ["page", "Page"],
];

const MIME: Record<string, string> = {
  ".pdf": "application/pdf",
  ".doc": "application/msword",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

export async function POST(req: Request) {
  const pass = process.env.SMTP_PASS;
  if (!pass) return Response.json({ success: false, message: "Email is not configured" }, { status: 500 });

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return Response.json({ success: false, message: "Invalid form" }, { status: 400 });
  }
  if (String(form.get("_honey") ?? "")) return Response.json({ success: true }); // spam trap filled

  const get = (k: string) => String(form.get(k) ?? "").trim().slice(0, k === "note" || k === "learned" ? 5000 : 300);
  const roles = rolesAt(Date.now());
  const name = get("name").replace(/[\r\n]+/g, " ");
  const email = get("email");
  const role = get("role");
  if (!name || !isEmail(email) || !roles.some((r) => r.title === role)) {
    return Response.json({ success: false, message: "Please fill in your name, email and department." }, { status: 400 });
  }
  const required = ["phone", "location", "mode", "experience", "portfolio", "start", "note"];
  if (required.some((k) => !get(k)) || (get("experience") === "No experience" && !get("learned"))) {
    return Response.json({ success: false, message: "Please fill in every field." }, { status: 400 });
  }
  const picked = roles.find((x) => x.title === role)!;
  if (!picked.modes.includes(get("mode") as never)) {
    return Response.json({ success: false, message: `This role is ${picked.modes.join(" or ").toLowerCase()} only.` }, { status: 400 });
  }
  if (!meetsExperience(picked, get("experience"))) {
    return Response.json({ success: false, message: `This role needs at least ${picked.minYears} years of experience.` }, { status: 400 });
  }

  let attachments: { filename: string; content: Buffer; contentType: string }[] = [];
  const cv = form.get("cv");
  if (!cv || typeof cv === "string" || cv.size === 0) {
    return Response.json({ success: false, message: "Please attach your CV (PDF or Word, up to 4 MB)." }, { status: 400 });
  }
  {
    const ext = (cv.name.match(/\.[a-z0-9]+$/i)?.[0] || "").toLowerCase();
    if (!CV_EXT.includes(ext)) return Response.json({ success: false, message: "The CV must be a PDF or Word file." }, { status: 400 });
    if (cv.size > CV_MAX_BYTES) return Response.json({ success: false, message: "The CV must be under 4 MB." }, { status: 400 });
    const safe = `${name.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "") || "applicant"}-CV${ext}`;
    attachments = [{ filename: safe, content: Buffer.from(await cv.arrayBuffer()), contentType: MIME[ext] }];
  }

  const rows = FIELDS.map(([k, label]) => [label, get(k)] as const).filter(([, v]) => v);
  const r = roles.find((x) => x.title === role);
  rows.splice(1, 0, ["Status", r?.hiring ? `Hiring now${r.designation ? ` (${r.designation})` : ""}` : "Not hiring now (future openings)"]);
  rows.push(["CV", `Attached (${attachments[0].filename})`]);
  const user = smtpUser();

  try {
    await transport(pass).sendMail({
      from: `"eSeller Zone Careers" <${user}>`,
      to: process.env.CAREERS_TO || site.careersEmail,
      replyTo: email,
      subject: `Job application: ${r?.hiring && r.designation ? r.designation : role} – ${name}`.slice(0, 200),
      ...renderRows(rows),
      attachments,
    });
    return Response.json({ success: true });
  } catch (err) {
    console.error("Careers email failed", err);
    return Response.json({ success: false, message: "Could not send your application" }, { status: 502 });
  }
}
