import Link from "next/link";
import type { Metadata } from "next";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Careers — Zergo OS",
  description: "Join the team building the operating system for modern restaurants.",
};

const openings = [
  {
    title: "Full-Stack Engineer",
    location: "Remote / India",
    type: "Full-time",
    description:
      "Build and scale the Zergo OS platform — POS integrations, real-time kitchen systems, and multi-tenant architecture.",
  },
  {
    title: "Product Designer",
    location: "Remote",
    type: "Full-time",
    description:
      "Design intuitive experiences for restaurant operators, kiosk interfaces, and mobile ordering flows.",
  },
  {
    title: "Customer Success Manager",
    location: "India",
    type: "Full-time",
    description:
      "Onboard food court operators, drive adoption, and ensure customers get maximum value from Zergo OS.",
  },
];

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="container mx-auto px-6 py-6 flex items-center justify-between">
          <Link href="/" className="text-xl font-display font-bold">
            Zergo OS
          </Link>
          <Link href="/">
            <Button variant="outline">Back to Home</Button>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-display font-bold mb-4">
            Join the Zergo Team
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We&apos;re building the operating system for QSRs and food courts.
            Help us transform how restaurants run.
          </p>
        </div>

        <div className="space-y-6">
          {openings.map((job) => (
            <div
              key={job.title}
              className="border border-border rounded-xl p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-3">
                <h2 className="text-xl font-semibold">{job.title}</h2>
                <div className="flex gap-2 text-sm text-muted-foreground">
                  <span>{job.location}</span>
                  <span>·</span>
                  <span>{job.type}</span>
                </div>
              </div>
              <p className="text-muted-foreground mb-4">{job.description}</p>
              <a href={`mailto:careers@usezergo.com?subject=${encodeURIComponent(`Application: ${job.title}`)}`}>
                <Button>Apply Now</Button>
              </a>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center p-8 bg-muted/50 rounded-xl">
          <p className="text-muted-foreground mb-4">
            Don&apos;t see a fit? We&apos;re always looking for talented people.
          </p>
          <a href="mailto:careers@usezergo.com">
            <Button variant="outline">Send Open Application</Button>
          </a>
        </div>
      </main>
    </div>
  );
}
