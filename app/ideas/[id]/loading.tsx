import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function IdeaDetailLoading() {
  return (
    <div className="space-y-8">
      <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
        <Card className="border-white/10 bg-white/[0.03]">
          <CardHeader className="space-y-4">
            <Skeleton className="h-4 w-36" />
            <Skeleton className="h-12 w-2/3" />
            <Skeleton className="h-24 w-full" />
          </CardHeader>
        </Card>
        <Card className="border-white/10 bg-white/[0.03]">
          <CardContent className="space-y-4 p-6">
            <Skeleton className="h-8 w-28 rounded-full" />
            <Skeleton className="h-28 w-full" />
            <Skeleton className="h-11 w-full" />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <Card key={index} className="border-white/10 bg-white/[0.03]">
            <CardHeader className="space-y-4">
              <Skeleton className="h-12 w-12 rounded-2xl" />
              <Skeleton className="h-8 w-40" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-28 w-full" />
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
        <Card className="border-white/10 bg-white/[0.03]">
          <CardHeader>
            <Skeleton className="h-8 w-56" />
          </CardHeader>
          <CardContent className="space-y-4">
            {Array.from({ length: 3 }).map((_, index) => (
              <Skeleton key={index} className="h-28 w-full" />
            ))}
          </CardContent>
        </Card>

        <Card className="border-white/10 bg-white/[0.03]">
          <CardHeader>
            <Skeleton className="h-8 w-52" />
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-3">
              {Array.from({ length: 4 }).map((_, index) => (
                <Skeleton key={index} className="h-10 w-24 rounded-full" />
              ))}
            </div>
            <Skeleton className="h-20 w-full" />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
