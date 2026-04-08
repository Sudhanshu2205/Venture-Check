import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-3xl items-center justify-center">
      <Card className="w-full border-white/10 bg-white/[0.03] text-center">
        <CardHeader className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
            404
          </p>
          <CardTitle className="text-4xl text-white">
            Idea report not found
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-sm leading-7 text-slate-400">
            The page you are looking for does not exist anymore or the id is invalid.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/" className={buttonVariants()}>
              Validate a new idea
            </Link>
            <Link
              href="/dashboard"
              className={buttonVariants({ variant: "outline" })}
            >
              Open dashboard
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
