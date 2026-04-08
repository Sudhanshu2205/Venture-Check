import { isValidObjectId } from "mongoose";
import { NextResponse } from "next/server";

import { connectToDatabase } from "@/lib/mongodb";
import { serializeIdea } from "@/lib/serializers";
import { Idea } from "@/models/Idea";

export const runtime = "nodejs";

type RouteContext = {
  params: {
    id: string;
  };
};

function invalidIdResponse() {
  return NextResponse.json(
    {
      error: "Invalid idea id."
    },
    { status: 400 }
  );
}

export async function GET(_request: Request, { params }: RouteContext) {
  if (!isValidObjectId(params.id)) {
    return invalidIdResponse();
  }

  try {
    await connectToDatabase();
    const idea = await Idea.findById(params.id).lean();

    if (!idea) {
      return NextResponse.json(
        {
          error: "Idea not found."
        },
        { status: 404 }
      );
    }

    return NextResponse.json(serializeIdea(idea));
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Failed to fetch the idea."
      },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  if (!isValidObjectId(params.id)) {
    return invalidIdResponse();
  }

  try {
    await connectToDatabase();
    const deletedIdea = await Idea.findByIdAndDelete(params.id);

    if (!deletedIdea) {
      return NextResponse.json(
        {
          error: "Idea not found."
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: "Idea deleted successfully."
    });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Failed to delete the idea."
      },
      { status: 500 }
    );
  }
}
