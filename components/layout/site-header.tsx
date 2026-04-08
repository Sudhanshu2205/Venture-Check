import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#020617]/80 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 via-sky-500 to-violet-500 text-sm font-bold text-white shadow-lg shadow-blue-950/35">
            VC
          </div>
          <div>
            <p className="font-display text-lg font-bold tracking-tight text-foreground">
              VentureCheck
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
              AI Idea Validator
            </p>
          </div>
        </Link>

        <nav className="flex items-center gap-3">
          <Link
            href="/"
            className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
          >
            New Analysis
          </Link>
          <Link
            href="/dashboard"
            className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
          >
            Dashboard
          </Link>
        </nav>
      </div>
    </header>
  );
}
