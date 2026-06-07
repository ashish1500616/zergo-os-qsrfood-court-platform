import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { notifyFoundersOfLead } from "@/lib/server/lead-notifications";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const leadTypes = [
  "demo",
  "sales",
  "callback",
  "brochure",
  "feature_interest",
  "persona_contact",
  "pilot",
  "pilot_application",
  "trial",
  "enterprise",
  "early_access",
  "contact",
] as const;

const leadSchema = z.object({
  type: z.enum(leadTypes),
  email: z.string().trim().email("Please provide a valid email address"),
  name: z.string().trim().max(255).optional(),
  phone: z.string().trim().max(30).optional(),
  company: z.string().trim().max(255).optional(),
  message: z.string().trim().max(2000).optional(),
  metadata: z
    .record(
      z.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
    )
    .optional(),
});

const rateLimitStore = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT = { maxRequests: 10, windowMs: 15 * 60 * 1000 };

function getClientIP(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

function checkRateLimit(key: string): boolean {
  const now = Date.now();
  const record = rateLimitStore.get(key);

  if (!record || now > record.resetTime) {
    rateLimitStore.set(key, { count: 1, resetTime: now + RATE_LIMIT.windowMs });
    return true;
  }

  if (record.count >= RATE_LIMIT.maxRequests) return false;

  record.count += 1;
  rateLimitStore.set(key, record);
  return true;
}

function getSuccessMessage(type: z.infer<typeof leadSchema>["type"]): string {
  const messages: Record<typeof type, string> = {
    demo: "Demo request received. Our team will contact you within 48 hours.",
    sales: "Sales inquiry received. We'll get back to you soon.",
    callback: "Callback request received. We'll reach out within 24 hours.",
    brochure: "Brochure request processed successfully.",
    feature_interest:
      "Interest registered. We'll contact you within 24 hours.",
    persona_contact: "Thanks for your interest. We'll be in touch soon.",
    pilot: "Pilot request submitted. We'll be in touch within 24 hours.",
    pilot_application:
      "Pilot application received. We'll contact you within 2 business days.",
    trial: "Trial signup received. Check your email for setup instructions.",
    enterprise:
      "Enterprise inquiry received. Our team will contact you within 24 hours.",
    early_access: "Early access request received. You'll hear from us soon.",
    contact: "Message received. We'll get back to you within 24 hours.",
  };
  return messages[type];
}

async function logLead(
  lead: z.infer<typeof leadSchema>,
  ip: string
): Promise<string> {
  const requestId = `lead_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;

  console.log("📥 NEW LEAD SUBMISSION", {
    requestId,
    timestamp: new Date().toISOString(),
    type: lead.type,
    email: lead.email.toLowerCase(),
    name: lead.name,
    phone: lead.phone,
    company: lead.company,
    message: lead.message,
    metadata: lead.metadata,
    source: "website",
    ip,
  });

  // TODO: Integrate CRM (HubSpot/Salesforce), email (SendGrid), or Supabase
  await new Promise((resolve) => setTimeout(resolve, 50));

  return requestId;
}

export async function POST(request: NextRequest) {
  try {
    const contentType = request.headers.get("content-type");
    if (!contentType?.includes("application/json")) {
      return NextResponse.json(
        { success: false, message: "Content-Type must be application/json" },
        { status: 400 }
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, message: "Invalid JSON in request body" },
        { status: 400 }
      );
    }

    const parsed = leadSchema.safeParse(body);
    if (!parsed.success) {
      const errors = parsed.error.errors.map((e) => e.message).join(", ");
      return NextResponse.json(
        { success: false, message: "Validation failed", error: errors },
        { status: 400 }
      );
    }

    const lead = parsed.data;
    const clientIP = getClientIP(request);
    const rateLimitKey = `${clientIP}:${lead.email.toLowerCase()}`;

    if (!checkRateLimit(rateLimitKey)) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many requests. Please try again later.",
        },
        { status: 429 }
      );
    }

    // Type-specific validation
    if (
      ["callback", "demo", "sales", "pilot", "trial", "enterprise"].includes(
        lead.type
      ) &&
      !lead.name
    ) {
      return NextResponse.json(
        { success: false, message: "Name is required for this submission" },
        { status: 400 }
      );
    }

    if (lead.type === "callback" && !lead.phone) {
      return NextResponse.json(
        { success: false, message: "Phone number is required for callback" },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(lead.email)) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid email address" },
        { status: 400 }
      );
    }

    const requestId = await logLead(lead, clientIP);

    // Optional: notify founders/sales on every form submission.
    // Configure via env:
    // - LEAD_NOTIFICATION_TO="founder1@...,founder2@..."
    // - SMTP_HOST/SMTP_PORT/SMTP_USER/SMTP_PASS
    try {
      await notifyFoundersOfLead(lead, requestId, clientIP);
    } catch (notifyError) {
      console.error("⚠️ Lead notification email failed:", notifyError);
      // Do not fail the submission if notifications are misconfigured.
    }

    const responseData: {
      requestId: string;
      downloadUrl?: string;
      expiresAt?: string;
    } = { requestId };

    if (lead.type === "brochure") {
      responseData.downloadUrl = "/brochures/zergo-product-guide.pdf";
      responseData.expiresAt = new Date(
        Date.now() + 24 * 60 * 60 * 1000
      ).toISOString();
    }

    return NextResponse.json({
      success: true,
      message: getSuccessMessage(lead.type),
      data: responseData,
    });
  } catch (error) {
    console.error("❌ Leads API Error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "An internal server error occurred. Please try again later.",
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { success: false, message: "Method not allowed" },
    { status: 405 }
  );
}
