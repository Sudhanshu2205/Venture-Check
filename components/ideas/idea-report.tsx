import Link from "next/link";
import {
  ArrowLeft,
  CircleCheckBig,
  Layers3,
  Target,
  Users2
} from "lucide-react";

import { DeleteIdeaButton } from "@/components/ideas/delete-idea-button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  formatIdeaDate,
  getProfitabilityTone,
  getRiskBadgeTone
} from "@/lib/idea-utils";
import type { IdeaRecord } from "@/types/idea";

type IdeaReportProps = {
  idea: IdeaRecord;
};

const insightCards = [
  {
    key: "problem",
    label: "Problem",
    icon: CircleCheckBig
  },
  {
    key: "customer",
    label: "Customer",
    icon: Users2
  },
  {
    key: "market",
    label: "Market",
    icon: Layers3
  }
] as const;

export function IdeaReport({ idea }: IdeaReportProps) {
  return (
    <div className="space-y-8">
      <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
        <Card className="overflow-hidden border-white/10 bg-white/[0.03]">
          <div className="glass-line h-px w-full" />
          <CardContent className="space-y-6 p-8">
            <div className="space-y-4">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-blue-300"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to dashboard
              </Link>
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
                  Generated {formatIdeaDate(idea.createdAt)}
                </p>
                <h1 className="font-display text-4xl font-semibold tracking-tight text-white">
                  {idea.title}
                </h1>
                <p className="max-w-3xl text-base leading-7 text-slate-400">
                  {idea.description}
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[24px] border border-white/8 bg-slate-950/60 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Competitor coverage
                </p>
                <div className="mt-3 flex items-center gap-3">
                  <div className="rounded-2xl bg-blue-500/10 p-3 text-blue-300">
                    <Target className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-2xl font-semibold text-white">
                      {idea.analysis.competitor.length} mapped
                    </p>
                    <p className="text-sm text-slate-400">
                      Differentiation snapshot ready
                    </p>
                  </div>
                </div>
              </div>
              <div className="rounded-[24px] border border-white/8 bg-slate-950/60 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Suggested stack
                </p>
                <p className="mt-3 text-2xl font-semibold text-white">
                  {idea.analysis.tech_stack.length} recommendations
                </p>
                <p className="mt-1 text-sm text-slate-400">
                  Ready to translate into an MVP architecture
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-white/10 bg-white/[0.03]">
          <CardContent className="space-y-6 p-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Risk status
              </p>
              <Badge className={getRiskBadgeTone(idea.analysis.risk_level)}>
                {idea.analysis.risk_level} risk
              </Badge>
            </div>

            <div className="space-y-4 rounded-[24px] border border-white/8 bg-slate-950/60 p-5">
              <div className="flex items-end justify-between gap-4">
                <span className="text-sm text-slate-400">Profitability</span>
                <span
                  className={`text-3xl font-semibold ${getProfitabilityTone(
                    idea.analysis.profitability_score
                  )}`}
                >
                  {idea.analysis.profitability_score}/100
                </span>
              </div>
              <Progress value={idea.analysis.profitability_score} />
              <p className="text-sm leading-6 text-slate-400">
                {idea.analysis.justification}
              </p>
            </div>

            <DeleteIdeaButton id={idea._id} />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {insightCards.map(({ key, label, icon: Icon }) => (
          <Card
            key={key}
            className="border-white/10 bg-white/[0.03] hover:scale-[1.02] hover:border-blue-500/20"
          >
            <CardHeader className="space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-300">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <CardDescription className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  {label}
                </CardDescription>
                <CardTitle className="mt-2 text-2xl font-medium text-white">
                  {label} snapshot
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-7 text-slate-400">
                {idea.analysis[key]}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
        <Card className="border-white/10 bg-white/[0.03]">
          <CardHeader>
            <CardDescription className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              Competitors
            </CardDescription>
            <CardTitle className="text-2xl font-medium text-white">
              Where this idea stands out
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {idea.analysis.competitor.map((item, index) => (
              <div
                key={`${item.name}-${index}`}
                className="rounded-[24px] border border-white/8 bg-slate-950/60 p-5 transition-all hover:border-blue-500/20 hover:bg-slate-950/80"
              >
                <div className="mb-2 flex items-center justify-between gap-3">
                  <h3 className="font-display text-lg font-semibold text-white">
                    {item.name}
                  </h3>
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    Rival {index + 1}
                  </span>
                </div>
                <p className="text-sm leading-6 text-slate-400">
                  {item.differentiation}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-white/10 bg-white/[0.03]">
          <CardHeader>
            <CardDescription className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              Suggested build
            </CardDescription>
            <CardTitle className="text-2xl font-medium text-white">
              Recommended tech stack
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {idea.analysis.tech_stack.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-2 text-sm font-medium text-blue-200"
                >
                  {item}
                </span>
              ))}
            </div>
            <p className="text-sm leading-7 text-slate-400">
              Use these recommendations as the default implementation path when
              converting the report into an MVP backlog.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
