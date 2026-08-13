"use client";

import {
  AlertTriangle,
  Check,
  FileWarning,
  Home,
  ShieldOff,
  TriangleAlert,
} from "lucide-react";
import { useMemo, useState } from "react";
import { READINESS_ITEMS, REJECTION_REASONS } from "@/data/visa-content";

const reasonIcons = [FileWarning, Home, TriangleAlert, ShieldOff];

/** Average approval rate for similar well-prepared routes — not personal probability. */
const AVERAGE_APPROVAL_RATE = 81;

function ApprovalGauge({ percent }: { percent: number }) {
  const radius = 54;
  const stroke = 10;
  const normalized = radius - stroke / 2;
  const circumference = 2 * Math.PI * normalized;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <div className="relative mx-auto h-32 w-32 sm:mx-0 sm:h-36 sm:w-36">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden>
        <circle
          cx="60"
          cy="60"
          r={normalized}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth={stroke}
        />
        <circle
          cx="60"
          cy="60"
          r={normalized}
          fill="none"
          stroke="#16a34a"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-[28px] font-extrabold leading-none text-success">
          {percent}%
        </span>
        <span className="mt-1 max-w-[5.5rem] text-[9px] font-bold uppercase leading-tight tracking-wider text-slate-500">
          Avg. rate
        </span>
      </div>
    </div>
  );
}

type RiskLevel = "LOW" | "MEDIUM" | "HIGH";

function riskFromChecked(count: number, total: number): RiskLevel {
  const ratio = count / total;
  if (ratio >= 0.85) return "LOW";
  if (ratio >= 0.5) return "MEDIUM";
  return "HIGH";
}

const riskStyles: Record<RiskLevel, string> = {
  LOW: "text-emerald-400",
  MEDIUM: "text-amber-400",
  HIGH: "text-orange-400",
};

const riskHints: Record<RiskLevel, { whyTitle: string; gaps: string[]; improve: string[] }> = {
  HIGH: {
    whyTitle: "Why High Risk?",
    gaps: [
      "Financial documents incomplete",
      "Travel documents not fully prepared",
      "Supporting evidence of return intent missing",
    ],
    improve: [
      "Maintain sufficient financial documentation",
      "Provide stronger employment / business evidence",
      "Provide stronger proof of ties to home country",
      "Complete remaining readiness checklist items",
    ],
  },
  MEDIUM: {
    whyTitle: "Why Medium Risk?",
    gaps: [
      "Some document categories still incomplete",
      "Insurance or invitation details may need review",
    ],
    improve: [
      "Finish financial and travel document packs",
      "Align dates across forms, flights, and hotels",
      "Add a clear cover letter and proof of ties",
    ],
  },
  LOW: {
    whyTitle: "Why Low Risk?",
    gaps: ["Most readiness items are marked complete"],
    improve: [
      "Double-check consistency across all files",
      "Keep digital backups of everything you submit",
      "Review appointment day requirements early",
    ],
  },
};

export function ApprovalInsightTab() {
  const [checked, setChecked] = useState<Record<string, boolean>>({
    "visa-app": true,
    identity: true,
  });
  const [whyOpen, setWhyOpen] = useState(true);
  const [improveOpen, setImproveOpen] = useState(true);

  const checkedCount = Object.values(checked).filter(Boolean).length;
  const risk = useMemo(
    () => riskFromChecked(checkedCount, READINESS_ITEMS.length),
    [checkedCount]
  );

  const hints = riskHints[risk];

  function toggle(id: string) {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <div className="space-y-6">
      {/* Average approval — clearly separated from personal readiness */}
      <section className="rounded-2xl border border-slate-100 bg-white p-4 sm:p-6">
        <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:gap-8">
          <ApprovalGauge percent={AVERAGE_APPROVAL_RATE} />
          <div className="text-center sm:text-left">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Average approval rate
            </p>
            <h2 className="mt-1 text-[18px] font-bold text-slate-900 sm:text-[22px]">
              ~{AVERAGE_APPROVAL_RATE}% for well-prepared applicants on similar routes
            </h2>
            <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-slate-600">
              This figure reflects historical outcomes for tourist applications with
              complete documentation—not your personal approval probability. Final
              decisions are made by the Embassy / Consulate.
            </p>
          </div>
        </div>
      </section>

      {/* Personal readiness — separate card */}
      <section className="overflow-hidden rounded-2xl bg-primary p-4 text-white sm:p-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_220px]">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-blue-100">
              Your application readiness
            </p>
            <h3 className="mt-1 text-[17px] font-bold">Preparation checklist</h3>
            <p className="mt-1 text-[13px] text-blue-100">
              Toggle each item when related files are ready. Readiness risk is based
              only on how many items you mark complete—not the average approval rate
              above.
            </p>
            <ul className="mt-4 space-y-2.5">
              {READINESS_ITEMS.map((item) => {
                const isOn = !!checked[item.id];
                return (
                  <li key={item.id}>
                    <label className="flex min-h-12 cursor-pointer items-start gap-3 rounded-xl bg-white/10 px-3 py-2.5 transition hover:bg-white/15">
                      <span className="relative mt-0.5">
                        <input
                          type="checkbox"
                          className="peer sr-only"
                          checked={isOn}
                          onChange={() => toggle(item.id)}
                        />
                        <span className="flex h-5 w-5 items-center justify-center rounded border-2 border-white/50 bg-transparent peer-checked:border-white peer-checked:bg-white peer-focus-visible:ring-2 peer-focus-visible:ring-white">
                          {isOn ? (
                            <Check className="h-3.5 w-3.5 text-primary" strokeWidth={3} />
                          ) : null}
                        </span>
                      </span>
                      <span>
                        <span className="block text-[14px] font-semibold">{item.label}</span>
                        <span className="mt-0.5 block text-[12px] text-blue-100">
                          {item.description}
                        </span>
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="flex flex-col justify-between rounded-2xl bg-primary-deep p-5">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-white/60">
                Estimated risk
              </p>
              <p className={`mt-3 text-[36px] font-extrabold leading-none ${riskStyles[risk]}`}>
                {risk}
              </p>
              <p className="mt-1 text-[13px] font-semibold text-white/90">
                Application readiness
              </p>
              <p className="mt-3 text-[12.5px] leading-relaxed text-white/70">
                Based on {checkedCount} of {READINESS_ITEMS.length} readiness items
                marked complete.
              </p>
            </div>
            <div className="mt-6">
              <div className="h-2 overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-accent-gold transition-all"
                  style={{
                    width: `${(checkedCount / READINESS_ITEMS.length) * 100}%`,
                  }}
                />
              </div>
              <p className="mt-2 text-[11px] text-white/50">
                More complete packages usually equal lower refusal risk.
              </p>
            </div>
          </div>
        </div>

        {/* Risk factors + improve — accordion on all sizes for clarity */}
        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="rounded-xl bg-white/10">
            <button
              type="button"
              className="flex min-h-11 w-full items-center justify-between px-4 py-3 text-left text-[14px] font-bold"
              aria-expanded={whyOpen}
              onClick={() => setWhyOpen((v) => !v)}
            >
              {hints.whyTitle}
              <span className="text-blue-100">{whyOpen ? "−" : "+"}</span>
            </button>
            {whyOpen ? (
              <ul className="space-y-2 px-4 pb-4 text-[13px] text-blue-50">
                {hints.gaps.map((g) => (
                  <li key={g} className="flex gap-2">
                    <span className="text-orange-300" aria-hidden>
                      •
                    </span>
                    {g}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <div className="rounded-xl bg-white/10">
            <button
              type="button"
              className="flex min-h-11 w-full items-center justify-between px-4 py-3 text-left text-[14px] font-bold"
              aria-expanded={improveOpen}
              onClick={() => setImproveOpen((v) => !v)}
            >
              How to Improve
              <span className="text-blue-100">{improveOpen ? "−" : "+"}</span>
            </button>
            {improveOpen ? (
              <ul className="space-y-2 px-4 pb-4 text-[13px] text-blue-50">
                {hints.improve.map((g) => (
                  <li key={g} className="flex gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-300" aria-hidden />
                    {g}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </section>

      <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5">
        <p className="text-[12.5px] leading-relaxed text-slate-600">
          <strong className="font-semibold text-slate-800">Disclaimer:</strong> This
          is an informational readiness estimate, not a guarantee of visa
          approval. Final decisions are made by the Embassy / Consulate.
        </p>
      </div>

      {/* Rejection reasons */}
      <section>
        <h3 className="text-[17px] font-bold text-slate-900 sm:text-[18px]">
          Avoid These Common Rejection Reasons
        </h3>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {REJECTION_REASONS.map((reason, i) => {
            const Icon = reasonIcons[i];
            return (
              <article
                key={reason.id}
                className="rounded-2xl border border-red-100 bg-danger-soft p-4"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-danger shadow-sm">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <h4 className="text-[14px] font-bold text-slate-900">
                      {reason.title}
                    </h4>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">
                      {reason.description}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Denial note */}
      <div className="flex gap-3 rounded-xl border border-amber-200 bg-warning-soft px-4 py-3.5">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden />
        <p className="text-[13px] leading-relaxed text-slate-700">
          If your visa is refused, EU Visa Code Article 32 provides a right to
          appeal. Refusal letters explain the grounds and appeal procedure for
          that consulate. Fix the underlying documentation gap before re-applying.
        </p>
      </div>
    </div>
  );
}
