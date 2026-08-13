"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { VisaTabId } from "@/data/visa-content";
import { Footer } from "@/components/layout/Footer";
import { FloatingWidgets } from "@/components/layout/FloatingWidgets";
import { Header } from "@/components/layout/Header";
import { MobileStickyCta } from "@/components/visa/MobileStickyCta";
import { VisaHero } from "@/components/visa/VisaHero";
import { VisaSidebar } from "@/components/visa/VisaSidebar";
import { VisaSummary } from "@/components/visa/VisaSummary";
import { VisaTabs } from "@/components/visa/VisaTabs";
import { ApprovalInsightTab } from "@/components/visa/tabs/ApprovalInsightTab";
import { EntryExitTab } from "@/components/visa/tabs/EntryExitTab";
import { OverviewTab } from "@/components/visa/tabs/OverviewTab";
import { StepByStepTab } from "@/components/visa/tabs/StepByStepTab";
import {
  hasVisaDetails,
  parseAssessmentFromSearchParams,
  visaCategory,
  type PurposeId,
} from "@/lib/assessment";

function tabFromHash(): VisaTabId {
  if (typeof window === "undefined") return "overview";
  const hash = window.location.hash.replace("#", "").split("&")[0];
  const valid: VisaTabId[] = [
    "overview",
    "step-by-step",
    "approval-insight",
    "entry-exit",
  ];
  return valid.includes(hash as VisaTabId) ? (hash as VisaTabId) : "overview";
}

export function VisaDetailsPage() {
  const searchParams = useSearchParams();
  const fromQuery = parseAssessmentFromSearchParams(searchParams);

  const [activeTab, setActiveTab] = useState<VisaTabId>("overview");
  const [destination, setDestination] = useState(fromQuery.destination || "");
  const [origin, setOrigin] = useState(fromQuery.citizenships?.[0] || "");
  const [purpose] = useState<PurposeId | "">(fromQuery.purpose || "");

  useEffect(() => {
    const next = parseAssessmentFromSearchParams(searchParams);
    if (next.destination) setDestination(next.destination);
    if (next.citizenships?.[0]) setOrigin(next.citizenships[0]);
  }, [searchParams]);

  useEffect(() => {
    setActiveTab(tabFromHash());
    const onHash = () => setActiveTab(tabFromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  function handleTabChange(id: VisaTabId) {
    setActiveTab(id);
    if (typeof window !== "undefined") {
      const params = searchParams.toString();
      window.history.replaceState(null, "", `${params ? `?${params}` : ""}#${id}`);
    }
  }

  const detailsAvailable = hasVisaDetails(destination);
  const category = visaCategory(purpose) || "Tourist Visa";

  return (
    <div className="flex min-h-full flex-col overflow-x-hidden bg-background">
      <Header />
      <main className="min-w-0 flex-1">
        {!destination ? (
          <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-5">
            <h1 className="text-[28px] font-bold text-slate-900">Visa details</h1>
            <p className="mt-3 max-w-xl text-[15px] text-slate-600">
              Complete the visa assessment to see requirements for your destination.
            </p>
            <a
              href="/#visa-form"
              className="mt-6 inline-flex h-12 items-center justify-center rounded-lg bg-primary px-5 text-[14px] font-semibold text-white hover:bg-primary-dark"
            >
              Start visa assessment
            </a>
          </section>
        ) : !detailsAvailable ? (
          <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-5">
            <h1 className="text-[28px] font-bold text-slate-900">{destination}</h1>
            <p className="mt-3 max-w-xl text-[15px] text-slate-600" role="status">
              Visa information for this destination is currently unavailable.
            </p>
            <a
              href="/#visa-form"
              className="mt-6 inline-flex h-12 items-center justify-center rounded-lg bg-primary px-5 text-[14px] font-semibold text-white hover:bg-primary-dark"
            >
              Choose another destination
            </a>
          </section>
        ) : (
          <>
            <VisaHero
              destination={destination}
              origin={origin || "your passport country"}
              visaCategory={category}
              onDestinationChange={setDestination}
              onOriginChange={setOrigin}
            />
            <VisaSummary origin={origin} visaCategory={category} />

            <div className="mx-auto max-w-[1280px] px-3 py-4 sm:px-5 sm:py-8">
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
                <div className="min-w-0 rounded-2xl border border-slate-100 bg-white p-3 shadow-[0_8px_30px_rgba(15,23,42,0.05)] sm:p-5 md:p-6">
                  <VisaTabs active={activeTab} onChange={handleTabChange} sticky />

                  <div
                    role="tabpanel"
                    id={`panel-${activeTab}`}
                    aria-labelledby={`tab-${activeTab}`}
                    className="mt-5 sm:mt-6"
                  >
                    {activeTab === "overview" ? (
                      <OverviewTab destination={destination} origin={origin} />
                    ) : null}
                    {activeTab === "step-by-step" ? <StepByStepTab /> : null}
                    {activeTab === "approval-insight" ? <ApprovalInsightTab /> : null}
                    {activeTab === "entry-exit" ? <EntryExitTab /> : null}
                  </div>
                </div>

                <div className="min-w-0">
                  <VisaSidebar destination={destination} />
                </div>
              </div>
            </div>
          </>
        )}
      </main>
      <Footer />
      {detailsAvailable ? <MobileStickyCta /> : null}
      <FloatingWidgets />
    </div>
  );
}
