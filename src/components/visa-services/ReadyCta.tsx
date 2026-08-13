"use client";

import { CONTACT } from "@/data/visa-services";

export function ReadyCta() {
  return (
    <section className="bg-white pb-16 sm:pb-20" aria-labelledby="ready-cta-heading">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-5 lg:px-8">
        <div className="rounded-[28px] border border-blue-100 bg-[#eef6ff] px-5 py-12 text-center sm:px-10 sm:py-16">
          <h2
            id="ready-cta-heading"
            className="text-[22px] font-extrabold uppercase tracking-wide text-primary-navy sm:text-[28px] lg:text-[32px]"
          >
            Ready to start your visa journey?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[14px] leading-relaxed text-slate-600 sm:text-[15px]">
            Tell us your passport, destination, and travel purpose. A specialist will help you prepare a
            complete application.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#visa-form"
              className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-primary px-8 text-[15px] font-semibold text-white hover:bg-primary-dark sm:w-auto sm:text-[14px]"
            >
              Start My Visa Application
            </a>
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 w-full items-center justify-center rounded-lg border border-primary bg-white px-8 text-[15px] font-semibold text-primary hover:bg-blue-50 sm:w-auto sm:text-[14px]"
            >
              Talk to an Expert
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
