export const siteConfig = {
  name: "Zergo OS",
  tagline: "The Operating System for QSRs & Food Courts",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "https://www.usezergo.com",
  calendlyUrl:
    process.env.NEXT_PUBLIC_CALENDLY_URL ?? "https://calendly.com/zergo-ltd/",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@usezergo.com",
  contactPhone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "",
} as const;

export function getWhatsAppUrl(message?: string): string {
  const number = siteConfig.whatsappNumber.replace(/\D/g, "");
  if (!number) return "#";
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${number}${text}`;
}

export function getCalendlyEmbedUrl(): string {
  const base = siteConfig.calendlyUrl.replace(/\/$/, "");
  return `${base}?embed=true`;
}
