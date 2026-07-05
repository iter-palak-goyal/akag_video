require("dotenv").config();
const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
const rateLimit = require("express-rate-limit");

const app = express();
const PORT = process.env.PORT || 3001;

// ─── Middleware ────────────────────────────────────────────────────────────────
app.use(express.json());
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  methods: ["POST", "GET"],
}));

// Rate limit: 5 submissions per 15 minutes per IP
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { error: "Too many requests. Please try again later." },
});

// ─── Nodemailer transporter (Gmail SMTP) ───────────────────────────────────────
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

// ─── Email HTML template ───────────────────────────────────────────────────────
function buildEmailHTML(data) {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <style>
    body { font-family: 'Inter', Arial, sans-serif; background: #F4F7FC; margin: 0; padding: 0; }
    .wrapper { max-width: 600px; margin: 40px auto; background: #ffffff; border-radius: 4px; overflow: hidden; box-shadow: 0 4px 24px rgba(10,22,40,0.08); }
    .header { background: #0A1628; padding: 32px 40px; }
    .header-logo { font-size: 28px; font-weight: 700; color: #C9A84C; letter-spacing: 0.1em; }
    .header-sub { font-size: 10px; letter-spacing: 0.2em; text-transform: uppercase; color: rgba(255,255,255,0.4); margin-top: 4px; }
    .banner { background: #C9A84C; padding: 12px 40px; }
    .banner p { margin: 0; font-size: 11px; letter-spacing: 0.15em; text-transform: uppercase; color: #0A1628; font-weight: 700; }
    .body { padding: 40px; }
    .body h2 { font-size: 22px; color: #0A1628; margin: 0 0 8px; }
    .body p.sub { font-size: 13px; color: #8A9AB0; margin: 0 0 28px; }
    .field { margin-bottom: 20px; padding-bottom: 20px; border-bottom: 1px solid #E2E8F0; }
    .field:last-child { border-bottom: none; margin-bottom: 0; padding-bottom: 0; }
    .field-label { font-size: 10px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #C9A84C; margin-bottom: 6px; }
    .field-value { font-size: 14px; color: #1E2A3A; line-height: 1.6; }
    .message-box { background: #F4F7FC; border-left: 3px solid #C9A84C; padding: 16px; border-radius: 0 4px 4px 0; font-size: 14px; color: #1E2A3A; line-height: 1.7; }
    .footer { background: #F4F7FC; padding: 24px 40px; border-top: 1px solid #E2E8F0; }
    .footer p { font-size: 11px; color: #8A9AB0; margin: 0; line-height: 1.6; }
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="header">
      <div class="header-logo">AKAG</div>
      <div class="header-sub">& Associates · Chartered Accountants</div>
    </div>
    <div class="banner"><p>New Website Enquiry</p></div>
    <div class="body">
      <h2>New Contact Form Submission</h2>
      <p class="sub">Received at ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "full", timeStyle: "short" })} IST</p>

      <div class="field">
        <div class="field-label">Full Name</div>
        <div class="field-value">${escapeHtml(data.name)}</div>
      </div>
      ${data.company ? `
      <div class="field">
        <div class="field-label">Company / Organisation</div>
        <div class="field-value">${escapeHtml(data.company)}</div>
      </div>` : ""}
      <div class="field">
        <div class="field-label">Email Address</div>
        <div class="field-value"><a href="mailto:${escapeHtml(data.email)}" style="color:#C9A84C;">${escapeHtml(data.email)}</a></div>
      </div>
      ${data.phone ? `
      <div class="field">
        <div class="field-label">Phone Number</div>
        <div class="field-value"><a href="tel:${escapeHtml(data.phone)}" style="color:#C9A84C;">${escapeHtml(data.phone)}</a></div>
      </div>` : ""}
      ${data.service ? `
      <div class="field">
        <div class="field-label">Service Area of Interest</div>
        <div class="field-value">${escapeHtml(data.service)}</div>
      </div>` : ""}
      <div class="field">
        <div class="field-label">Message / Requirement</div>
        <div class="message-box">${escapeHtml(data.message).replace(/\n/g, "<br/>")}</div>
      </div>
    </div>
    <div class="footer">
      <p>This email was sent from the contact form at <strong>www.akagco.com</strong>.<br/>
      Please reply directly to <strong>${escapeHtml(data.email)}</strong> to respond to this enquiry.</p>
    </div>
  </div>
</body>
</html>`;
}

function buildAutoReplyHTML(name) {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <style>
    body { font-family: Arial, sans-serif; background: #F4F7FC; margin: 0; padding: 0; }
    .wrapper { max-width: 600px; margin: 40px auto; background: white; border-radius: 4px; overflow: hidden; }
    .header { background: #0A1628; padding: 32px 40px; }
    .logo { font-size: 28px; font-weight: 700; color: #C9A84C; letter-spacing: 0.1em; }
    .logo-sub { font-size: 10px; letter-spacing: 0.2em; text-transform: uppercase; color: rgba(255,255,255,0.4); margin-top: 4px; }
    .body { padding: 40px; }
    .body h2 { font-size: 22px; color: #0A1628; margin: 0 0 16px; }
    .body p { font-size: 14px; color: #4A5568; line-height: 1.75; margin: 0 0 16px; }
    .divider { border: none; border-top: 1px solid #E2E8F0; margin: 24px 0; }
    .contact-block { background: #F4F7FC; padding: 20px; border-radius: 4px; border-left: 3px solid #C9A84C; }
    .contact-block p { margin: 4px 0; font-size: 13px; }
    .footer { background: #F4F7FC; padding: 20px 40px; border-top: 1px solid #E2E8F0; }
    .footer p { font-size: 11px; color: #8A9AB0; margin: 0; }
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="header">
      <div class="logo">AKAG</div>
      <div class="logo-sub">& Associates · Chartered Accountants</div>
    </div>
    <div class="body">
      <h2>Thank You, ${escapeHtml(name)}</h2>
      <p>We have received your message and one of our partners will respond to you within <strong>one business day</strong>.</p>
      <p>In the meantime, if your matter is urgent, you are welcome to call us directly:</p>
      <hr class="divider"/>
      <div class="contact-block">
        <p><strong>AKAG & Associates</strong></p>
        <p>402, 4th Floor, Highway Tower-II, Sector 62, Noida 201309</p>
        <p>📞 +91-120-2975157 / 5343</p>
        <p>✉️ arun.kothari@akagco.com | amit.goyal@akagco.com</p>
      </div>
      <hr class="divider"/>
      <p style="font-size:13px; color:#8A9AB0;">All conversations are completely confidential. We look forward to speaking with you.</p>
    </div>
    <div class="footer">
      <p>© ${new Date().getFullYear()} AKAG Corporate Advisors Private Limited · www.akagco.com</p>
    </div>
  </div>
</body>
</html>`;
}

function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ─── Validation ────────────────────────────────────────────────────────────────
function validateBody(body) {
  const { name, email, message } = body;
  if (!name || typeof name !== "string" || name.trim().length < 2) return "Name is required";
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Valid email is required";
  if (!message || typeof message !== "string" || message.trim().length < 10) return "Message must be at least 10 characters";
  return null;
}

// ─── Contact route ─────────────────────────────────────────────────────────────
app.post("/api/contact", limiter, async (req, res) => {
  const validationError = validateBody(req.body);
  if (validationError) {
    return res.status(400).json({ error: validationError });
  }

  const { name, company, email, phone, service, message } = req.body;
  const recipients = (process.env.RECIPIENT_EMAILS || "").split(",").map(e => e.trim()).filter(Boolean);

  if (recipients.length === 0) {
    console.error("No recipient emails configured in .env");
    return res.status(500).json({ error: "Server misconfiguration" });
  }

  try {
    // Send notification to all partners
    await transporter.sendMail({
      from: `"AKAG Website" <${process.env.GMAIL_USER}>`,
      to: recipients.join(", "),
      replyTo: email,
      subject: `New Enquiry from ${name}${company ? ` — ${company}` : ""}`,
      html: buildEmailHTML({ name, company, email, phone, service, message }),
    });

    // Send auto-reply to sender
    await transporter.sendMail({
      from: `"AKAG & Associates" <${process.env.GMAIL_USER}>`,
      to: email,
      subject: "We have received your enquiry — AKAG & Associates",
      html: buildAutoReplyHTML(name),
    });

    console.log(`[${new Date().toISOString()}] Contact form: ${name} <${email}>`);
    return res.status(200).json({ message: "Email sent successfully" });
  } catch (err) {
    console.error("Email send error:", err.message);
    return res.status(500).json({ error: "Failed to send email" });
  }
});

// Health check
app.get("/api/health", (req, res) => res.json({ status: "ok", time: new Date().toISOString() }));

// ─── Start ─────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 AKAG Backend running on http://localhost:${PORT}`);
  console.log(`   Gmail user : ${process.env.GMAIL_USER || "⚠️  NOT SET — copy .env.example to .env"}`);
  console.log(`   Recipients : ${process.env.RECIPIENT_EMAILS || "⚠️  NOT SET"}\n`);
});
