"use client";

import {
  AlertOctagon,
  Ban,
  ChevronDown,
  FileWarning,
  Gavel,
  PlaneTakeoff,
  TriangleAlert,
} from "lucide-react";
import { useMemo, useState } from "react";
import { ENTRY_TYPES, OVERSTAY_CONSEQUENCES, SCHENGEN_COUNTRIES } from "@/data/visa-content";

const consequenceIcons = [Ban, Gavel, FileWarning, PlaneTakeoff, TriangleAlert];

/**
 * Simplified remaining-days estimate using existing product logic:
 * available = max(0, min(90, 90 - daysUsed)).
 * Not a full rolling 180-day legal engine.
 */
export function EntryExitTab() {
  const [daysUsed, setDaysUsed] = useState(0);
  const [entryDate, setEntryDate] = useState("");
  const [openRule, setOpenRule] = useState<string | null>("rule");

  const available = useMemo(() => {
    return Math.max(0, Math.min(90, 90 - daysUsed));
  }, [daysUsed]);

  function onDaysChange(raw: string) {
    const n = Number(raw);
    if (Number.isNaN(n)) {
      setDaysUsed(0);
      return;
    }
    setDaysUsed(Math.max(0, Math.min(90, Math.floor(n))));
  }

  function toggle(id: string) {
    setOpenRule((prev) => (prev === id ? null : id));
  }

  const accordionSections = [
    {
      id: "entry-type",
      title: "Entry Type",
      body: (
        <ul className="space-y-3">
          {ENTRY_TYPES.map((t) => (
            <li key={t.id} className="text-[13.5px] leading-relaxed text-slate-600">
              <strong className="text-slate-800">{t.label}:</strong> {t.description}
            </li>
          ))}
        </ul>
      ),
    },
    {
      id: "other",
      title: "Other Important Rules",
      body: (
        <ul className="list-disc space-y-2 pl-5 text-[13.5px] leading-relaxed text-slate-600">
          <li>
            Days are counted for the whole Schengen zone, not per country—Italy
            and France share the same 90-day pool.
          </li>
          <li>
            Transit days where you pass border control typically count toward
            presence.
          </li>
          <li>
            Multiple entries do not reset the 90-day limit inside a 180-day
            lookback.
          </li>
          <li>
            National long-stay visas or residence permits follow different rules
            and are outside Type C short-stay calculations.
          </li>
        </ul>
      ),
    },
    {
      id: "overstay",
      title: "Overstay Consequences",
      body: (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {OVERSTAY_CONSEQUENCES.map((item, i) => {
            const Icon = consequenceIcons[i];
            return (
              <article
                key={item.id}
                className="rounded-xl border border-red-100 bg-danger-soft p-3"
              >
                <div className="flex items-start gap-2.5">
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-danger" aria-hidden />
                  <div>
                    <h4 className="text-[13px] font-bold text-slate-900">{item.title}</h4>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ),
    },
    {
      id: "countries",
      title: `Schengen Countries (${SCHENGEN_COUNTRIES.length})`,
      body: (
        <ul className="flex flex-wrap gap-1.5">
          {SCHENGEN_COUNTRIES.map((c) => (
            <li
              key={c}
              className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[12px] font-medium text-slate-700"
            >
              {c}
            </li>
          ))}
        </ul>
      ),
    },
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* 90/180 headline + calculator first (especially mobile) */}
      <section>
        <p className="text-[11px] font-bold uppercase tracking-wider text-primary">
          90 / 180 day rule
        </p>
        <h2 className="mt-1 text-[18px] font-bold text-slate-900 sm:text-[22px]">
          Understanding the Schengen 90/180-Day Rule
        </h2>
        <p className="mt-2 text-[14px] leading-relaxed text-slate-600 sm:mt-3 sm:text-[14.5px]">
          You may stay up to <strong>90 days</strong> within any rolling{" "}
          <strong>180-day period</strong> across the Schengen Area. The clock is
          not a fixed calendar half-year—it looks back 180 days from each day you
          are present.
        </p>
      </section>

      {/* Calculator — prominent */}
      <section className="overflow-hidden rounded-2xl bg-primary p-4 text-white sm:p-6">
        <h3 className="text-[16px] font-bold sm:text-[18px]">
          Check your remaining days
        </h3>
        <p className="mt-1.5 text-[13px] leading-relaxed text-blue-100">
          Enter planned entry date (for reference) and days already used in your
          current 180-day lookback. This uses the app&apos;s simple estimate:
          90 − days used.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-100">
              Date of entry
            </span>
            <input
              type="date"
              value={entryDate}
              onChange={(e) => setEntryDate(e.target.value)}
              className="mt-1.5 h-12 w-full rounded-xl border-0 bg-white px-4 text-[15px] font-semibold text-slate-900 outline-none focus:ring-2 focus:ring-accent-gold"
            />
          </label>
          <label className="block">
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-100">
              Previous Schengen days used
            </span>
            <input
              type="number"
              min={0}
              max={90}
              value={daysUsed}
              onChange={(e) => onDaysChange(e.target.value)}
              className="mt-1.5 h-12 w-full rounded-xl border-0 bg-white px-4 text-[18px] font-bold text-slate-900 outline-none focus:ring-2 focus:ring-accent-gold"
              aria-describedby="days-used-help"
            />
          </label>
        </div>

        <p id="days-used-help" className="mt-2 text-[12px] text-blue-100/90">
          Estimate only — not an official border calculation. Always confirm with
          official tools before travel.
        </p>

        <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
          <div className="rounded-xl bg-primary-deep/50 px-2 py-4 text-center sm:px-3">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-blue-100 sm:text-[11px]">
              Days used
            </p>
            <p className="mt-1 text-[22px] font-extrabold text-white sm:text-[28px]">
              {daysUsed}
            </p>
          </div>
          <div className="rounded-xl bg-primary-deep/50 px-2 py-4 text-center sm:px-3">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-blue-100 sm:text-[11px]">
              Remaining
            </p>
            <p className="mt-1 text-[22px] font-extrabold text-accent-gold sm:text-[28px]">
              {available}
            </p>
          </div>
          <div className="rounded-xl bg-primary-deep/50 px-2 py-4 text-center sm:px-3">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-blue-100 sm:text-[11px]">
              Allowed
            </p>
            <p className="mt-1 text-[22px] font-extrabold text-white sm:text-[28px]">
              90
            </p>
          </div>
        </div>
      </section>

      {/* Example + details — progressive disclosure on mobile */}
      <section className="rounded-xl border border-amber-200 bg-warning-soft px-4 py-4">
        <p className="text-[11px] font-bold uppercase tracking-wider text-amber-800">
          Example scenario
        </p>
        <p className="mt-2 text-[13.5px] leading-relaxed text-slate-700">
          If you enter the Schengen Area on 1 January and stay 30 days, leave,
          then return on 1 April for another 60 days, you have used 90 days
          within the relevant 180-day lookback. A further stay soon after would
          likely breach the rule until earlier days fall outside the window.
        </p>
      </section>

      <div className="space-y-2">
        {accordionSections.map((section) => {
          const open = openRule === section.id;
          return (
            <div
              key={section.id}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white"
            >
              <button
                type="button"
                className="flex min-h-12 w-full items-center justify-between gap-2 px-4 py-3 text-left"
                aria-expanded={open}
                onClick={() => toggle(section.id)}
              >
                <span className="text-[14px] font-bold text-slate-900">
                  {section.title}
                </span>
                <ChevronDown
                  className={[
                    "h-5 w-5 shrink-0 text-slate-400 transition",
                    open ? "rotate-180 text-primary" : "",
                  ].join(" ")}
                  aria-hidden
                />
              </button>
              {open ? (
                <div className="border-t border-slate-100 px-4 py-4">{section.body}</div>
              ) : null}
            </div>
          );
        })}
      </div>

      {/* Desktop-friendly expanded overstay was in accordion; keep alert header */}
      <div className="flex gap-2.5 rounded-xl border border-red-100 bg-danger-soft px-4 py-3">
        <AlertOctagon className="mt-0.5 h-5 w-5 shrink-0 text-danger" aria-hidden />
        <p className="text-[13px] leading-relaxed text-slate-700">
          Exceeding authorized stay can trigger legal and administrative
          consequences. Open &quot;Overstay Consequences&quot; above for detail.
        </p>
      </div>
    </div>
  );
}
