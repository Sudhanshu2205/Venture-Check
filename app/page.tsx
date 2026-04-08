import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Blocks,
  ShieldCheck
} from "lucide-react";

import { IdeaForm } from "@/components/forms/idea-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const highlights = [
  {
    title: "AI analyst workflow",
    description:
      "Generate a structured startup memo that covers the problem, customer, market, competitors, stack, risk, and justification.",
    icon: BadgeCheck
  },
  {
    title: "Live scoring dashboard",
    description:
      "Every idea lands in a reusable workspace where you can compare profitability and risk without rebuilding context.",
    icon: BarChart3
  },
  {
    title: "Investor-style readout",
    description:
      "The detail page turns a raw prompt into a founder-friendly report with differentiation, progress indicators, and clean signal framing.",
    icon: Blocks
  }
];

const reportSignals = [
  "Problem framing",
  "Target customer",
  "Market landscape",
  "3 competitor differentiators",
  "Suggested tech stack",
  "Risk + profitability readout"
];

export default function HomePage() {
  return (
    <div className="space-y-16">
      <section className="grid gap-10 xl:grid-cols-[1.05fr_0.95fr] xl:items-start">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-blue-300">
            <ShieldCheck className="h-4 w-4" />
            Dark SaaS validation layer
          </div>

          <div className="space-y-6">
            <h1 className="max-w-4xl font-display text-5xl font-semibold tracking-tight text-white sm:text-6xl">
              Validate an AI startup idea with the kind of interface a real
              product deserves.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-400">
              VentureCheck turns a rough concept into a premium startup memo.
              Drop in an idea, get a market narrative, competitor context, risk
              status, and a profitability score that feels more productized than
              prompt-driven.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              href="#validator"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-950/40"
            >
              Submit your idea
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center rounded-xl border border-slate-800 bg-[#0f172a] px-6 py-3 text-sm font-medium text-slate-100 transition-all hover:border-slate-700 hover:bg-slate-900"
            >
              Open dashboard
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <Card className="border-white/10 bg-white/[0.03] hover:scale-[1.02] hover:border-blue-500/20">
              <CardContent className="space-y-2 p-6">
                <p className="text-sm text-slate-400">Structured report</p>
                <p className="font-display text-3xl font-semibold text-white">
                  7 layers
                </p>
              </CardContent>
            </Card>
            <Card className="border-white/10 bg-white/[0.03] hover:scale-[1.02] hover:border-blue-500/20">
              <CardContent className="space-y-2 p-6">
                <p className="text-sm text-slate-400">Competitor scan</p>
                <p className="font-display text-3xl font-semibold text-white">
                  3 rivals
                </p>
              </CardContent>
            </Card>
            <Card className="border-white/10 bg-white/[0.03] hover:scale-[1.02] hover:border-blue-500/20">
              <CardContent className="space-y-2 p-6">
                <p className="text-sm text-slate-400">Decision signal</p>
                <p className="font-display text-3xl font-semibold text-white">
                  0-100 score
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="overflow-hidden border-white/10 bg-white/[0.03]">
            <div className="glass-line h-px w-full" />
            <CardHeader className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
                What every report includes
              </p>
              <CardTitle className="text-3xl font-semibold tracking-tight text-white">
                Everything a founder needs for a first-pass go or no-go
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-2">
                {reportSignals.map((signal) => (
                  <div
                    key={signal}
                    className="rounded-2xl border border-white/8 bg-slate-950/60 px-4 py-3 text-sm text-slate-300"
                  >
                    {signal}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div id="validator" className="xl:pt-4">
          <IdeaForm />
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-3">
        {highlights.map(({ title, description, icon: Icon }) => (
          <Card
            key={title}
            className="border-white/10 bg-white/[0.03] hover:scale-[1.02] hover:border-blue-500/20"
          >
            <CardHeader className="space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-300">
                <Icon className="h-5 w-5" />
              </div>
              <CardTitle className="text-2xl font-medium text-white">
                {title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-7 text-slate-400">{description}</p>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  );
}
