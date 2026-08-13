export type VisaTabId =
  | "overview"
  | "step-by-step"
  | "approval-insight"
  | "entry-exit";

export const TABS: { id: VisaTabId; label: string; shortLabel: string }[] = [
  { id: "overview", label: "Overview", shortLabel: "Overview" },
  { id: "step-by-step", label: "Step-by-Step Process", shortLabel: "Process" },
  { id: "approval-insight", label: "Approval Insight", shortLabel: "Approval" },
  { id: "entry-exit", label: "Entry & Exit rules", shortLabel: "Rules" },
];

/** Official embassy/consulate fee shown in summary (not assistance package). */
export const OFFICIAL_VISA_FEE = {
  amount: "€80",
  label: "Official Visa Fee",
  paidTo: "Paid to Embassy / Consulate",
  note: "Per applicant · paid at appointment unless noted otherwise",
};

/** Application assistance package price (separate from official visa fee). */
export const ASSISTANCE_FEE = {
  amount: "$180",
  label: "Our Assistance Fee",
  paidTo: "Paid to Schengen Visa Itinerary",
  note: "Complete visa assistance package · per person",
};

export const SUMMARY_ITEMS = [
  {
    id: "requirement",
    label: "Visa Requirement",
    value: "Visa Required",
    hint: "For passport holders from India",
    icon: "fileWarning" as const,
  },
  {
    id: "type",
    label: "Visa Type",
    value: "Schengen Short-Stay Visa (Type C)",
    hint: "Tourist Visa",
    icon: "passport" as const,
  },
  {
    id: "stay",
    label: "Maximum Stay",
    value: "Up to 90 days within any 180-day period",
    hint: "Subject to approval",
    icon: "calendar" as const,
  },
  {
    id: "processing",
    label: "Processing Time",
    value: "Typically 15–30 calendar days",
    hint: "From appointment date",
    icon: "clock" as const,
  },
  {
    id: "entry",
    label: "Entry Type",
    value: "Multiple Entry",
    hint: "Appointment required",
    icon: "door" as const,
  },
  {
    id: "fee",
    label: "Visa Fee",
    value: "€80 per applicant",
    hint: "Application fee",
    icon: "wallet" as const,
  },
];

export const PACKAGE_INCLUDES = [
  "Appointment Fee Included",
  "Visa Processing Support",
  "Cover Letter",
  "Italy Itinerary Letter",
  "Sponsorship Letter",
  "Invitation Letter",
];

export const ATTRACTIONS = [
  {
    id: "colosseum",
    title: "Colosseum & Roman Forum",
    location: "Rome, Italy",
    description:
      "Walk the ancient arena and forum that defined imperial Rome—iconic, central, and essential on any Italy itinerary.",
    image:
      "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "cinque-terre",
    title: "Cinque Terre Coastal Trail",
    location: "Liguria, Italy",
    description:
      "Colorful cliffside villages and Mediterranean trails—ideal for photos, short hikes, and leisurely coastal days.",
    image:
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "florence",
    title: "Florence Duomo District",
    location: "Florence, Italy",
    description:
      "Brunelleschi’s dome, Renaissance streets, and world-class museums make Florence a cultural highlight of Tuscany.",
    image:
      "https://images.unsplash.com/photo-1543429258-cc451dad8820?auto=format&fit=crop&w=800&q=80",
  },
];

export const REQUIREMENT_STEPS = [
  {
    step: 1,
    title: "Visa Required",
    detail: "Schengen Short-Stay Visa (Type C)",
    color: "#2563eb",
  },
  {
    step: 2,
    title: "Book Appointment",
    detail: "Embassy / Visa Application Centre (VAC)",
    color: "#eab308",
  },
  {
    step: 3,
    title: "Complete Biometrics",
    detail: "Biometric Verification Required",
    color: "#7c3aed",
  },
  {
    step: 4,
    title: "Visa Processing",
    detail: "Typically 15–30 calendar days",
    color: "#ea580c",
  },
];

export const ENTRY_TYPES = [
  {
    id: "single",
    label: "Single Entry",
    badge: "1",
    description:
      "Allows one entry into the Schengen Area. Once you exit, you cannot re-enter on the same visa.",
  },
  {
    id: "double",
    label: "Double Entry",
    badge: "2",
    description:
      "Allows two separate entries into the Schengen Area during the visa validity period.",
  },
  {
    id: "multiple",
    label: "Multiple Entry",
    badge: "2X",
    description:
      "Allows repeated entries while the visa is valid, still subject to the 90/180-day rule.",
    highlighted: true,
  },
];

export const SCHENGEN_COUNTRIES = [
  "Austria",
  "Belgium",
  "Czech Republic",
  "Croatia",
  "Denmark",
  "Estonia",
  "Finland",
  "France",
  "Germany",
  "Greece",
  "Hungary",
  "Iceland",
  "Italy",
  "Latvia",
  "Liechtenstein",
  "Lithuania",
  "Luxembourg",
  "Malta",
  "Netherlands",
  "Norway",
  "Poland",
  "Portugal",
  "Slovakia",
  "Slovenia",
  "Spain",
  "Sweden",
  "Switzerland",
];

export const APPLICATION_STEPS = [
  {
    id: 1,
    title: "Gather Required Documents",
    icon: "folder" as const,
  },
  {
    id: 2,
    title: "Complete Visa Application Form",
    icon: "form" as const,
  },
  {
    id: 3,
    title: "Book Your Appointment",
    icon: "calendar" as const,
  },
  {
    id: 4,
    title: "Pay the Visa Fee",
    icon: "card" as const,
  },
  {
    id: 5,
    title: "Attend the Appointment",
    icon: "user" as const,
  },
  {
    id: 6,
    title: "Track Your Application",
    icon: "search" as const,
  },
  {
    id: 7,
    title: "Collect Your Passport",
    icon: "passport" as const,
  },
  {
    id: 8,
    title: "Prepare for Travel",
    icon: "plane" as const,
  },
];

export const APPLICANT_TYPES = [
  "Green Card Holder",
  "Student (F-1/J-1)",
  "OPT / STEM OPT",
  "Work Visa",
  "Retired",
  "Others",
];

export const DOCUMENTS = {
  mandatory: [
    {
      id: "passport",
      title: "Valid Passport",
      detail:
        "Passport issued within the last 10 years, valid at least 3 months beyond your planned departure from Schengen, with at least 2 blank pages.",
    },
    {
      id: "photos",
      title: "Passport Photographs",
      detail:
        "Two recent color photos (35×45 mm), white background, taken within the last 6 months, meeting ICAO standards.",
    },
    {
      id: "status",
      title: "Proof of Legal Status",
      detail:
        "Green Card, valid US visa, or other residence permit showing legal status in your country of application.",
    },
    {
      id: "flight",
      title: "Flight Reservation",
      detail:
        "Round-trip flight reservation covering entry and exit from the Schengen Area (ticket purchase not required until visa is issued).",
    },
    {
      id: "hotel",
      title: "Hotel / Accommodation Proof",
      detail:
        "Confirmed hotel bookings or host invitation covering every night of your stay.",
    },
    {
      id: "insurance",
      title: "Schengen Travel Medical Insurance",
      detail:
        "Coverage of at least €30,000 for medical emergencies, valid across all Schengen states for the entire trip.",
    },
    {
      id: "funds",
      title: "Proof of Financial Means",
      detail:
        "Bank statements (last 3–6 months), payslips, or sponsorship documents demonstrating sufficient funds.",
    },
  ],
  recommended: [
    {
      id: "itinerary",
      title: "Day-by-Day Travel Itinerary",
      detail:
        "A clear plan of cities, dates, and activities to show purpose and structure of travel.",
    },
    {
      id: "employment",
      title: "Employment / Leave Letter",
      detail:
        "Letter from employer confirming role, leave approval, and intent to return.",
    },
    {
      id: "cover",
      title: "Cover Letter",
      detail:
        "Personal statement explaining trip purpose, funding, itinerary overview, and ties to home country.",
    },
    {
      id: "tax",
      title: "Tax Returns / Income Proof",
      detail:
        "Recent tax filings or income documentation supporting financial stability.",
    },
  ],
  extras: [
    {
      id: "previous",
      title: "Previous Schengen Visas",
      detail:
        "Copies of earlier visas and entry/exit stamps that show travel history.",
    },
    {
      id: "property",
      title: "Property Ownership Documents",
      detail:
        "Optional evidence of strong ties (property deed, mortgage statements).",
    },
    {
      id: "family",
      title: "Family / Sponsorship Documents",
      detail:
        "Marriage certificate, birth certificates, or sponsorship affidavit if applicable.",
    },
  ],
};

export const READINESS_ITEMS = [
  {
    id: "visa-app",
    label: "Visa Application",
    description: "Form completed accurately and consistently",
  },
  {
    id: "identity",
    label: "Identity Documents",
    description: "Passport, photos, and status documents ready",
  },
  {
    id: "travel",
    label: "Travel Documents",
    description: "Flights, hotels, and itinerary aligned",
  },
  {
    id: "financial",
    label: "Financial Documents",
    description: "Bank statements and income evidence prepared",
  },
  {
    id: "invitation",
    label: "Invitation Letter",
    description: "Host invitation or bookings covering stays",
  },
  {
    id: "supporting",
    label: "Supporting Documents",
    description: "Insurance, cover letter, and ties to home",
  },
];

export const REJECTION_REASONS = [
  {
    id: "financial",
    title: "Insufficient Financial Proof",
    description:
      "Bank statements that are thin, inconsistent, or unexplained large deposits raise doubt about funding the trip.",
  },
  {
    id: "return",
    title: "Insufficient Proof of Return / Strong Travel Intent",
    description:
      "Weak ties to home (job, family, assets) or vague travel plans can suggest overstay risk.",
  },
  {
    id: "incomplete",
    title: "Incomplete or Inconsistent Application",
    description:
      "Missing pages, mismatched dates, or contradictory information across forms and supporting files.",
  },
  {
    id: "insurance",
    title: "Invalid Travel Insurance",
    description:
      "Coverage below €30,000, wrong dates, or policies that do not cover the full Schengen Area.",
  },
];

export const OVERSTAY_CONSEQUENCES = [
  {
    id: "entry",
    title: "Entry Restrictions",
    description:
      "You may face bans or heightened scrutiny when re-entering Schengen states.",
  },
  {
    id: "fines",
    title: "Fines",
    description:
      "Monetary penalties can be imposed depending on the host country rules.",
  },
  {
    id: "records",
    title: "Immigration Records",
    description:
      "Overstays are logged and can affect future border checks and applications.",
  },
  {
    id: "removal",
    title: "Removal or Deportation",
    description:
      "Authorities may require you to leave and arrange formal return procedures.",
  },
  {
    id: "future",
    title: "Future Visa Applications",
    description:
      "Prior overstays reduce approval odds and may trigger longer processing.",
  },
];

export const INSTAGRAM_IMAGES = [
  "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=300&q=80",
  "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=300&q=80",
  "https://images.unsplash.com/photo-1534445867742-43195f401b6c?auto=format&fit=crop&w=300&q=80",
  "https://images.unsplash.com/photo-1555992336-fb0d29498b13?auto=format&fit=crop&w=300&q=80",
  "https://images.unsplash.com/photo-1491557345352-5929e343eb89?auto=format&fit=crop&w=300&q=80",
  "https://images.unsplash.com/photo-1525874684015-58379d421a52?auto=format&fit=crop&w=300&q=80",
];

export const HERO_IMAGE =
  "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=2000&q=80";

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Service", href: "/#visa-form", hasDropdown: true },
  { label: "Destination", href: "/visa-details" },
  { label: "Pricing", href: "#" },
  { label: "Blog", href: "#" },
  { label: "About Us", href: "#" },
  { label: "Contact Us", href: "#" },
];
