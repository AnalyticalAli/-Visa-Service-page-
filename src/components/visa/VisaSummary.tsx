"use client";

import {
  CalendarDays,
  ChevronDown,
  Clock3,
  DoorOpen,
  FileWarning,
  Stamp,
  Wallet,
} from "lucide-react";
import { useState } from "react";
import { SUMMARY_ITEMS } from "@/data/visa-content";

const iconMap = {
  fileWarning: FileWarning,
  passport: Stamp,
  calendar: CalendarDays,
  clock: Clock3,
  door: DoorOpen,
  wallet: Wallet,
};

/** Compact mobile values — same meaning as summary data, shorter labels. */
const compactValue: Record<string, string> = {
  requirement: "Visa Required",
  type: "Short Stay (Type C)",
  stay: "90 days / 180-day period",
  processing: "15–30 calendar days",
  entry: "Multiple Entry",
  fee: "€80",
};

export function VisaSummary({
  origin,
  visaCategory,
}: {
  origin?: string;
  visaCategory?: string;
}) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <section
      aria-label="Visa summary"
      className="relative z-10 mx-auto -mt-12 max-w-[1280px] px-3 sm:-mt-20 sm:px-5 md:-mt-24"
    >
      <div className="rounded-2xl border border-slate-100 bg-white p-3 shadow-[0_12px_40px_rgba(15,23,42,0.08)] sm:p-5 md:p-6">
        {/* Mobile: compact 2-column grid */}
        <ul className="grid grid-cols-2 gap-2 sm:hidden">
          {SUMMARY_ITEMS.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <li
                key={item.id}
                className="rounded-xl border border-slate-100 bg-slate-50/60 p-2.5"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-primary">
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                  {item.label === "Processing Time" ? "Processing" : item.label}
                </p>
                <p className="mt-0.5 text-[12.5px] font-bold leading-snug text-slate-900">
                  {compactValue[item.id] ?? item.value}
                </p>
                {showDetails ? (
                  <p className="mt-0.5 text-[11px] leading-snug text-slate-500">
                    {item.id === "requirement" && origin
                      ? `For passport holders from ${origin}`
                      : item.id === "type" && visaCategory
                        ? visaCategory
                        : item.hint}
                  </p>
                ) : null}
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          className="mt-2 flex min-h-11 w-full items-center justify-center gap-1 text-[13px] font-semibold text-primary sm:hidden"
          aria-expanded={showDetails}
          onClick={() => setShowDetails((v) => !v)}
        >
          {showDetails ? "Hide details" : "View all details"}
          <ChevronDown
            className={["h-4 w-4 transition", showDetails ? "rotate-180" : ""].join(" ")}
            aria-hidden
          />
        </button>

        {/* Tablet / desktop: original multi-column layout */}
        <ul className="hidden gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 xl:gap-3">
          {SUMMARY_ITEMS.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <li
                key={item.id}
                className="flex items-start gap-3 rounded-xl border border-transparent p-1 sm:block xl:border-0"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-primary">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <div className="min-w-0 sm:mt-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                    {item.label}
                  </p>
                  <p className="mt-1 text-[13px] font-bold leading-snug text-slate-900 sm:text-[13.5px]">
                    {item.value}
                  </p>
                  <p className="mt-0.5 text-[11.5px] leading-snug text-slate-500">
                    {item.id === "requirement" && origin
                      ? `For passport holders from ${origin}`
                      : item.id === "type" && visaCategory
                        ? visaCategory
                        : item.hint}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
