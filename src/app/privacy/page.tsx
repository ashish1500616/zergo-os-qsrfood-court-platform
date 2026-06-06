import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Zergo OS",
  description: "How Zergo OS collects, uses, and protects your information.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="container mx-auto px-6 py-6">
          <Link href="/" className="text-xl font-display font-bold">
            Zergo OS
          </Link>
        </div>
      </header>
      <main className="container mx-auto px-6 py-12 max-w-3xl prose prose-neutral">
        <h1>Privacy Policy</h1>
        <p className="text-muted-foreground">Last updated: June 2026</p>

        <h2>Information We Collect</h2>
        <p>
          When you submit a form on our website (demo requests, contact forms,
          brochure downloads), we collect the information you provide such as
          your name, email address, phone number, and company details.
        </p>

        <h2>How We Use Your Information</h2>
        <p>
          We use your information to respond to inquiries, schedule demos,
          provide product information, and improve our services. We do not sell
          your personal data to third parties.
        </p>

        <h2>Data Retention</h2>
        <p>
          We retain lead information for as long as necessary to fulfill the
          purposes described in this policy or as required by law.
        </p>

        <h2>Contact</h2>
        <p>
          For privacy-related questions, contact us at{" "}
          <a href="mailto:hello@usezergo.com">hello@usezergo.com</a>.
        </p>
      </main>
    </div>
  );
}
