import nodemailer from "nodemailer";

export type SendEmailParams = {
  to: string[];
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
};

function getEnv(name: string): string | undefined {
  const value = process.env[name];
  if (!value) return undefined;
  const trimmed = value.trim();
  return trimmed.length ? trimmed : undefined;
}

let cachedTransporter: nodemailer.Transporter | null = null;

function getTransporter(): nodemailer.Transporter {
  if (cachedTransporter) return cachedTransporter;

  const host = getEnv("SMTP_HOST");
  const portRaw = getEnv("SMTP_PORT");
  const user = getEnv("SMTP_USER");
  const pass = getEnv("SMTP_PASS");

  if (!host || !portRaw || !user || !pass) {
    throw new Error(
      "SMTP is not configured. Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS."
    );
  }

  const port = Number(portRaw);
  if (!Number.isFinite(port)) {
    throw new Error(`SMTP_PORT must be a number (got: ${portRaw})`);
  }

  cachedTransporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465, // true for 465, false for other ports
    auth: { user, pass },
  });

  return cachedTransporter;
}

export async function sendEmail(params: SendEmailParams): Promise<void> {
  const transporter = getTransporter();

  const from =
    getEnv("LEAD_NOTIFICATION_FROM") ??
    getEnv("SMTP_FROM") ??
    getEnv("SMTP_USER");

  if (!from) {
    throw new Error(
      "Missing sender address. Set LEAD_NOTIFICATION_FROM (or SMTP_FROM / SMTP_USER)."
    );
  }

  await transporter.sendMail({
    from,
    to: params.to,
    subject: params.subject,
    text: params.text,
    html: params.html,
    replyTo: params.replyTo,
  });
}

