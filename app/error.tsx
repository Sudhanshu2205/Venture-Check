"use client";

import { useEffect } from "react";

import "@/app/globals.css";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function GlobalError({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body className="bg-background text-white">
        <main className="mx-auto flex min-h-screen max-w-5xl items-center justify-center px-6 py-12">
          <Card className="w-full max-w-2xl border-white/10 bg-white/[0.03]">
            <CardHeader>
              <CardTitle className="text-3xl text-white">
                Something went off track
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-sm leading-7 text-slate-400">
                The app hit an unexpected error while loading this view. You can
                retry the request or head back to the home page.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button onClick={reset}>Try again</Button>
                <a
                  href="/"
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-slate-800 px-5 text-sm font-semibold text-slate-200 transition hover:border-slate-700 hover:bg-slate-900"
                >
                  Go home
                </a>
              </div>
            </CardContent>
          </Card>
        </main>
      </body>
    </html>
  );
}
