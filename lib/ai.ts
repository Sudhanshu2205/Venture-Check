import OpenAI from "openai";
import { z } from "zod";

import {
  clampProfitabilityScore,
  normalizeRiskLevel
} from "@/lib/idea-utils";
import type { IdeaAnalysis } from "@/types/idea";

const prompt =
  "You are a senior startup analyst. Return ONLY valid JSON with: problem, customer, market, competitor (3 items with name + differentiation), tech_stack (array), risk_level, profitability_score (0-100), justification.";

const competitorSchema = z.object({
  name: z.string().min(1),
  differentiation: z.string().min(1)
});

export const ideaAnalysisSchema = z.object({
  problem: z.string().min(1),
  customer: z.string().min(1),
  market: z.string().min(1),
  competitor: z.array(competitorSchema).length(3),
  tech_stack: z.array(z.string().min(1)).min(1),
  risk_level: z.string().min(1),
  profitability_score: z.number().min(0).max(100),
  justification: z.string().min(1)
});

const ideaAnalysisJsonSchema = {
  name: "startup_idea_analysis",
  strict: true,
  schema: {
    type: "object",
    additionalProperties: false,
    properties: {
      problem: { type: "string" },
      customer: { type: "string" },
      market: { type: "string" },
      competitor: {
        type: "array",
        minItems: 3,
        maxItems: 3,
        items: {
          type: "object",
          additionalProperties: false,
          properties: {
            name: { type: "string" },
            differentiation: { type: "string" }
          },
          required: ["name", "differentiation"]
        }
      },
      tech_stack: {
        type: "array",
        minItems: 1,
        items: { type: "string" }
      },
      risk_level: { type: "string" },
      profitability_score: {
        type: "number",
        minimum: 0,
        maximum: 100
      },
      justification: { type: "string" }
    },
    required: [
      "problem",
      "customer",
      "market",
      "competitor",
      "tech_stack",
      "risk_level",
      "profitability_score",
      "justification"
    ]
  }
} as const;

function getMockIdeaAnalysis(input: {
  title: string;
  description: string;
}): IdeaAnalysis {
  const title = input.title.trim();
  const description = input.description.trim();
  const lower = `${title} ${description}`.toLowerCase();

  const b2bSignals = ["business", "team", "company", "companies", "smb", "sales"];
  const consumerSignals = ["consumer", "creator", "student", "patient", "family"];
  const workflowSignals = ["automation", "assistant", "copilot", "workflow"];
  const marketplaceSignals = ["marketplace", "vendor", "platform", "network"];

  const scoreBase =
    52 +
    (b2bSignals.some((signal) => lower.includes(signal)) ? 12 : 0) +
    (workflowSignals.some((signal) => lower.includes(signal)) ? 10 : 0) +
    (marketplaceSignals.some((signal) => lower.includes(signal)) ? 4 : 0) -
    (consumerSignals.some((signal) => lower.includes(signal)) ? 4 : 0);

  const profitabilityScore = clampProfitabilityScore(scoreBase);
  const riskLevel =
    profitabilityScore >= 75
      ? "Low"
      : profitabilityScore >= 58
        ? "Medium"
        : "High";

  const customer = b2bSignals.some((signal) => lower.includes(signal))
    ? "Operations-heavy business teams that need a faster, lower-friction way to make recurring decisions."
    : "Digitally active end users looking for a simpler and more trustworthy way to solve a recurring problem.";

  const market = marketplaceSignals.some((signal) => lower.includes(signal))
    ? "The opportunity sits in a large workflow software market where fragmented tools leave room for a more opinionated operating layer."
    : "The market is attractive if the product can narrow into a clear wedge and show measurable ROI in a single team or use case first.";

  const techStack = workflowSignals.some((signal) => lower.includes(signal))
    ? ["Next.js", "Node.js", "MongoDB", "Tailwind CSS", "LLM API", "Stripe"]
    : ["Next.js", "TypeScript", "MongoDB", "Tailwind CSS", "Analytics", "Payments"];

  return {
    problem: `Founders exploring "${title}" are usually attacking a real coordination and decision-making problem, but the pain needs to be quantified more explicitly before scaling go-to-market.`,
    customer,
    market,
    competitor: [
      {
        name: `${title} Suite`,
        differentiation:
          "Competes on breadth, while your concept can win by focusing on a narrower workflow and faster time-to-value."
      },
      {
        name: "Legacy workflow tools",
        differentiation:
          "Incumbents already own parts of the workflow, but they often lack AI-native guidance and a modern user experience."
      },
      {
        name: "Manual consultants and agencies",
        differentiation:
          "The strongest wedge is replacing fragmented human-heavy execution with a repeatable software product."
      }
    ],
    tech_stack: techStack,
    risk_level: riskLevel,
    profitability_score: profitabilityScore,
    justification: `This mock analysis is based on heuristic signals from the title and description. "${title}" looks strongest if it targets a repeatable workflow, shows ROI quickly, and narrows into a specific customer segment before broadening.`
  };
}

function createOpenRouterClient() {
  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!apiKey) {
    throw new Error("Please define the OPENROUTER_API_KEY environment variable.");
  }

  return new OpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey,
    defaultHeaders: {
      "HTTP-Referer":
        process.env.OPENROUTER_SITE_URL || "http://localhost:3000",
      "X-Title":
        process.env.OPENROUTER_SITE_NAME || "VentureCheck"
    }
  });
}

export async function analyzeIdea(input: {
  title: string;
  description: string;
}): Promise<IdeaAnalysis> {
  if (process.env.MOCK_AI === "true") {
    return getMockIdeaAnalysis(input);
  }

  const model = process.env.OPENROUTER_MODEL || "openai/gpt-5.2";
  const client = createOpenRouterClient();

  try {
    const completion = await client.chat.completions.create({
      model,
      temperature: 0.2,
      messages: [
        {
          role: "system",
          content: prompt
        },
        {
          role: "user",
          content: `Title: ${input.title}\nDescription: ${input.description}`
        }
      ],
      response_format: {
        type: "json_schema",
        json_schema: ideaAnalysisJsonSchema
      }
    });

    const content = completion.choices[0]?.message?.content;

    if (!content) {
      throw new Error("OpenRouter returned an empty response.");
    }

    const parsed = ideaAnalysisSchema.parse(JSON.parse(content));

    return {
      ...parsed,
      risk_level: normalizeRiskLevel(parsed.risk_level),
      profitability_score: clampProfitabilityScore(
        parsed.profitability_score
      )
    };
  } catch (error) {
    if (error instanceof z.ZodError) {
      throw new Error(
        "OpenRouter returned a response that did not match the expected JSON schema."
      );
    }

    if (error instanceof SyntaxError) {
      throw new Error("OpenRouter returned invalid JSON.");
    }

    throw new Error(
      error instanceof Error
        ? error.message
        : "Failed to analyze the startup idea."
    );
  }
}
