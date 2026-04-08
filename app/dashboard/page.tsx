import { Lightbulb, TrendingUp } from "lucide-react";

import { IdeasList } from "@/components/dashboard/ideas-list";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getIdeas } from "@/lib/idea-service";
import type { IdeaRecord } from "@/types/idea";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  let ideas: IdeaRecord[] = [];
  let databaseError: string | null = null;

  try {
    ideas = await getIdeas();
  } catch (error) {
    databaseError =
      error instanceof Error
        ? error.message
        : "Database connection is not ready yet.";
  }

  const averageScore = ideas.length
    ? Math.round(
        ideas.reduce(
          (total, idea) => total + idea.analysis.profitability_score,
          0
        ) / ideas.length
      )
    : 0;

  return (
    <div className="space-y-8">
      <section className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
            Dashboard
          </p>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-white">
            Your validated startup ideas
          </h1>
          <p className="max-w-2xl text-base leading-7 text-slate-400">
            Compare opportunities at a glance, then open any report for the
            full AI-generated analysis.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Card className="border-white/10 bg-white/[0.03] hover:scale-[1.02] hover:border-blue-500/20">
            <CardContent className="flex min-w-[220px] items-center gap-4 p-6">
              <div className="rounded-2xl bg-blue-500/10 p-3 text-blue-300">
                <Lightbulb className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <p className="text-sm text-slate-400">Ideas stored</p>
                <p className="font-display text-3xl font-semibold text-white">
                  {ideas.length}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-white/10 bg-white/[0.03] hover:scale-[1.02] hover:border-violet-500/20">
            <CardContent className="flex min-w-[220px] items-center gap-4 p-6">
              <div className="rounded-2xl bg-violet-500/10 p-3 text-violet-300">
                <TrendingUp className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <p className="text-sm text-slate-400">Avg. score</p>
                <p className="font-display text-3xl font-semibold text-white">
                  {averageScore}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {databaseError ? (
        <Card className="border-amber-500/20 bg-amber-500/5">
          <CardHeader className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
              Local setup needed
            </p>
            <CardTitle className="text-2xl font-medium text-white">
              Mock AI is ready, but MongoDB still needs to be available
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm leading-7 text-slate-300">
              The app is configured to work without an OpenRouter key when
              <code className="mx-1 rounded bg-slate-900 px-1.5 py-0.5 text-slate-100">
                MOCK_AI=true
              </code>
              , but it still stores ideas in MongoDB. Start a local MongoDB
              server or point <code className="mx-1 rounded bg-slate-900 px-1.5 py-0.5 text-slate-100">MONGODB_URI</code> to
              MongoDB Atlas.
            </p>
            <p className="text-sm text-slate-400">
              Current database error: {databaseError}
            </p>
          </CardContent>
        </Card>
      ) : null}

      <IdeasList ideas={ideas} />
    </div>
  );
}
