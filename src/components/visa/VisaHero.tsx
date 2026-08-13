"use client";

import { ArrowLeft, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { HERO_IMAGE } from "@/data/visa-content";

const DEFAULT_DESTINATIONS = ["Italy", "France", "Spain", "Germany", "Greece", "Netherlands"];
const DEFAULT_ORIGINS = ["India", "USA", "Canada", "UK", "UAE", "Australia"];

type VisaHeroProps = {
  destination: string;
  origin: string;
  visaCategory?: string;
  destinations?: string[];
  origins?: string[];
  onDestinationChange: (value: string) => void;
  onOriginChange: (value: string) => void;
};

export function VisaHero({
  destination,
  origin,
  visaCategory = "Tourist Visa",
  destinations,
  origins,
  onDestinationChange,
  onOriginChange,
}: VisaHeroProps) {
  const destinationOptions = Array.from(
    new Set([destination, ...(destinations ?? DEFAULT_DESTINATIONS)].filter(Boolean))
  );
  const originOptions = Array.from(
    new Set([origin, ...(origins ?? DEFAULT_ORIGINS)].filter(Boolean))
  );

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={HERO_IMAGE}
          alt={`${destination} destination cityscape`}
          fill
          priority
          className="object-cover object-[center_35%] sm:object-center"
          sizes="(max-width: 768px) 100vw, 100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary-deep/50 via-primary-deep/45 to-primary-deep/80" />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-3 pb-20 pt-3 sm:px-5 sm:pb-28 sm:pt-8 md:pb-36 md:pt-10">
        <div className="mb-3 flex items-center gap-2 sm:hidden">
          <Link
            href="/"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm"
            aria-label="Back to visa services"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <p className="text-[15px] font-semibold text-white">{destination} Visa</p>
        </div>

        <nav aria-label="Breadcrumb" className="hidden text-[13px] text-white/85 sm:block">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-white">
                Home
              </Link>
            </li>
            <li aria-hidden className="text-white/50">
              ›
            </li>
            <li>
              <Link href="/" className="hover:text-white">
                Visa Services
              </Link>
            </li>
            <li aria-hidden className="text-white/50">
              ›
            </li>
            <li className="font-medium text-white" aria-current="page">
              {destination}
            </li>
          </ol>
        </nav>

        <div className="mt-0 flex flex-wrap items-center gap-1.5 sm:mt-5 sm:gap-2">
          <span className="inline-flex items-center rounded-full bg-accent-gold px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-deep shadow-sm sm:px-3.5 sm:py-1.5 sm:text-[11px]">
            {visaCategory}
          </span>
          <span className="inline-flex items-center rounded-full border border-white/35 bg-white/15 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-sm sm:px-3.5 sm:py-1.5 sm:text-[11px]">
            <span className="sm:hidden">Schengen Type C</span>
            <span className="hidden sm:inline">Schengen Short-Stay Visa (Type C)</span>
          </span>
        </div>

        <h1 className="mt-2.5 max-w-2xl text-[22px] font-bold leading-tight text-white sm:mt-4 sm:text-[28px] md:text-[40px]">
          <span className="sm:hidden">
            {destination} {visaCategory}
          </span>
          <span className="hidden sm:inline">Visa for {destination}</span>
        </h1>

        <p className="mt-1 text-[13px] font-medium text-white/85 sm:hidden">
          {origin} → {destination}
        </p>

        <div className="mt-3 max-w-2xl rounded-xl bg-white p-1.5 shadow-xl sm:mt-5 sm:p-2.5">
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-2 sm:gap-2">
            <label className="relative block">
              <span className="sr-only">Destination</span>
              <select
                value={destination}
                onChange={(e) => onDestinationChange(e.target.value)}
                className="h-11 w-full appearance-none rounded-lg border border-slate-200 bg-slate-50 px-3 pr-7 text-[13px] font-semibold text-slate-800 outline-none transition focus:border-primary focus:bg-white sm:h-12 sm:pr-9 sm:text-[14px]"
              >
                {destinationOptions.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 sm:right-3"
                aria-hidden
              />
            </label>

            <label className="relative block">
              <span className="sr-only">Applying from</span>
              <select
                value={origin}
                onChange={(e) => onOriginChange(e.target.value)}
                className="h-11 w-full appearance-none rounded-lg border border-slate-200 bg-slate-50 px-3 pr-7 text-[13px] font-semibold text-slate-800 outline-none transition focus:border-primary focus:bg-white sm:h-12 sm:pr-9 sm:text-[14px]"
                aria-label="Visa for nationality"
              >
                {originOptions.map((o) => (
                  <option key={o} value={o}>
                    Visa for {o}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 sm:right-3"
                aria-hidden
              />
            </label>
          </div>
        </div>

        <p className="mt-2 max-w-2xl text-[11px] text-white/75 sm:mt-3 sm:text-[12px] md:text-[13px]">
          Change destination to refresh requirements, fees, and approval rate for
          that route.
        </p>
      </div>
    </section>
  );
}
