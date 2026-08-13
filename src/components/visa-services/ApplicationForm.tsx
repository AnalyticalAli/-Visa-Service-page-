"use client";

import {
  AlertCircle,
  Check,
  FileText,
  Headphones,
  Lock,
  Wallet,
  X,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import { COUNTRIES, flagUrl } from "@/data/countries";
import { FORM_STEPS, TRUST_ITEMS, type FormStepKey } from "@/data/visa-services";
import {
  PURPOSES,
  hasVisaDetails,
  isPurposeId,
  primaryCitizenship,
  toVisaDetailsHref,
  visaRequirementSummary,
  visaRequirementTitle,
  type PurposeId,
} from "@/lib/assessment";
import { CountryCombobox } from "./CountryCombobox";

function TrustIcon({ icon }: { icon: (typeof TRUST_ITEMS)[number]["icon"] }) {
  const className = "h-4 w-4 text-primary";
  switch (icon) {
    case "lock":
      return <Lock className={className} aria-hidden />;
    case "headset":
      return <Headphones className={className} aria-hidden />;
    case "zap":
      return <Zap className={className} aria-hidden />;
    case "file":
      return <FileText className={className} aria-hidden />;
    case "wallet":
      return <Wallet className={className} aria-hidden />;
  }
}

function TrustBadgeItem({ item }: { item: (typeof TRUST_ITEMS)[number] }) {
  return (
    <li className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-white px-3.5 py-2.5 text-[12px] font-medium text-slate-600 shadow-sm md:gap-1.5 md:bg-transparent md:px-0 md:py-0 md:shadow-none">
      <TrustIcon icon={item.icon} />
      {item.label}
    </li>
  );
}

function TrustBadges() {
  return (
    <>
      <div className="trust-marquee min-w-0 py-1 md:hidden">
        <div className="trust-marquee-track">
          <ul className="flex gap-4 pr-4" aria-label="Trust and security">
            {TRUST_ITEMS.map((item) => (
              <TrustBadgeItem key={item.id} item={item} />
            ))}
          </ul>
          <ul className="trust-marquee-clone flex gap-4 pr-4" aria-hidden>
            {TRUST_ITEMS.map((item) => (
              <TrustBadgeItem key={`clone-${item.id}`} item={item} />
            ))}
          </ul>
        </div>
      </div>
      <ul className="hidden md:flex md:flex-wrap md:items-center md:gap-x-4" aria-label="Trust and security">
        {TRUST_ITEMS.map((item) => (
          <TrustBadgeItem key={item.id} item={item} />
        ))}
      </ul>
    </>
  );
}
function isoFor(name: string) {
  return COUNTRIES.find((c) => c.name === name)?.iso;
}

function isCountry(name: string) {
  return COUNTRIES.some((c) => c.name === name);
}

function FormStepper({
  step,
  showResult,
  filled,
  onGoTo,
}: {
  step: FormStepKey;
  showResult: boolean;
  filled: Record<FormStepKey, boolean>;
  onGoTo: (key: FormStepKey) => void;
}) {
  const stepIndex = FORM_STEPS.findIndex((s) => s.key === step);

  return (
    <ol
      className="grid grid-cols-4 border-b border-slate-100 px-2 py-4 sm:px-6 sm:py-5"
      aria-label="Application steps"
    >
      {FORM_STEPS.map((item, i) => {
        const active = item.key === step && !showResult;
        const done = showResult || (filled[item.key] && !active);
        const lineComplete = showResult || i < stepIndex;

        return (
          <li key={item.key} className="relative flex min-w-0 flex-col items-center">
            {i < FORM_STEPS.length - 1 ? (
              <span
                className={[
                  "pointer-events-none absolute left-[calc(50%+18px)] right-[calc(-50%+18px)] top-[1.125rem] h-0.5 rounded-full sm:left-[calc(50%+22px)] sm:right-[calc(-50%+22px)] sm:top-5",
                  lineComplete ? "bg-success" : active ? "bg-primary/40" : "bg-slate-200",
                ].join(" ")}
                aria-hidden
              />
            ) : null}

            <button
              type="button"
              onClick={() => onGoTo(item.key)}
              aria-current={active ? "step" : undefined}
              aria-label={`${item.label}, ${done ? "completed" : active ? "current step" : "upcoming"}`}
              className="relative z-10 flex min-h-11 w-full min-w-0 flex-col items-center text-center"
            >
              <span
                className={[
                  "flex h-9 w-9 items-center justify-center rounded-full text-[13px] font-bold sm:h-10 sm:w-10 sm:text-[14px]",
                  done
                    ? "bg-success text-white"
                    : active
                      ? "bg-primary text-white ring-4 ring-primary/15"
                      : "border-2 border-dashed border-slate-300 bg-slate-50 text-slate-400",
                ].join(" ")}
              >
                {done ? <Check className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={3} aria-hidden /> : item.id}
                <span className="sr-only">
                  {active ? ", current step" : done ? ", completed" : ", upcoming"}
                </span>
              </span>
              <span className="mt-2 hidden text-[9px] font-semibold uppercase tracking-[0.14em] text-slate-400 sm:block">
                Step {item.id}
              </span>
              <span
                className={[
                  "mt-1 max-w-full truncate px-0.5 text-[11px] font-semibold sm:mt-1 sm:text-[13px]",
                  active ? "text-primary" : done ? "text-slate-800" : "text-slate-400",
                ].join(" ")}
              >
                {item.label}
              </span>
              <span
                className={[
                  "mt-1 hidden rounded-full px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide sm:inline-flex",
                  done
                    ? "bg-emerald-50 text-success"
                    : active
                      ? "bg-blue-50 text-primary"
                      : "bg-slate-100 text-slate-400",
                ].join(" ")}
              >
                {done ? "Completed" : active ? "In progress" : "Pending"}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}

export function ApplicationForm() {
  const [step, setStep] = useState<FormStepKey>("citizenship");
  const [citizenships, setCitizenships] = useState<string[]>([]);
  const [draftCountry, setDraftCountry] = useState("");
  const [residency, setResidency] = useState("");
  const [destination, setDestination] = useState("");
  const [purpose, setPurpose] = useState<PurposeId | "">("");
  const [error, setError] = useState("");
  const [showResult, setShowResult] = useState(false);

  const stepIndex = FORM_STEPS.findIndex((s) => s.key === step);
  const current = FORM_STEPS[stepIndex];
  const primary = citizenships[0] ?? "";

  const filled = useMemo(
    () => ({
      citizenship: citizenships.length > 0,
      residency: isCountry(residency),
      destination: isCountry(destination),
      purpose: Boolean(purpose),
    }),
    [citizenships.length, residency, destination, purpose]
  );

  const assessment = useMemo(
    () => ({ citizenships, residency, destination, purpose }),
    [citizenships, residency, destination, purpose]
  );

  const detailsHref = toVisaDetailsHref(assessment);

  const canContinue =
    step === "citizenship"
      ? filled.citizenship
      : step === "residency"
        ? filled.residency
        : step === "destination"
          ? filled.destination
          : filled.purpose;

  function addCitizenship(name: string) {
    const match = COUNTRIES.find((c) => c.name.toLowerCase() === name.trim().toLowerCase());
    if (!match) {
      setError("Please select your passport country to continue.");
      return;
    }
    setError("");
    setCitizenships((prev) => (prev.includes(match.name) ? prev : [...prev, match.name]));
    setDraftCountry("");
  }

  function removeCitizenship(name: string) {
    setCitizenships((prev) => prev.filter((c) => c !== name));
  }

  function goTo(key: FormStepKey) {
    const target = FORM_STEPS.findIndex((s) => s.key === key);
    const canOpen = target <= stepIndex || filled[key];
    if (!canOpen) return;
    setError("");
    setShowResult(false);
    setStep(key);
  }

  function onContinue(e: FormEvent) {
    e.preventDefault();
    if (step === "citizenship") {
      if (citizenships.length === 0) {
        setError("Please select your passport country to continue.");
        return;
      }
      setError("");
      setStep("residency");
      return;
    }
    if (step === "residency") {
      if (!isCountry(residency)) {
        setError("Please select your country of residence to continue.");
        return;
      }
      setError("");
      setStep("destination");
      return;
    }
    if (step === "destination") {
      if (!isCountry(destination)) {
        setError("Please select your main destination to continue.");
        return;
      }
      setError("");
      setStep("purpose");
      return;
    }
    if (!purpose) {
      setError("Please select the purpose of your visit.");
      return;
    }
    setError("");
    setShowResult(true);
  }

  return (
    <section id="visa-form" className="scroll-mt-28" aria-labelledby="application-form-heading">
      <form
        onSubmit={onContinue}
        className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_10px_40px_rgba(15,23,42,0.08)]"
      >
        <h2 id="application-form-heading" className="sr-only">
          Visa application details
        </h2>

        <FormStepper
          step={step}
          showResult={showResult}
          filled={filled}
          onGoTo={goTo}
        />

        <div className="px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          {showResult ? (
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-wide text-primary">
                Your Visa Requirements
              </p>
              <h3 className="mt-2 text-[20px] font-bold leading-snug text-slate-900 sm:text-[22px]">
                {visaRequirementTitle(destination, purpose)}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-slate-600">
                {visaRequirementSummary(assessment)}
              </p>

              {hasVisaDetails(destination) ? (
                <ul className="mt-5 space-y-2 text-[13.5px] text-slate-600">
                  <li>
                    <span className="font-semibold text-slate-800">Visa type: </span>
                    Schengen Short-Stay Visa (Type C)
                  </li>
                  <li>
                    <span className="font-semibold text-slate-800">Official visa fee: </span>
                    €80 per applicant
                  </li>
                  <li>
                    <span className="font-semibold text-slate-800">Processing: </span>
                    Typically 15–30 calendar days
                  </li>
                </ul>
              ) : (
                <p className="mt-5 text-[14px] leading-relaxed text-slate-600" role="status">
                  Visa information for this destination is currently unavailable.
                </p>
              )}

              <div className="mt-6 flex flex-col gap-2 sm:flex-row">
                <Link
                  href={detailsHref}
                  className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-5 text-[14px] font-semibold text-white hover:bg-primary-dark"
                >
                  Check requirements →
                </Link>
                <Link
                  href={`${detailsHref}#apply`}
                  className="inline-flex h-12 items-center justify-center rounded-lg border border-primary px-5 text-[14px] font-semibold text-primary hover:bg-blue-50"
                >
                  Start My Application →
                </Link>
              </div>
            </div>
          ) : (
            <>
              {step === "citizenship" ? (
                <div>
                  <CountryCombobox
                    id="citizenship-country"
                    label="Which country issued your passport?"
                    hint="Add every nationality you hold. Dual citizens can add more than one."
                    value={draftCountry}
                    onChange={(name) => {
                      setDraftCountry(name);
                      setError("");
                    }}
                    onAdd={addCitizenship}
                    exclude={citizenships}
                    error={error}
                  />
                  {citizenships.length > 0 ? (
                    <ul className="mt-4 flex flex-wrap gap-2" aria-label="Selected passport countries">
                      {citizenships.map((name) => {
                        const iso = isoFor(name);
                        const isPrimary = name === primary;
                        return (
                          <li key={name}>
                            <span className="inline-flex min-h-10 items-center gap-2 rounded-full bg-primary px-3 py-1.5 text-[13px] font-medium text-white">
                              {iso ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                  src={flagUrl(iso, 40)}
                                  alt=""
                                  width={18}
                                  height={12}
                                  className="h-3 w-[18px] rounded-[2px] object-cover"
                                />
                              ) : null}
                              {name}
                              {isPrimary ? (
                                <span className="rounded-full bg-white/20 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide">
                                  Primary
                                </span>
                              ) : null}
                              <button
                                type="button"
                                onClick={() => removeCitizenship(name)}
                                className="inline-flex h-7 w-7 items-center justify-center rounded-full hover:bg-white/15"
                                aria-label={`Remove ${name}`}
                              >
                                <X className="h-3.5 w-3.5" aria-hidden />
                              </button>
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  ) : null}
                </div>
              ) : null}

              {step === "residency" ? (
                <CountryCombobox
                  id="residency-country"
                  label="Where do you currently live?"
                  hint="This is usually where you will apply for the visa."
                  value={residency}
                  onChange={(name) => {
                    setResidency(name);
                    setError("");
                  }}
                  error={error}
                />
              ) : null}

              {step === "destination" ? (
                <CountryCombobox
                  id="destination-country"
                  label="Which country is your main destination?"
                  hint="If you will visit more than one Schengen country, choose the one where you will stay the longest."
                  value={destination}
                  onChange={(name) => {
                    setDestination(name);
                    setError("");
                  }}
                  error={error}
                />
              ) : null}

              {step === "purpose" ? (
                <fieldset>
                  <legend className="text-[17px] font-semibold text-slate-800 sm:text-[16px]">
                    What is the main purpose of your visit? <span className="text-danger">*</span>
                  </legend>
                  <p className="mt-1 text-[14px] leading-relaxed text-slate-500 sm:text-[13px]">
                    Choose the option that best matches your travel plans.
                  </p>
                  <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {PURPOSES.map((item) => (
                      <label
                        key={item.id}
                        className={[
                          "flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border px-3 py-2.5 text-[16px] font-medium sm:text-[14px]",
                          purpose === item.id
                            ? "border-primary bg-blue-50 text-primary"
                            : "border-slate-200 bg-white text-slate-700 hover:border-slate-300",
                        ].join(" ")}
                      >
                        <input
                          type="radio"
                          name="purpose"
                          value={item.id}
                          checked={purpose === item.id}
                          onChange={() => {
                            if (isPurposeId(item.id)) setPurpose(item.id);
                            setError("");
                          }}
                          className="h-4 w-4 accent-primary"
                        />
                        {item.label}
                      </label>
                    ))}
                  </div>
                  {error ? (
                    <p className="mt-3 flex items-center gap-1.5 text-[13px] text-danger" role="alert">
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden />
                      {error}
                    </p>
                  ) : null}
                </fieldset>
              ) : null}
            </>
          )}
        </div>

        {!showResult ? (
          <div className="flex flex-col gap-4 border-t border-slate-100 bg-slate-50 px-4 py-4 md:flex-row md:items-center md:justify-between md:gap-3 md:py-3 sm:px-6">
            <TrustBadges />
            <div className="flex w-full items-center justify-end gap-2 sm:w-auto">
              {stepIndex > 0 ? (
                <button
                  type="button"
                  onClick={() => {
                    setError("");
                    setStep(FORM_STEPS[stepIndex - 1].key);
                  }}
                  className="inline-flex h-12 min-w-[44px] items-center justify-center rounded-lg px-4 text-[15px] font-semibold text-slate-600 hover:bg-white sm:text-[14px]"
                >
                  Back
                </button>
              ) : null}
              <button
                type="submit"
                aria-disabled={!canContinue}
                className={[
                  "inline-flex h-12 min-w-[140px] flex-1 items-center justify-center rounded-lg px-6 text-[15px] font-semibold transition sm:flex-none sm:text-[14px]",
                  canContinue
                    ? "bg-primary text-white hover:bg-primary-dark"
                    : "cursor-not-allowed bg-slate-200 text-slate-400",
                ].join(" ")}
              >
                Continue
              </button>
            </div>
          </div>
        ) : (
          <div className="flex justify-end border-t border-slate-100 bg-slate-50 px-4 py-3 sm:px-6">
            <button
              type="button"
              onClick={() => {
                setShowResult(false);
                setStep("purpose");
              }}
              className="inline-flex h-12 min-w-[44px] items-center justify-center rounded-lg px-4 text-[14px] font-semibold text-slate-600 hover:bg-white"
            >
              Back
            </button>
          </div>
        )}
      </form>
    </section>
  );
}
