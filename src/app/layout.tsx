import type { Metadata } from "next";
import "./globals.css";
import { Geist, Geist_Mono } from "next/font/google";
import VisualEditsMessenger from "../visual-edits/VisualEditsMessenger";
import ErrorReporter from "@/components/ErrorReporter";
import Providers from "@/components/Providers";
import Script from "next/script";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: "Zergo OS — The Operating System for QSRs & Food Courts",
  description:
    "Unify POS, kiosk, mobile ordering, kitchen analytics, and multi-location management for quick-service restaurants and food courts.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL ?? "https://www.usezergo.com"
  ),
  openGraph: {
    title: "Zergo OS — Restaurant Technology Platform",
    description:
      "Streamline operations, boost revenue, and deliver exceptional customer experiences across your food court.",
    url: "/",
    siteName: "Zergo OS",
    type: "website",
  },
  icons: {
    icon: [{ url: "/favicon.svg" }, { url: "/favicon.png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ErrorReporter />
        <Script
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts//route-messenger.js"
          strategy="afterInteractive"
          data-target-origin="*"
          data-message-type="ROUTE_CHANGE"
          data-include-search-params="true"
          data-only-in-iframe="true"
          data-debug="true"
          data-custom-data='{"appName": "YourApp", "version": "1.0.0", "greeting": "hi"}'
        />
        <Providers>{children}</Providers>
        <VisualEditsMessenger />
      </body>
    </html>
  );
}
