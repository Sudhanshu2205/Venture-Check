"use client";

import { Loader2, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const presets = [
  {
    title: "AI procurement copilot for SMBs",
    description:
      "A SaaS tool that helps small finance teams review vendor contracts, benchmark pricing, and flag renewal risks before spending gets locked in."
  },
  {
    title: "Clinic scheduling assistant for dental practices",
    description:
      "A workflow assistant that predicts no-shows, automates recalls, and fills cancellations in real time using SMS and CRM data."
  },
  {
    title: "Carbon reporting workspace for ecommerce brands",
    description:
      "A lightweight analytics platform that estimates shipping and packaging emissions, then suggests supplier and packaging changes with ROI guidance."
  }
];

const outputSignals = ["Problem", "Market", "Competition", "Profitability"];

export function IdeaForm() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim() || !description.trim()) {
      toast.error("Please add both a title and a description.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/ideas", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title,
          description
        })
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error || "Failed to analyze the idea.");
      }

      toast.success("Analysis complete", {
        description: "Your startup report is ready to review."
      });

      setTitle("");
      setDescription("");
      router.push(`/ideas/${payload._id}`);
      router.refresh();
    } catch (error) {
      toast.error("Analysis failed", {
        description:
          error instanceof Error
            ? error.message
            : "Something went wrong while analyzing the idea."
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card className="relative overflow-hidden border-white/10 bg-[#0f172a]/95 shadow-spotlight">
      <div className="glass-line absolute inset-x-10 top-0 h-px" />
      <div className="absolute right-0 top-0 h-28 w-28 rounded-full bg-blue-500/15 blur-3xl" />
      <CardHeader className="space-y-4">
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">
          <Sparkles className="h-3.5 w-3.5" />
          Live validation
        </div>
        <div className="space-y-3">
          <CardTitle className="text-3xl font-semibold tracking-tight text-white">
            Turn a raw idea into an investor-style memo
          </CardTitle>
          <CardDescription className="max-w-2xl text-sm leading-7 text-slate-400">
            Add a title and a few sentences. We&apos;ll generate a polished
            report with risk, competitors, and a profitability score in one
            flow.
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-3">
            <label className="text-sm font-medium text-slate-200">
              Startup title
            </label>
            <Input
              placeholder="Ex: AI compliance co-pilot for fintech startups"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
            />
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-slate-200">
              What are you building?
            </label>
            <Textarea
              placeholder="Describe the product, who it serves, and what problem it solves."
              value={description}
              onChange={(event) => setDescription(event.target.value)}
            />
            <p className="text-sm text-slate-500">
              Best results come from 2-4 concrete sentences with customer and
              problem context.
            </p>
          </div>

          <Button type="submit" size="lg" disabled={isSubmitting} className="w-full">
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Generating report...
              </>
            ) : (
              "Submit Idea"
            )}
          </Button>
        </form>

        <div className="rounded-[24px] border border-white/8 bg-slate-950/60 p-6 space-y-4">
          <div className="flex flex-wrap gap-2">
            {outputSignals.map((signal) => (
              <span
                key={signal}
                className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-blue-300"
              >
                {signal}
              </span>
            ))}
          </div>
          <p className="text-sm leading-6 text-slate-400">
            Every run stores the full report in MongoDB so the dashboard stays
            useful after the first generation.
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Try a sample
          </p>
          <div className="flex flex-wrap gap-2">
            {presets.map((preset) => (
              <button
                key={preset.title}
                type="button"
                onClick={() => {
                  setTitle(preset.title);
                  setDescription(preset.description);
                }}
                className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-2 text-sm text-slate-300 transition-all hover:border-blue-500/30 hover:bg-blue-500/10 hover:text-blue-200"
              >
                {preset.title}
              </button>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
