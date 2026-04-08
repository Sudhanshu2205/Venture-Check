import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  formatIdeaDate,
  getProfitabilityTone,
  getRiskBadgeTone
} from "@/lib/idea-utils";
import type { IdeaRecord } from "@/types/idea";

type IdeasListProps = {
  ideas: IdeaRecord[];
};

export function IdeasList({ ideas }: IdeasListProps) {
  if (!ideas.length) {
    return (
      <Card className="border-dashed border-white/10 bg-white/[0.03]">
        <CardContent className="flex min-h-[320px] flex-col items-center justify-center gap-4 py-16 text-center">
          <div className="rounded-full bg-blue-500/10 p-4 text-blue-300">
            <ArrowUpRight className="h-6 w-6" />
          </div>
          <div className="space-y-3">
            <h2 className="font-display text-2xl font-semibold text-white">
              No ideas yet
            </h2>
            <p className="max-w-md text-sm leading-6 text-slate-400">
              Your validated ideas will appear here. Start on the home page and
              generate the first report.
            </p>
          </div>
          <Link
            href="/"
            className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-950/35"
          >
            Validate an idea
          </Link>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {ideas.map((idea) => (
        <Link key={idea._id} href={`/ideas/${idea._id}`} className="group block">
          <Card className="h-full border-white/10 bg-white/[0.03] hover:scale-[1.02] hover:border-blue-500/20 hover:bg-white/[0.05]">
            <CardHeader className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    {formatIdeaDate(idea.createdAt)}
                  </p>
                  <CardTitle className="text-2xl font-medium leading-tight text-white">
                    {idea.title}
                  </CardTitle>
                </div>
                <ArrowUpRight className="mt-1 h-5 w-5 text-slate-500 transition group-hover:text-blue-300" />
              </div>
              <p className="line-clamp-3 text-sm leading-6 text-slate-400">
                {idea.description}
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <Badge className={getRiskBadgeTone(idea.analysis.risk_level)}>
                  {idea.analysis.risk_level} risk
                </Badge>
                <span className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                  Market verdict
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Profitability score</span>
                  <span
                    className={`font-semibold ${getProfitabilityTone(
                      idea.analysis.profitability_score
                    )}`}
                  >
                    {idea.analysis.profitability_score}/100
                  </span>
                </div>
                <Progress value={idea.analysis.profitability_score} />
              </div>

              <div className="flex items-center justify-between text-sm text-slate-500">
                <span>Open full report</span>
                <span className="transition group-hover:text-blue-300">
                  Read analysis
                </span>
              </div>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}
