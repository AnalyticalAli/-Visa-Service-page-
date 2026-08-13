"use client";

import { Footer } from "@/components/layout/Footer";
import { FloatingWidgets } from "@/components/layout/FloatingWidgets";
import { Header } from "@/components/layout/Header";
import { ApplicationForm } from "./ApplicationForm";
import { ExpertAssistance } from "./ExpertAssistance";
import { GoogleReviews } from "./GoogleReviews";
import { HowItWorks } from "./HowItWorks";
import { MobileStickyCta } from "./MobileStickyCta";
import { PageHero } from "./PageHero";
import { ReadyCta } from "./ReadyCta";
import { INTRO_COPY } from "@/data/visa-services";

export function VisaServicesPage() {
  return (
    <div className="flex min-h-full flex-col overflow-x-hidden bg-white">
      <a
        href="#main"
        className="absolute left-4 top-4 z-[70] -translate-y-16 rounded-md bg-white px-3 py-2 text-sm font-semibold text-primary shadow focus:translate-y-0"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main" className="min-w-0 flex-1">
        <PageHero />

        <section className="bg-white py-12 sm:py-16 lg:py-20" aria-labelledby="intro-heading">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-5 lg:px-8">
            <h2
              id="intro-heading"
              className="max-w-4xl text-[26px] font-bold leading-tight text-slate-900 sm:text-[32px] lg:text-[36px]"
            >
              Swift, Trusted, and{" "}
              <span className="heading-gradient">Hassle-Free</span> Visa Solutions for Your{" "}
              <span className="heading-gradient">Upcoming Adventures</span>
            </h2>
            <p className="mt-4 max-w-3xl text-[14px] leading-relaxed text-slate-600 sm:text-[15px]">
              {INTRO_COPY}
            </p>

            <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:mt-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] lg:gap-10">
              <ApplicationForm />
              <ExpertAssistance />
            </div>
          </div>
        </section>

        <HowItWorks />
        <GoogleReviews />
        <ReadyCta />
      </main>
      <Footer />
      <MobileStickyCta />
      <FloatingWidgets />
    </div>
  );
}
