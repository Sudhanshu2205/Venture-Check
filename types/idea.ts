export type Competitor = {
  name: string;
  differentiation: string;
};

export type IdeaAnalysis = {
  problem: string;
  customer: string;
  market: string;
  competitor: Competitor[];
  tech_stack: string[];
  risk_level: string;
  profitability_score: number;
  justification: string;
};

export type IdeaRecord = {
  _id: string;
  title: string;
  description: string;
  analysis: IdeaAnalysis;
  createdAt: string;
};
