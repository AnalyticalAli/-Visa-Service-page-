"use client";

import { MessageCircle, X } from "lucide-react";
import { useState } from "react";

export function FloatingWidgets() {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <>
      {/* WhatsApp: lift above sticky mobile CTA; hide left float on small when sticky has WhatsApp */}
      <a
        href="https://wa.me/12125550189"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-50 hidden h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] lg:flex"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-6 w-6 sm:h-7 sm:w-7" fill="currentColor" />
      </a>

      <div className="fixed bottom-6 right-6 z-50 hidden lg:block">
        {chatOpen ? (
          <div
            className="mb-3 w-[min(100vw-2rem,320px)] rounded-2xl border border-slate-200 bg-white p-4 shadow-xl"
            role="dialog"
            aria-label="Chat support"
          >
            <div className="mb-3 flex items-start justify-between gap-2">
              <div>
                <p className="text-[14px] font-bold text-slate-900">We are here!</p>
                <p className="mt-0.5 text-[12px] text-slate-500">
                  Ask about appointments, documents, or approval tips.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                aria-label="Close chat"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <a
              href="mailto:support@schengenvisaitinerary.com"
              className="flex h-11 items-center justify-center rounded-lg bg-primary text-[13px] font-semibold text-white hover:bg-primary-dark"
            >
              Start conversation
            </a>
          </div>
        ) : null}

        {/* Hide chat bubble on mobile to avoid competing with sticky CTA */}
        <button
          type="button"
          onClick={() => setChatOpen((v) => !v)}
          className="group relative flex items-center gap-2 rounded-full bg-accent-gold px-4 py-2.5 pl-2 text-[13px] font-bold uppercase tracking-wide text-primary-deep shadow-lg transition hover:brightness-105"
          aria-expanded={chatOpen}
          aria-label="Open support chat"
        >
          <span
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-lg shadow-sm sm:h-10 sm:w-10"
            aria-hidden
          >
            👋
          </span>
          <span className="pr-1">We are here!</span>
        </button>
      </div>
    </>
  );
}
