import { isValidObjectId } from "mongoose";

import { connectToDatabase } from "@/lib/mongodb";
import { serializeIdea, serializeIdeas } from "@/lib/serializers";
import { Idea } from "@/models/Idea";

export async function getIdeas() {
  await connectToDatabase();
  const ideas = await Idea.find().sort({ createdAt: -1 }).lean();
  return serializeIdeas(ideas);
}

export async function getIdeaById(id: string) {
  if (!isValidObjectId(id)) {
    return null;
  }

  await connectToDatabase();
  const idea = await Idea.findById(id).lean();

  if (!idea) {
    return null;
  }

  return serializeIdea(idea);
}
