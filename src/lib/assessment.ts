import { SCHENGEN_COUNTRIES } from "@/data/visa-content";

export type PurposeId = "tourism" | "business" | "student" | "transit";

export type Assessment = {
  citizenships: string[];
  residency: string;
  destination: string;
  purpose: PurposeId | "";
};

export const PURPOSES: { id: PurposeId; label: string }[] = [
  { id: "tourism", label: "Tourism" },
  { id: "business", label: "Business" },
  { id: "student", label: "Student" },
  { id: "transit", label: "Transit" },
];

export const PURPOSE_VISA: Record<PurposeId, string> = {
  tourism: "Tourist Visa",
  business: "Business Visa",
  student: "Student Visa",
  transit: "Transit Visa",
};

export const EMPTY_ASSESSMENT: Assessment = {
  citizenships: [],
  residency: "",
  destination: "",
  purpose: "",
};

export function isSchengen(country: string) {
  return SCHENGEN_COUNTRIES.includes(country);
}

/** Existing Visa Details content covers Schengen short-stay (Type C) destinations. */
export function hasVisaDetails(destination: string) {
  return isSchengen(destination);
}

export function primaryCitizenship(assessment: Assessment) {
  return assessment.citizenships[0] ?? "";
}

export function purposeLabel(purpose: PurposeId | "") {
  return PURPOSES.find((p) => p.id === purpose)?.label ?? "";
}

export function visaCategory(purpose: PurposeId | "") {
  return purpose ? PURPOSE_VISA[purpose] : "";
}

export function visaRequirementTitle(destination: string, purpose: PurposeId | "") {
  const category = visaCategory(purpose);
  if (!destination || !category) return "";
  const region = isSchengen(destination) ? " (Schengen)" : "";
  return `${destination}${region} – ${category}`;
}

export function visaRequirementSummary(assessment: Assessment) {
  const passport = primaryCitizenship(assessment);
  if (!passport || !assessment.residency || !assessment.destination) return "";
  return `${passport} passport · Residing in ${assessment.residency} · Visiting ${assessment.destination}`;
}

export function isPurposeId(value: string | null): value is PurposeId {
  return value === "tourism" || value === "business" || value === "student" || value === "transit";
}

export function toVisaDetailsHref(assessment: Assessment) {
  const params = new URLSearchParams();
  const citizenship = primaryCitizenship(assessment);
  if (assessment.destination) params.set("destination", assessment.destination);
  if (citizenship) params.set("citizenship", citizenship);
  if (assessment.residency) params.set("residency", assessment.residency);
  if (assessment.purpose) params.set("purpose", assessment.purpose);
  const query = params.toString();
  return query ? `/visa-details?${query}` : "/visa-details";
}

export function parseAssessmentFromSearchParams(sp: URLSearchParams): Partial<Assessment> {
  const citizenship = sp.get("citizenship")?.trim() ?? "";
  const residency = sp.get("residency")?.trim() ?? "";
  const destination = sp.get("destination")?.trim() ?? "";
  const purposeRaw = sp.get("purpose")?.trim() ?? "";
  return {
    citizenships: citizenship ? [citizenship] : [],
    residency,
    destination,
    purpose: isPurposeId(purposeRaw) ? purposeRaw : "",
  };
}
