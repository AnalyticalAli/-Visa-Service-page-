"use client";

import { ChevronDown, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { FormEvent, useState } from "react";
import { INSTAGRAM_IMAGES } from "@/data/visa-content";

function SocialLink({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href="#"
      className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-primary"
      aria-label={label}
    >
      {children}
    </a>
  );
}

function FooterAccordion({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-white/10 md:border-0">
      <button
        type="button"
        className="flex min-h-12 w-full items-center justify-between py-3.5 text-left md:pointer-events-none md:min-h-0 md:py-0"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <h3 className="text-[15px] font-bold">{title}</h3>
        <ChevronDown
          className={[
            "h-5 w-5 text-white/60 transition md:hidden",
            open ? "rotate-180" : "",
          ].join(" ")}
          aria-hidden
        />
      </button>
      <div className={[open ? "block pb-4" : "hidden", "md:block md:pb-0 md:mt-4"].join(" ")}>
        {children}
      </div>
    </div>
  );
}

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function onSubscribe(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  }

  return (
    <footer className="mt-10 pb-24 lg:mt-16 lg:pb-0">
      <div className="bg-primary-navy">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-4 px-4 py-6 sm:px-5 md:flex-row md:py-10">
          <div className="flex items-center gap-4 text-center md:text-left">
            <span
              className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10 text-2xl sm:flex"
              aria-hidden
            >
              📡
            </span>
            <div>
              <h2 className="text-[18px] font-bold text-white sm:text-[22px]">
                Get Updated The Latest Newsletter
              </h2>
              <p className="mt-1 text-[13px] text-white/70">
                Visa tips, destination guides, and appointment updates.
              </p>
            </div>
          </div>

          <form
            onSubmit={onSubscribe}
            className="flex w-full max-w-xl flex-col gap-2 sm:flex-row"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => {
                setSubscribed(false);
                setEmail(e.target.value);
              }}
              placeholder="Enter your email"
              className="h-12 flex-1 rounded-lg border-0 bg-white px-4 text-[14px] text-slate-800 placeholder:text-slate-400"
            />
            <button
              type="submit"
              className="h-12 shrink-0 rounded-lg bg-primary px-6 text-[14px] font-semibold text-white transition hover:bg-primary-dark"
            >
              Subscribe Now
            </button>
          </form>
          {subscribed ? (
            <p className="w-full text-center text-[13px] text-emerald-300 md:w-auto" role="status">
              Thanks — you&apos;re subscribed.
            </p>
          ) : null}
        </div>
      </div>

      <div className="bg-primary-deep text-white">
        <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-5 md:py-12">
          {/* Brand always visible */}
          <div className="mb-6 md:mb-0 md:hidden">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
                  <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
                  <path
                    d="M3 12h18M12 3c2.5 2.8 3.8 5.8 3.8 9s-1.3 6.2-3.8 9c-2.5-2.8-3.8-5.8-3.8-9S9.5 5.8 12 3Z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                </svg>
              </span>
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.12em]">
                  Schengen Visa
                </p>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/70">
                  Itinerary
                </p>
              </div>
            </div>
            <p className="mt-3 text-[13px] leading-relaxed text-white/70">
              Professional Schengen visa assistance, itineraries, and application
              support for travelers worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-0 md:grid-cols-2 md:gap-10 lg:grid-cols-4">
            <div className="hidden md:block">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
                    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
                    <path
                      d="M3 12h18M12 3c2.5 2.8 3.8 5.8 3.8 9s-1.3 6.2-3.8 9c-2.5-2.8-3.8-5.8-3.8-9S9.5 5.8 12 3Z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    />
                  </svg>
                </span>
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-[0.12em]">
                    Schengen Visa
                  </p>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/70">
                    Itinerary
                  </p>
                </div>
              </div>
              <p className="mt-4 text-[13px] leading-relaxed text-white/70">
                Professional Schengen visa assistance, itineraries, and application
                support for travelers worldwide.
              </p>
              <div className="mt-5 flex items-center gap-2">
                <SocialLink label="Facebook">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                    <path d="M14 8h2V5h-2c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.5l.5-3H13V9c0-.6.4-1 1-1Z" />
                  </svg>
                </SocialLink>
                <SocialLink label="Instagram">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                    <circle cx="12" cy="12" r="3.5" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </SocialLink>
                <SocialLink label="LinkedIn">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                    <path d="M6.5 9.5H3.8v10.7h2.7V9.5ZM5.15 4a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2ZM20.2 20.2h-2.7v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75v5.29H11.1V9.5h2.58v1.46h.04c.36-.68 1.24-1.4 2.55-1.4 2.73 0 3.93 1.8 3.93 4.13v6.51Z" />
                  </svg>
                </SocialLink>
              </div>
              <p className="mt-6 text-[11px] font-semibold uppercase tracking-wide text-white/50">
                We Accept and Secured by
              </p>
              <div className="mt-2 flex flex-wrap gap-2 text-[11px] font-bold text-slate-700">
                {["VISA", "MC", "AMEX", "PayPal"].map((p) => (
                  <span key={p} className="rounded bg-white px-2 py-1 shadow-sm">
                    {p}
                  </span>
                ))}
              </div>
            </div>

            <FooterAccordion title="Quick Links">
              <ul className="space-y-2.5 text-[13.5px] text-white/75">
                {["Home", "Service", "Destination", "About Us", "Contact Us"].map(
                  (item) => (
                    <li key={item}>
                      <a href="#" className="inline-flex min-h-11 items-center hover:text-white">
                        {item}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </FooterAccordion>

            <FooterAccordion title="Get In Touch">
              <ul className="space-y-3 text-[13.5px] text-white/75">
                <li>
                  <a
                    href="tel:+12125550189"
                    className="inline-flex min-h-11 items-start gap-2.5 hover:text-white"
                  >
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                    +1 (212) 555-0189
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:support@schengenvisaitinerary.com"
                    className="inline-flex min-h-11 items-start gap-2.5 hover:text-white"
                  >
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                    support@schengenvisaitinerary.com
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                  <span>1428 2nd Ave, New York, NY 10021, United States</span>
                </li>
              </ul>
            </FooterAccordion>

            <FooterAccordion title="Instagram Post">
              <div className="grid grid-cols-3 gap-2">
                {INSTAGRAM_IMAGES.map((src, i) => (
                  <a
                    key={src}
                    href="#"
                    className="relative aspect-square overflow-hidden rounded-md bg-white/10"
                    aria-label={`Instagram photo ${i + 1}`}
                  >
                    <Image
                      src={src}
                      alt=""
                      fill
                      className="object-cover transition hover:scale-105"
                      sizes="100px"
                      loading="lazy"
                    />
                  </a>
                ))}
              </div>
            </FooterAccordion>
          </div>

          {/* Mobile social + payment */}
          <div className="mt-6 border-t border-white/10 pt-5 md:hidden">
            <p className="text-[12px] font-semibold text-white/80">Follow us</p>
            <div className="mt-3 flex items-center gap-2">
              <SocialLink label="Facebook">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                  <path d="M14 8h2V5h-2c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.5l.5-3H13V9c0-.6.4-1 1-1Z" />
                </svg>
              </SocialLink>
              <SocialLink label="Instagram">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                  <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                  <circle cx="12" cy="12" r="3.5" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </SocialLink>
              <SocialLink label="LinkedIn">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                  <path d="M6.5 9.5H3.8v10.7h2.7V9.5ZM5.15 4a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2ZM20.2 20.2h-2.7v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75v5.29H11.1V9.5h2.58v1.46h.04c.36-.68 1.24-1.4 2.55-1.4 2.73 0 3.93 1.8 3.93 4.13v6.51Z" />
                </svg>
              </SocialLink>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-3 px-4 py-4 text-[12px] text-white/60 sm:flex-row sm:px-5">
            <p className="text-center">
              Copyright © 2024 Schengen Visa Itinerary. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-1">
              <a href="#" className="inline-flex min-h-10 items-center hover:text-white">
                Privacy
              </a>
              <a href="#" className="inline-flex min-h-10 items-center hover:text-white">
                Terms
              </a>
              <a href="#" className="inline-flex min-h-10 items-center hover:text-white">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
