"use client";

import {
  ChevronDown,
  Fingerprint,
  Info,
  CalendarCheck2,
  FileStack,
  Timer,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import {
  ATTRACTIONS,
  ENTRY_TYPES,
  REQUIREMENT_STEPS,
  SCHENGEN_COUNTRIES,
} from "@/data/visa-content";

const stepIcons = [FileStack, CalendarCheck2, Fingerprint, Timer];

type OverviewTabProps = {
  destination: string;
  origin: string;
};

export function OverviewTab({ destination, origin }: OverviewTabProps) {
  const [countriesOpen, setCountriesOpen] = useState(false);

  return (
    <div className="space-y-8 sm:space-y-10">
      {destination === "Italy" ? (
      <section>
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-[17px] font-bold text-slate-900 sm:text-[20px]">
            Popular Attractions in {destination}
          </h2>
        </div>

        <div
          className="mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] md:grid md:snap-none md:grid-cols-3 md:overflow-visible md:pb-0 [&::-webkit-scrollbar]:hidden"
          aria-label="Popular attractions carousel"
        >
          {ATTRACTIONS.map((item) => (
            <article
              key={item.id}
              className="w-[min(82vw,300px)] shrink-0 snap-start overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:shadow-md md:w-auto"
            >
              <div className="relative aspect-[16/10]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 82vw, 280px"
                  loading="lazy"
                />
              </div>
              <div className="p-4">
                <h3 className="text-[15px] font-bold text-slate-900">{item.title}</h3>
                <p className="mt-0.5 text-[12px] font-medium text-primary">
                  {item.location}
                </p>
                <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-slate-600">
                  {item.description}
                </p>
                <a
                  href="#"
                  className="mt-3 inline-flex min-h-11 items-center text-[13px] font-semibold text-primary hover:underline"
                >
                  Read more
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
      ) : null}

      {/* 2. Why visit */}
      <section>
        <h2 className="text-[17px] font-bold text-slate-900 sm:text-[22px]">
          Why visit {destination}?
        </h2>
        <p className="mt-3 text-[14.5px] leading-relaxed text-slate-600">
          {destination} draws travelers with layered history, world-class art,
          coastal scenery, and cuisine that defines European food culture. From
          landmark cities to quiet villages, a well-planned itinerary supports
          your visa purpose of visit and showcases clear travel intent—
          especially useful when applying from {origin}.
        </p>
      </section>

      {/* 3. Schengen visa requirements */}
      <section>
        <h2 className="text-[17px] font-bold text-slate-900 sm:text-[20px]">
          Schengen Visa Requirements for passport holders from {origin}
        </h2>

        <div className="mt-4 flex gap-3 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:mt-5 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 xl:grid-cols-4 [&::-webkit-scrollbar]:hidden">
          {REQUIREMENT_STEPS.map((step, i) => {
            const Icon = stepIcons[i];
            return (
              <div
                key={step.step}
                className="min-w-[72%] shrink-0 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:min-w-0"
              >
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-xl text-white"
                  style={{ backgroundColor: step.color }}
                >
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <p className="mt-3 text-[14px] font-bold text-slate-900">{step.title}</p>
                <p className="mt-1 text-[12.5px] leading-snug text-slate-500">
                  {step.detail}
                </p>
              </div>
            );
          })}
        </div>

        <ol className="mt-5 flex items-center justify-between gap-2 sm:mt-6">
          {REQUIREMENT_STEPS.map((step, i) => (
            <li key={step.step} className="relative flex flex-1 flex-col items-center">
              {i < REQUIREMENT_STEPS.length - 1 ? (
                <span
                  className="absolute left-[calc(50%+18px)] right-[calc(-50%+18px)] top-4 h-0.5 bg-slate-200"
                  aria-hidden
                />
              ) : null}
              <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-[13px] font-bold text-white">
                {step.step}
              </span>
              <span className="mt-2 hidden text-center text-[11px] font-medium text-slate-500 sm:block">
                {step.title}
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* Entry type */}
      <section>
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-[17px] font-bold text-slate-900 sm:text-[20px]">
            Entry Type
          </h2>
          <a href="#" className="text-[13px] font-semibold text-primary hover:underline">
            Understanding entry types
          </a>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {ENTRY_TYPES.map((type) => (
            <div
              key={type.id}
              className={[
                "rounded-2xl border p-4 transition",
                type.highlighted
                  ? "border-primary bg-blue-50/60 shadow-sm"
                  : "border-slate-200 bg-white",
              ].join(" ")}
            >
              <div className="flex items-center gap-3">
                <span
                  className={[
                    "flex h-12 w-12 items-center justify-center rounded-xl text-[18px] font-extrabold",
                    type.highlighted
                      ? "bg-primary text-white"
                      : "bg-slate-100 text-slate-700",
                  ].join(" ")}
                >
                  {type.badge}
                </span>
                <p className="text-[14px] font-bold uppercase tracking-wide text-slate-900">
                  {type.label}
                </p>
              </div>
              <p className="mt-3 text-[13px] leading-relaxed text-slate-600">
                {type.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4 flex gap-3 rounded-xl border border-blue-100 bg-blue-50/80 px-4 py-3">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
          <p className="text-[13px] leading-relaxed text-slate-600">
            The final entry type printed on your visa is decided by the Embassy /
            Consulate. Multiple entry is commonly issued for tourist applications
            with a solid travel history, but approval is never guaranteed.
          </p>
        </div>
      </section>

      {/* Schengen countries — collapsed on mobile */}
      <section>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-[17px] font-bold text-slate-900 sm:text-[20px]">
              Schengen Countries You Can Visit
            </h2>
            <p className="mt-1 text-[13px] text-slate-500 sm:mt-2 sm:text-[13.5px]">
              {SCHENGEN_COUNTRIES.length} countries · short-stay travel within the
              authorized period
            </p>
          </div>
          <button
            type="button"
            className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-slate-200 px-3 text-[13px] font-semibold text-primary sm:hidden"
            aria-expanded={countriesOpen}
            onClick={() => setCountriesOpen((v) => !v)}
          >
            {countriesOpen ? "Hide list" : "View all"}
            <ChevronDown
              className={["h-4 w-4 transition", countriesOpen ? "rotate-180" : ""].join(
                " "
              )}
              aria-hidden
            />
          </button>
        </div>
        <p className="mt-2 hidden text-[13.5px] text-slate-500 sm:block">
          A valid short-stay Schengen visa generally allows travel across member
          states within the authorized period.
        </p>
        <ul
          className={[
            "mt-4 flex-wrap gap-2",
            countriesOpen ? "flex" : "hidden",
            "sm:flex",
          ].join(" ")}
        >
          {SCHENGEN_COUNTRIES.map((country) => {
            const active = country === destination;
            return (
              <li key={country}>
                <span
                  className={[
                    "inline-flex rounded-full border px-3 py-1.5 text-[12.5px] font-medium",
                    active
                      ? "border-primary bg-primary text-white"
                      : "border-slate-200 bg-slate-50 text-slate-700",
                  ].join(" ")}
                >
                  {country}
                </span>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
