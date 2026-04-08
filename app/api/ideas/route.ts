import { NextResponse } from "next/server";
import { z } from "zod";

import { analyzeIdea } from "@/lib/ai";
import { connectToDatabase } from "@/lib/mongodb";
import { serializeIdea, serializeIdeas } from "@/lib/serializers";
import { Idea } from "@/models/Idea";

export const runtime = "nodejs";

const createIdeaSchema = z.object({
  title: z.string().trim().min(3),
  description: z.string().trim().min(20)
});

export async function GET() {
  try {
    await connectToDatabase();
    const ideas = await Idea.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json(serializeIdeas(ideas));
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to fetch startup ideas."
      },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, description } = createIdeaSchema.parse(body);

    await connectToDatabase();
    const analysis = await analyzeIdea({ title, description });
    const idea = await Idea.create({
      title,
      description,
      analysis
    });

    return NextResponse.json(serializeIdea(idea), { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          error: "Please provide a valid title and a longer description.",
          details: error.flatten()
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to create startup idea analysis."
      },
      { status: 500 }
    );
  }
}
