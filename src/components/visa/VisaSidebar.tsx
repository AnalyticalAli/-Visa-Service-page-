"use client";

import {
  Check,
  ChevronLeft,
  ChevronRight,
  Mail,
  Phone,
} from "lucide-react";
import { useState } from "react";
import {
  ASSISTANCE_FEE,
  OFFICIAL_VISA_FEE,
  PACKAGE_INCLUDES,
} from "@/data/visa-content";

const SNAPSHOTS_BASE = [
  {
    id: "appointment",
    title: "Visa Appointment",
    subtitle: "SAMPLE",
    cta: "View Visa Appointment",
  },
  {
    id: "cover",
    title: "Cover Letter",
    subtitle: "SAMPLE",
    cta: "View Cover Letter",
  },
];

export function VisaSidebar({ destination = "Italy" }: { destination?: string }) {
  const [index, setIndex] = useState(0);
  const SNAPSHOTS = [
    ...SNAPSHOTS_BASE,
    {
      id: "itinerary",
      title: `${destination} Itinerary`,
      subtitle: "SAMPLE",
      cta: "View Itinerary Letter",
    },
  ];
  const current = SNAPSHOTS[index];

  function prev() {
    setIndex((i) => (i === 0 ? SNAPSHOTS.length - 1 : i - 1));
  }
  function next() {
    setIndex((i) => (i === SNAPSHOTS.length - 1 ? 0 : i + 1));
  }

  return (
    <aside className="space-y-4 lg:sticky lg:top-6 lg:self-start">
      {/* Pricing — clear fee separation */}
      <div
        id="apply"
        className="scroll-mt-28 rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_8px_30px_rgba(15,23,42,0.06)] sm:p-6"
      >
        <p className="text-[15px] font-bold text-slate-900">Ready to apply?</p>

        <div className="mt-4 space-y-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              {OFFICIAL_VISA_FEE.label}
            </p>
            <p className="mt-1 text-[22px] font-extrabold leading-none text-slate-900">
              {OFFICIAL_VISA_FEE.amount}
            </p>
            <p className="mt-1 text-[12px] font-medium text-slate-600">
              {OFFICIAL_VISA_FEE.paidTo}
            </p>
            <p className="mt-0.5 text-[11.5px] text-slate-500">{OFFICIAL_VISA_FEE.note}</p>
          </div>

          <div className="rounded-xl border border-primary/20 bg-blue-50/70 p-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-primary">
              {ASSISTANCE_FEE.label}
            </p>
            <p className="mt-1 text-[22px] font-extrabold leading-none text-slate-900">
              {ASSISTANCE_FEE.amount}{" "}
              <span className="text-[14px] font-semibold text-slate-500">/ Person</span>
            </p>
            <p className="mt-1 text-[12px] font-medium text-slate-600">
              {ASSISTANCE_FEE.paidTo}
            </p>
            <p className="mt-0.5 text-[11.5px] text-slate-500">{ASSISTANCE_FEE.note}</p>
          </div>

          <div className="rounded-xl border border-dashed border-slate-300 px-3 py-2.5">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Total estimated cost
            </p>
            <p className="mt-1 text-[15px] font-bold text-slate-900">
              {OFFICIAL_VISA_FEE.amount} + {ASSISTANCE_FEE.amount}
            </p>
            <p className="mt-0.5 text-[11.5px] text-slate-500">
              Official fee and assistance fee are paid separately.
            </p>
          </div>
        </div>

        <p className="mt-5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
          What&apos;s included in assistance
        </p>
        <ul className="mt-3 space-y-2.5">
          {PACKAGE_INCLUDES.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-[13.5px] text-slate-700">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-success">
                <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
              </span>
              {item.replace("Italy", destination)}
            </li>
          ))}
        </ul>

        <p className="mt-4 rounded-lg bg-blue-50 px-3 py-2 text-[11.5px] leading-relaxed text-slate-600">
          Embassy / VAC fees are paid separately at the appointment unless noted.
          The ${ASSISTANCE_FEE.amount.replace("$", "")} package does not replace the official visa fee.
        </p>

        <a
          href="#apply"
          className="mt-4 flex h-12 w-full items-center justify-center rounded-xl bg-primary text-[15px] font-bold text-white transition hover:bg-primary-dark"
        >
          Start My Visa Application
        </a>
      </div>

      {/* Help — visible on tablet+; mobile uses sticky CTA + consolidated help */}
      <div className="hidden rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_8px_30px_rgba(15,23,42,0.06)] sm:block">
        <p className="text-[14px] font-bold text-slate-900">
          Need help? Talk to an expert
        </p>
        <ul className="mt-3 space-y-2.5">
          <li>
            <a
              href="tel:+12125550189"
              className="inline-flex min-h-11 items-center gap-2 text-[13.5px] font-medium text-slate-700 hover:text-primary"
            >
              <Phone className="h-4 w-4 text-primary" aria-hidden />
              +1 (212) 555-0189
            </a>
          </li>
          <li>
            <a
              href="mailto:support@schengenvisaitinerary.com"
              className="inline-flex min-h-11 items-center gap-2 text-[13.5px] font-medium text-slate-700 hover:text-primary"
            >
              <Mail className="h-4 w-4 text-primary" aria-hidden />
              support@schengenvisaitinerary.com
            </a>
          </li>
        </ul>
      </div>

      {/* Snapshot carousel */}
      <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_8px_30px_rgba(15,23,42,0.06)]">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Visa Snapshot
          </p>
          <div className="flex gap-1">
            <button
              type="button"
              onClick={prev}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50"
              aria-label="Previous sample document"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50"
              aria-label="Next sample document"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="relative mt-3 overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-br from-slate-50 to-blue-50 p-4">
          <span className="absolute right-3 top-3 rounded bg-accent-gold px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary-deep">
            {current.subtitle}
          </span>
          <div className="space-y-2 pt-4">
            <div className="h-2 w-2/3 rounded bg-slate-200" />
            <div className="h-2 w-full rounded bg-slate-200" />
            <div className="h-2 w-5/6 rounded bg-slate-200" />
            <div className="mt-4 grid grid-cols-2 gap-2">
              <div className="h-16 rounded-lg bg-white/80 shadow-sm" />
              <div className="h-16 rounded-lg bg-white/80 shadow-sm" />
            </div>
            <div className="mt-3 h-2 w-1/2 rounded bg-slate-200" />
            <div className="h-2 w-3/4 rounded bg-slate-200" />
          </div>
          <p className="mt-4 text-center text-[14px] font-bold text-slate-800">
            {current.title}
          </p>
        </div>

        <div className="mt-3 flex justify-center gap-1.5" role="tablist" aria-label="Sample documents">
          {SNAPSHOTS.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Show ${s.title}`}
              aria-selected={i === index}
              onClick={() => setIndex(i)}
              className={[
                "h-2.5 w-2.5 rounded-full transition",
                i === index ? "bg-primary" : "bg-slate-300",
              ].join(" ")}
            />
          ))}
        </div>

        <button
          type="button"
          className="mt-4 flex h-11 w-full items-center justify-center rounded-xl bg-accent-gold text-[13px] font-bold text-primary-deep transition hover:brightness-105"
        >
          {current.cta}
        </button>
      </div>
    </aside>
  );
}
