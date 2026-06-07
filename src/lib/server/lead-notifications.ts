import type { LeadSubmission } from "@/lib/submit-lead";
import { sendEmail } from "@/lib/server/mailer";

function parseEmailList(value: string | undefined): string[] {
  if (!value) return [];
  return value
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function formatLeadAsText(lead: LeadSubmission, requestId: string, ip: string) {
  const lines: string[] = [];
  lines.push("New lead submission");
  lines.push("");
  lines.push(`Request ID: ${requestId}`);
  lines.push(`Timestamp: ${new Date().toISOString()}`);
  lines.push(`IP: ${ip}`);
  lines.push("");
  lines.push(`Type: ${lead.type}`);
  lines.push(`Email: ${lead.email}`);

  if (lead.name) lines.push(`Name: ${lead.name}`);
  if (lead.phone) lines.push(`Phone: ${lead.phone}`);
  if (lead.company) lines.push(`Company: ${lead.company}`);
  if (lead.message) lines.push(`Message: ${lead.message}`);

  if (lead.metadata && Object.keys(lead.metadata).length) {
    lines.push("");
    lines.push("Metadata:");
    lines.push(JSON.stringify(lead.metadata, null, 2));
  }

  return lines.join("\n");
}

export async function notifyFoundersOfLead(
  lead: LeadSubmission,
  requestId: string,
  ip: string
): Promise<void> {
  const to = parseEmailList(process.env.LEAD_NOTIFICATION_TO);
  if (to.length === 0) return; // intentionally silent if not configured

  const subjectParts = ["New lead", lead.type.toUpperCase()];
  if (lead.company) subjectParts.push(`• ${lead.company}`);
  subjectParts.push(`• ${lead.email}`);
  const subject = subjectParts.join(" ");

  const text = formatLeadAsText(lead, requestId, ip);

  await sendEmail({
    to,
    subject,
    text,
    replyTo: lead.email,
  });
}

