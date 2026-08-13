"use client";

import {
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  Circle,
  CreditCard,
  FileText,
  FolderOpen,
  Plane,
  Search,
  UserRound,
} from "lucide-react";
import { useMemo, useState } from "react";
import {
  APPLICANT_TYPES,
  APPLICATION_STEPS,
  DOCUMENTS,
} from "@/data/visa-content";

const iconMap = {
  folder: FolderOpen,
  form: FileText,
  calendar: CalendarDays,
  card: CreditCard,
  user: UserRound,
  search: Search,
  passport: FileText,
  plane: Plane,
};

type DocCategory = "mandatory" | "recommended" | "extras";

/** Step content body — shared between accordion (mobile) and detail pane (desktop). */
function StepContent({
  activeStep,
  stepTitle,
  applicant,
  setApplicant,
  docCategory,
  setDocCategory,
  openDocs,
  toggleDoc,
  completedDocs,
  toggleCompleted,
  counts,
  onPrev,
  onNext,
}: {
  activeStep: number;
  stepTitle: string;
  applicant: string;
  setApplicant: (v: string) => void;
  docCategory: DocCategory;
  setDocCategory: (v: DocCategory) => void;
  openDocs: Record<string, boolean>;
  toggleDoc: (id: string) => void;
  completedDocs: Record<string, boolean>;
  toggleCompleted: (id: string) => void;
  counts: Record<DocCategory, number>;
  onPrev: () => void;
  onNext: () => void;
}) {
  const docs = DOCUMENTS[docCategory];
  const completedInCategory = docs.filter((d) => completedDocs[d.id]).length;

  if (activeStep === 1) {
    return (
      <>
        <fieldset className="mt-4 sm:mt-6">
          <legend className="text-[13px] font-semibold text-slate-700">
            I am applying as
          </legend>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {APPLICANT_TYPES.map((type) => {
              const selected = type === applicant;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setApplicant(type)}
                  aria-pressed={selected}
                  className={[
                    "inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12.5px] font-medium transition",
                    selected
                      ? "border-primary bg-primary text-white"
                      : "border-slate-200 bg-white text-slate-600 hover:border-primary/40",
                  ].join(" ")}
                >
                  {selected ? (
                    <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
                  ) : null}
                  {type}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="mt-5 sm:mt-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[14px] font-bold text-slate-900">Documents</p>
            <p className="text-[12.5px] font-medium text-slate-500">
              {completedInCategory} / {docs.length} completed
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Document categories"
            className="mt-3 flex gap-1.5 overflow-x-auto pb-px [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:overflow-visible"
          >
            {(
              [
                ["mandatory", `Mandatory (${counts.mandatory})`],
                ["recommended", `Recommended (${counts.recommended})`],
                ["extras", `Extras (${counts.extras})`],
              ] as const
            ).map(([id, label]) => {
              const selected = docCategory === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setDocCategory(id)}
                  className={[
                    "min-h-11 shrink-0 rounded-lg px-3 py-2 text-[13px] font-semibold transition sm:rounded-t-lg",
                    selected
                      ? "bg-primary text-white"
                      : "bg-slate-50 text-slate-600 hover:bg-slate-100",
                  ].join(" ")}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <ul className="mt-3 space-y-2">
            {docs.map((doc) => {
              const open = !!openDocs[doc.id];
              const done = !!completedDocs[doc.id];
              return (
                <li
                  key={doc.id}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                >
                  <div className="flex items-stretch">
                    <button
                      type="button"
                      onClick={() => toggleCompleted(doc.id)}
                      className="flex w-12 shrink-0 items-center justify-center border-r border-slate-100 text-slate-400 hover:bg-slate-50"
                      aria-label={
                        done
                          ? `Mark ${doc.title} as not completed`
                          : `Mark ${doc.title} as completed`
                      }
                      aria-pressed={done}
                    >
                      {done ? (
                        <Check className="h-5 w-5 text-success" strokeWidth={2.5} />
                      ) : (
                        <Circle className="h-5 w-5" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleDoc(doc.id)}
                      aria-expanded={open}
                      className="flex min-h-12 min-w-0 flex-1 items-center gap-2 px-3 py-3 text-left hover:bg-slate-50/80 sm:gap-3 sm:px-3.5"
                    >
                      <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-primary sm:flex">
                        <FileText className="h-4 w-4" aria-hidden />
                      </span>
                      <span className="min-w-0 flex-1 text-[14px] font-semibold text-slate-800">
                        {doc.title}
                      </span>
                      <ChevronDown
                        className={[
                          "h-4 w-4 shrink-0 text-primary transition",
                          open ? "rotate-180" : "",
                        ].join(" ")}
                        aria-hidden
                      />
                    </button>
                  </div>
                  {open ? (
                    <div className="border-t border-slate-100 px-3.5 py-3 text-[13.5px] leading-relaxed text-slate-600">
                      {doc.detail}
                      {applicant === "Green Card Holder" && doc.id === "status" ? (
                        <p className="mt-2 rounded-lg bg-blue-50 px-3 py-2 text-[12.5px] text-slate-600">
                          As a Green Card holder, include a copy of both sides of
                          your permanent resident card.
                        </p>
                      ) : null}
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>

          <p className="mt-3 text-[12.5px] font-medium text-primary">
            Supported formats: PDF, JPG, PNG · Max size: 10MB per file.
          </p>
        </div>
      </>
    );
  }

  return (
    <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 sm:mt-6 sm:p-5">
      <p className="text-[14.5px] leading-relaxed text-slate-600">
        Guidance for <strong>{stepTitle}</strong> will walk you through timing,
        required confirmations, and what to prepare before you proceed. Complete
        the previous steps first for the smoothest experience.
      </p>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-[13.5px] text-slate-600">
        <li>Keep digital scans of every file you submit.</li>
        <li>Match all dates across forms, bookings, and insurance.</li>
        <li>Save appointment receipts and tracking numbers.</li>
      </ul>
      <div className="mt-5 flex flex-wrap gap-2">
        {activeStep > 1 ? (
          <button
            type="button"
            onClick={onPrev}
            className="min-h-11 rounded-lg border border-slate-200 px-4 py-2 text-[13px] font-semibold text-slate-700 hover:bg-slate-50"
          >
            Previous step
          </button>
        ) : null}
        {activeStep < APPLICATION_STEPS.length ? (
          <button
            type="button"
            onClick={onNext}
            className="min-h-11 rounded-lg bg-primary px-4 py-2 text-[13px] font-semibold text-white hover:bg-primary-dark"
          >
            Next step
          </button>
        ) : null}
      </div>
    </div>
  );
}

export function StepByStepTab() {
  const [activeStep, setActiveStep] = useState(1);
  const [applicant, setApplicant] = useState(APPLICANT_TYPES[0]);
  const [docCategory, setDocCategory] = useState<DocCategory>("mandatory");
  const [openDocs, setOpenDocs] = useState<Record<string, boolean>>({
    insurance: true,
  });
  const [completedDocs, setCompletedDocs] = useState<Record<string, boolean>>({
    passport: true,
    photos: true,
    status: true,
  });

  const counts = useMemo(
    () => ({
      mandatory: DOCUMENTS.mandatory.length,
      recommended: DOCUMENTS.recommended.length,
      extras: DOCUMENTS.extras.length,
    }),
    []
  );

  const step = APPLICATION_STEPS.find((s) => s.id === activeStep)!;

  function toggleDoc(id: string) {
    setOpenDocs((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function toggleCompleted(id: string) {
    setCompletedDocs((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  const contentProps = {
    activeStep,
    stepTitle: step.title,
    applicant,
    setApplicant,
    docCategory,
    setDocCategory,
    openDocs,
    toggleDoc,
    completedDocs,
    toggleCompleted,
    counts,
    onPrev: () => setActiveStep((s) => s - 1),
    onNext: () => setActiveStep((s) => s + 1),
  };

  return (
    <div>
      {/* Mobile accordion stepper */}
      <div className="xl:hidden">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-slate-500">
            Application Steps
          </h2>
          <span className="rounded-full bg-primary px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
            8 Steps to Approval
          </span>
        </div>
        <ol className="space-y-2">
          {APPLICATION_STEPS.map((s) => {
            const isActive = s.id === activeStep;
            const isPast = s.id < activeStep;
            return (
              <li
                key={s.id}
                className={[
                  "overflow-hidden rounded-xl border",
                  isActive
                    ? "border-primary bg-white shadow-sm"
                    : "border-slate-200 bg-white",
                ].join(" ")}
              >
                <button
                  type="button"
                  onClick={() => setActiveStep(isActive ? activeStep : s.id)}
                  aria-expanded={isActive}
                  aria-controls={`step-panel-${s.id}`}
                  className="flex min-h-12 w-full items-center gap-2.5 px-3 py-3 text-left"
                >
                  <span
                    className={[
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[12px] font-bold",
                      isActive
                        ? "bg-primary text-white"
                        : isPast
                          ? "bg-emerald-50 text-success"
                          : "bg-blue-50 text-primary",
                    ].join(" ")}
                  >
                    {String(s.id).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1 text-[13.5px] font-semibold text-slate-800">
                    {s.title}
                  </span>
                  {isPast && !isActive ? (
                    <Check className="h-4 w-4 shrink-0 text-success" aria-hidden />
                  ) : (
                    <ChevronDown
                      className={[
                        "h-4 w-4 shrink-0 text-slate-400 transition",
                        isActive ? "rotate-180 text-primary" : "",
                      ].join(" ")}
                      aria-hidden
                    />
                  )}
                </button>
                {isActive ? (
                  <div
                    id={`step-panel-${s.id}`}
                    className="border-t border-slate-100 px-3 pb-4 pt-1"
                  >
                    <StepContent {...contentProps} />
                  </div>
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>

      {/* Desktop: sidebar + detail (unchanged structure) */}
      <div className="hidden grid-cols-1 gap-5 xl:grid xl:grid-cols-[240px_minmax(0,1fr)]">
        <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-[12px] font-bold uppercase tracking-wider text-slate-500">
              Application Steps
            </h2>
            <span className="rounded-full bg-primary px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
              8 Steps to Approval
            </span>
          </div>

          <ol className="mt-4 space-y-2">
            {APPLICATION_STEPS.map((s) => {
              const Icon = iconMap[s.icon];
              const isActive = s.id === activeStep;
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => setActiveStep(s.id)}
                    aria-current={isActive ? "step" : undefined}
                    className={[
                      "flex w-full items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition",
                      isActive
                        ? "border-primary bg-primary text-white shadow-sm"
                        : "border-slate-200 bg-white text-slate-700 hover:border-primary/30 hover:bg-blue-50/40",
                    ].join(" ")}
                  >
                    <span
                      className={[
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[12px] font-bold",
                        isActive ? "bg-white/20 text-white" : "bg-blue-50 text-primary",
                      ].join(" ")}
                    >
                      {s.id}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[12.5px] font-semibold leading-snug">
                        {s.title}
                      </span>
                    </span>
                    {isActive ? (
                      <Icon className="h-4 w-4 shrink-0 opacity-90" aria-hidden />
                    ) : (
                      <ChevronRight
                        className="h-4 w-4 shrink-0 text-slate-300"
                        aria-hidden
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <div>
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-[15px] font-bold text-white">
              {step.id}
            </span>
            <div>
              <h2 className="text-[20px] font-bold text-slate-900 sm:text-[22px]">
                {step.title}
              </h2>
              <p className="mt-1 text-[13.5px] text-slate-500">
                Follow this step carefully before moving to the next stage of your
                application.
              </p>
            </div>
          </div>
          <StepContent {...contentProps} />
        </div>
      </div>
    </div>
  );
}
