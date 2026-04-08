import type { IIdea } from "@/models/Idea";
import {
  clampProfitabilityScore,
  normalizeRiskLevel
} from "@/lib/idea-utils";
import type { IdeaRecord } from "@/types/idea";

export function serializeIdea(idea: IIdea | Record<string, any>): IdeaRecord {
  const base =
    typeof (idea as IIdea).toObject === "function"
      ? (idea as IIdea).toObject()
      : idea;

  return {
    _id: base._id.toString(),
    title: base.title,
    description: base.description,
    analysis: {
      ...base.analysis,
      risk_level: normalizeRiskLevel(base.analysis.risk_level),
      profitability_score: clampProfitabilityScore(
        base.analysis.profitability_score
      )
    },
    createdAt: new Date(base.createdAt).toISOString()
  };
}

export function serializeIdeas(ideas: Array<IIdea | Record<string, any>>) {
  return ideas.map(serializeIdea);
}
