import { model, models, Schema, type Document } from "mongoose";

import type { IdeaAnalysis } from "@/types/idea";

export interface IIdea extends Document {
  title: string;
  description: string;
  analysis: IdeaAnalysis;
  createdAt: Date;
}

const CompetitorSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    differentiation: {
      type: String,
      required: true,
      trim: true
    }
  },
  { _id: false }
);

const AnalysisSchema = new Schema(
  {
    problem: {
      type: String,
      required: true,
      trim: true
    },
    customer: {
      type: String,
      required: true,
      trim: true
    },
    market: {
      type: String,
      required: true,
      trim: true
    },
    competitor: {
      type: [CompetitorSchema],
      required: true
    },
    tech_stack: {
      type: [String],
      required: true
    },
    risk_level: {
      type: String,
      required: true,
      trim: true
    },
    profitability_score: {
      type: Number,
      required: true,
      min: 0,
      max: 100
    },
    justification: {
      type: String,
      required: true,
      trim: true
    }
  },
  { _id: false }
);

const IdeaSchema = new Schema<IIdea>(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true,
      trim: true
    },
    analysis: {
      type: AnalysisSchema,
      required: true
    }
  },
  {
    timestamps: {
      createdAt: true,
      updatedAt: false
    },
    versionKey: false
  }
);

IdeaSchema.index({ createdAt: -1 });

export const Idea = models.Idea || model<IIdea>("Idea", IdeaSchema);
