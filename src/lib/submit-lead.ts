export type LeadType =
  | "demo"
  | "sales"
  | "callback"
  | "brochure"
  | "feature_interest"
  | "persona_contact"
  | "pilot"
  | "pilot_application"
  | "trial"
  | "enterprise"
  | "early_access"
  | "contact";

export interface LeadSubmission {
  type: LeadType;
  email: string;
  name?: string;
  phone?: string;
  company?: string;
  message?: string;
  metadata?: Record<string, string | number | boolean | string[] | undefined>;
}

export interface LeadResponse {
  success: boolean;
  message: string;
  data?: {
    requestId?: string;
    downloadUrl?: string;
    expiresAt?: string;
  };
  error?: string;
}

export async function submitLead(
  submission: LeadSubmission
): Promise<LeadResponse> {
  const response = await fetch("/api/leads", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(submission),
  });

  const result: LeadResponse = await response.json();

  if (!response.ok) {
    throw new Error(result.message || result.error || "Submission failed");
  }

  return result;
}
