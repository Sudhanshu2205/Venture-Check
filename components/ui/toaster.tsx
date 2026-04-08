"use client";

import { Toaster } from "sonner";

export function AppToaster() {
  return (
    <Toaster
      richColors
      position="top-right"
      toastOptions={{
        classNames: {
          toast:
            "rounded-2xl border border-white/10 bg-[#0f172a] text-slate-100 shadow-2xl shadow-black/30"
        }
      }}
    />
  );
}
