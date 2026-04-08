import { notFound } from "next/navigation";

import { IdeaReport } from "@/components/ideas/idea-report";
import { getIdeaById } from "@/lib/idea-service";

export const dynamic = "force-dynamic";

type IdeaDetailPageProps = {
  params: {
    id: string;
  };
};

export default async function IdeaDetailPage({ params }: IdeaDetailPageProps) {
  const idea = await getIdeaById(params.id);

  if (!idea) {
    notFound();
  }

  return <IdeaReport idea={idea} />;
}
