import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service — Zergo OS",
  description: "Terms and conditions for using Zergo OS services.",
};

export default function TermsPage() {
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
        <h1>Terms of Service</h1>
        <p className="text-muted-foreground">Last updated: June 2026</p>

        <h2>Acceptance of Terms</h2>
        <p>
          By accessing or using the Zergo OS website and services, you agree to
          be bound by these Terms of Service.
        </p>

        <h2>Service Description</h2>
        <p>
          Zergo OS provides restaurant technology software including POS,
          ordering, kitchen management, and analytics tools for QSR and food
          court operators.
        </p>

        <h2>Trial and Pilot Programs</h2>
        <p>
          Free trials and pilot programs are subject to availability and may
          include usage limits. Zergo reserves the right to modify or
          discontinue trial offerings at any time.
        </p>

        <h2>Limitation of Liability</h2>
        <p>
          Zergo OS is provided on an &quot;as is&quot; basis. We make no
          warranties regarding uninterrupted service or specific business
          outcomes.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about these terms? Email{" "}
          <a href="mailto:hello@usezergo.com">hello@usezergo.com</a>.
        </p>
      </main>
    </div>
  );
}
