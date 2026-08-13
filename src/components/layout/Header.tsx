"use client";

import {
  ChevronDown,
  CircleHelp,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/data/visa-content";

function SocialIcons({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <>
      <a href="#" aria-label="Facebook" className="hover:text-primary">
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
          <path d="M14 8h2V5h-2c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.5l.5-3H13V9c0-.6.4-1 1-1Z" />
        </svg>
      </a>
      <a href="#" aria-label="Instagram" className="hover:text-primary">
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="3.5" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      </a>
      <a href="#" aria-label="LinkedIn" className="hover:text-primary">
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
          <path d="M6.5 9.5H3.8v10.7h2.7V9.5ZM5.15 4a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2ZM20.2 20.2h-2.7v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75v5.29H11.1V9.5h2.58v1.46h.04c.36-.68 1.24-1.4 2.55-1.4 2.73 0 3.93 1.8 3.93 4.13v6.51Z" />
        </svg>
      </a>
    </>
  );
}

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <a href="#" className="flex min-w-0 items-center gap-2 sm:gap-2.5">
      <span
        className={[
          "flex shrink-0 items-center justify-center rounded-full bg-primary text-white shadow-sm",
          compact ? "h-9 w-9" : "h-10 w-10",
        ].join(" ")}
      >
        <svg viewBox="0 0 24 24" className={compact ? "h-4.5 w-4.5" : "h-5 w-5"} fill="none" aria-hidden>
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M3 12h18M12 3c2.5 2.8 3.8 5.8 3.8 9s-1.3 6.2-3.8 9c-2.5-2.8-3.8-5.8-3.8-9S9.5 5.8 12 3Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M8 14.5 15 9l-1.2 4.2L17 15.5 10 17l1-3.5Z"
            fill="currentColor"
            opacity="0.9"
          />
        </svg>
      </span>
      <span className="min-w-0">
        <span
          className={[
            "block font-bold uppercase tracking-[0.12em] text-primary-deep",
            compact ? "text-[10px]" : "text-[11px] sm:text-[12px]",
          ].join(" ")}
        >
          Schengen Visa
        </span>
        <span
          className={[
            "block font-semibold uppercase tracking-[0.18em] text-slate-500",
            compact ? "text-[9px]" : "text-[10px] sm:text-[11px]",
          ].join(" ")}
        >
          Itinerary
        </span>
      </span>
    </a>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setMobileOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="relative z-50">
      {/* Announcement — scrolls away */}
      <div className="bg-primary-deep px-3 py-1 text-center text-[11px] text-white/90 sm:px-4 sm:py-1.5 sm:text-[12px]">
        Looking for our old website?{" "}
        <a href="#" className="font-medium underline underline-offset-2 hover:text-white">
          Click here to view
        </a>
        .
      </div>

      {/* Desktop contact bar only */}
      <div className="hidden border-b border-slate-200 bg-white lg:block">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-5 py-2 text-[12px] text-slate-600">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden />
              1428 2nd Ave, New York, NY 10021
            </span>
            <a
              href="tel:+12125550189"
              className="inline-flex items-center gap-1.5 hover:text-primary"
            >
              <Phone className="h-3.5 w-3.5 text-primary" aria-hidden />
              +1 (212) 555-0189
            </a>
            <a
              href="mailto:support@schengenvisaitinerary.com"
              className="hover:text-primary"
            >
              support@schengenvisaitinerary.com
            </a>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-slate-500">
              <SocialIcons />
            </div>
            <span className="h-3 w-px bg-slate-200" aria-hidden />
            <a href="#" className="inline-flex items-center gap-1 hover:text-primary">
              <CircleHelp className="h-3.5 w-3.5" aria-hidden />
              FAQ
            </a>
            <a
              href="#"
              className="rounded-md bg-primary px-3 py-1 text-[11px] font-semibold text-white hover:bg-primary-dark"
            >
              Login
            </a>
          </div>
        </div>
      </div>

      {/* Main bar sticky: mobile = [Menu] [Logo] [Lang] · desktop unchanged */}
      <div className="sticky top-0 z-50 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-2 px-3 sm:h-16 sm:gap-4 sm:px-5 lg:h-auto lg:py-3">
          {/* Mobile: hamburger first */}
          <button
            type="button"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-50 xl:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <div className="min-w-0 flex-1 xl:flex-none">
            <div className="flex justify-center xl:justify-start">
              <Logo compact />
            </div>
          </div>

          <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-[14px] font-medium text-slate-700 transition hover:bg-slate-50 hover:text-primary"
              >
                {link.label}
                {link.hasDropdown ? (
                  <ChevronDown className="h-3.5 w-3.5 opacity-70" aria-hidden />
                ) : null}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              className="inline-flex h-11 min-w-[44px] items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-2.5 text-[12px] font-medium text-slate-700 sm:px-3 sm:text-[13px]"
              aria-label="Language: English"
            >
              <span className="text-base leading-none" aria-hidden>
                🇬🇧
              </span>
              <span className="hidden sm:inline">English</span>
              <ChevronDown className="hidden h-3.5 w-3.5 text-slate-400 sm:block" aria-hidden />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer overlay */}
      {mobileOpen ? (
        <div className="fixed inset-0 top-0 z-[60] xl:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <button
            type="button"
            className="absolute inset-0 bg-primary-deep/40"
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
          />
          <nav
            id="mobile-nav"
            className="absolute left-0 top-0 flex h-full w-[min(100vw-3rem,320px)] flex-col bg-white shadow-2xl"
            aria-label="Mobile"
          >
            <div className="flex h-14 items-center justify-between border-b border-slate-100 px-4">
              <Logo compact />
              <button
                type="button"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-50"
                aria-label="Close menu"
                onClick={() => setMobileOpen(false)}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-3 py-3">
              <ul className="space-y-0.5">
                {NAV_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="flex min-h-11 items-center justify-between rounded-lg px-3 py-2.5 text-[15px] font-medium text-slate-700 hover:bg-slate-50"
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.label}
                      {link.hasDropdown ? (
                        <ChevronDown className="h-4 w-4 text-slate-400" aria-hidden />
                      ) : null}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-4 border-t border-slate-100 pt-4">
                <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Contact
                </p>
                <ul className="mt-2 space-y-1 text-[13.5px] text-slate-600">
                  <li>
                    <a
                      href="tel:+12125550189"
                      className="flex min-h-11 items-center gap-2 rounded-lg px-3 py-2 hover:bg-slate-50"
                    >
                      <Phone className="h-4 w-4 text-primary" aria-hidden />
                      +1 (212) 555-0189
                    </a>
                  </li>
                  <li>
                    <a
                      href="mailto:support@schengenvisaitinerary.com"
                      className="flex min-h-11 items-center gap-2 rounded-lg px-3 py-2 hover:bg-slate-50"
                    >
                      support@schengenvisaitinerary.com
                    </a>
                  </li>
                  <li className="flex items-start gap-2 px-3 py-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                    <span>1428 2nd Ave, New York, NY 10021</span>
                  </li>
                </ul>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 px-3 pt-4">
                <div className="flex items-center gap-3 text-slate-500">
                  <SocialIcons className="h-4 w-4" />
                </div>
                <a
                  href="#"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-[13px] font-medium text-slate-700 hover:text-primary"
                  onClick={() => setMobileOpen(false)}
                >
                  <CircleHelp className="h-4 w-4" aria-hidden />
                  FAQ
                </a>
              </div>

              <a
                href="#"
                className="mt-4 flex h-12 items-center justify-center rounded-xl bg-primary text-[14px] font-bold text-white hover:bg-primary-dark"
                onClick={() => setMobileOpen(false)}
              >
                Login
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
