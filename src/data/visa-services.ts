export const CONTACT = {
  phoneDisplay: "+1 (212) 555-0189",
  phoneTel: "+12125550189",
  email: "support@schengenvisaitinerary.com",
  address: "1428 2nd Ave, New York, NY 10021",
  whatsapp: "https://wa.me/12125550189",
};

export const FORM_STEPS = [
  { id: 1, key: "citizenship" as const, label: "Citizenship" },
  { id: 2, key: "residency" as const, label: "Residency" },
  { id: 3, key: "destination" as const, label: "Destination" },
  { id: 4, key: "purpose" as const, label: "Purpose" },
];

export type FormStepKey = (typeof FORM_STEPS)[number]["key"];

export const TRUST_ITEMS = [
  { id: "secure", label: "100% Secure", icon: "lock" as const },
  { id: "support", label: "7-Day Support", icon: "headset" as const },
  { id: "fast", label: "Fast Process", icon: "zap" as const },
  { id: "application", label: "Visa Application", icon: "file" as const },
  { id: "fees", label: "Visa Fees", icon: "wallet" as const },
];

export const HOW_IT_WORKS = [
  {
    id: 1,
    title: "Choose Service",
    description: "Select the visa assistance you need for your trip.",
    icon: "clipboard" as const,
  },
  {
    id: 2,
    title: "Submit Documents",
    description: "Upload the required files with guided checklists.",
    icon: "file" as const,
  },
  {
    id: 3,
    title: "Expert Review",
    description: "A visa specialist checks your file before submission.",
    icon: "user" as const,
  },
  {
    id: 4,
    title: "Application Submission",
    description: "We submit and track your application with the right authority.",
    icon: "send" as const,
  },
  {
    id: 5,
    title: "Visa Approval",
    description: "Receive updates until your visa decision is confirmed.",
    icon: "shield" as const,
  },
];

export const REVIEWS = [
  {
    id: "r1",
    name: "Priya S.",
    initials: "PS",
    time: "3 weeks ago",
    text: "I got official documents like flight itinerary, accommodation proof and travel insurance within 24 hours. I want to thank them wholeheartedly — kudos to their efforts.",
  },
  {
    id: "r2",
    name: "James K.",
    initials: "JK",
    time: "1 month ago",
    text: "Great service, will definitely recommend them. Got my itinerary updated twice without any hassle. Thank you guys!",
  },
  {
    id: "r3",
    name: "Aisha M.",
    initials: "AM",
    time: "2 weeks ago",
    text: "Their agent stayed online in the chat throughout my reservation. I needed the documents urgently and they prepared them for me within an hour.",
  },
  {
    id: "r4",
    name: "Daniel R.",
    initials: "DR",
    time: "5 days ago",
    text: "This is the second time I have used Schengen Visa Itinerary. Both times I received excellent support and timely inputs. My experience so far is absolutely fantastic.",
  },
  {
    id: "r5",
    name: "Sofia L.",
    initials: "SL",
    time: "1 week ago",
    text: "I was able to get itinerary for my whole family at a fair price. Your service is great and reliable.",
  },
];

export const EXPERT_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80",
    alt: "Traveler completing a secure visa payment",
  },
  {
    src: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80",
    alt: "Travel planning documents and destination map",
  },
  {
    src: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80",
    alt: "Visa consultant speaking with a client",
  },
];

export const HERO_IMAGE =
  "https://images.unsplash.com/photo-1500835556837-99ac94a94552?auto=format&fit=crop&w=2400&q=80";

export const INTRO_COPY =
  "From matching the right visa type to submitting a complete file, our specialists handle the details so you can focus on the trip. Tell us your passport, residency, destination, and purpose — we will map the exact path, documents, and next steps.";
