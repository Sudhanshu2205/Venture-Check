export function normalizeRiskLevel(value: string) {
  const normalized = value.trim().toLowerCase();

  if (normalized.includes("low")) {
    return "Low";
  }

  if (normalized.includes("medium") || normalized.includes("moderate")) {
    return "Medium";
  }

  if (normalized.includes("high")) {
    return "High";
  }

  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function clampProfitabilityScore(score: number) {
  return Math.min(100, Math.max(0, Math.round(score)));
}

export function getRiskBadgeTone(riskLevel: string) {
  const risk = normalizeRiskLevel(riskLevel);

  if (risk === "Low") {
    return "bg-emerald-500/10 text-emerald-300 ring-emerald-500/20";
  }

  if (risk === "Medium") {
    return "bg-amber-500/10 text-amber-300 ring-amber-500/20";
  }

  if (risk === "High") {
    return "bg-rose-500/10 text-rose-300 ring-rose-500/20";
  }

  return "bg-slate-500/10 text-slate-300 ring-slate-500/20";
}

export function getProfitabilityTone(score: number) {
  if (score >= 75) {
    return "text-blue-300";
  }

  if (score >= 45) {
    return "text-violet-300";
  }

  return "text-slate-300";
}

export function formatIdeaDate(createdAt: string | Date) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(createdAt));
}
