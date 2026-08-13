"use client";

import Image from "next/image";
import { HERO_IMAGE } from "@/data/visa-services";

export function PageHero() {
  return (
    <section className="relative overflow-hidden" aria-labelledby="visa-services-heading">
      <div className="absolute inset-0">
        <Image
          src={HERO_IMAGE}
          alt="Airplane flying above clouds — visa travel services"
          fill
          priority
          className="object-cover object-[center_35%] sm:object-[center_30%]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-deep/85 via-primary-deep/60 to-primary-navy/45" />
      </div>

      <div className="relative mx-auto flex h-[180px] max-w-[1280px] flex-col justify-center px-4 sm:h-[220px] sm:px-5 lg:h-[260px] lg:px-8">
        <h1
          id="visa-services-heading"
          className="text-[32px] font-bold leading-none tracking-tight text-white sm:text-[40px] lg:text-[48px]"
        >
          Visa Services
        </h1>
        <nav aria-label="Breadcrumb" className="mt-3">
          <ol className="flex flex-wrap items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.14em] text-white/85 sm:text-[13px]">
            <li>
              <a href="#" className="hover:text-white">
                Home
              </a>
            </li>
            <li aria-hidden className="text-white/50">
              &gt;
            </li>
            <li className="text-white" aria-current="page">
              Visa Services
            </li>
          </ol>
        </nav>
      </div>
    </section>
  );
}
