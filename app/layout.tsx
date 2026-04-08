import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";

import "@/app/globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { AppToaster } from "@/components/ui/toaster";

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body"
});

const displayFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display"
});

export const metadata: Metadata = {
  title: "VentureCheck | AI Startup Idea Validator",
  description:
    "Validate startup ideas with AI-powered market, customer, competitor, and profitability insights."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${bodyFont.variable} ${displayFont.variable} relative min-h-screen overflow-x-hidden bg-[#020617] text-white`}
      >
        <div className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute inset-0 soft-grid opacity-30" />
          <div className="absolute left-[8%] top-20 h-72 w-72 rounded-full bg-blue-500/18 blur-3xl" />
          <div className="absolute right-[8%] top-10 h-80 w-80 rounded-full bg-violet-500/14 blur-3xl" />
          <div className="absolute bottom-10 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-sky-400/10 blur-3xl" />
        </div>

        <SiteHeader />
        <main className="mx-auto w-full max-w-5xl px-6 py-12 lg:px-6">
          {children}
        </main>
        <AppToaster />
      </body>
    </html>
  );
}
