"use client";

import { Headphones, Mail, MessageCircle, Phone, X } from "lucide-react";
import { useEffect } from "react";
import { CONTACT } from "@/data/visa-services";

type HelpDrawerProps = {
  open: boolean;
  onClose: () => void;
  applyHref?: string;
};

const CHANNELS = [
  {
    id: "whatsapp",
    href: CONTACT.whatsapp,
    external: true,
    title: "WhatsApp",
    subtitle: "Chat with our visa team",
    icon: MessageCircle,
    className: "bg-[#25D366] text-white",
  },
  {
    id: "expert",
    href: `tel:${CONTACT.phoneTel}`,
    external: false,
    title: "Talk to an expert",
    subtitle: "Call a visa specialist now",
    icon: Headphones,
    className: "bg-primary text-white",
  },
  {
    id: "chat",
    href: `mailto:${CONTACT.email}`,
    external: false,
    title: "We are here",
    subtitle: "Email us about documents or appointments",
    icon: Mail,
    className: "bg-accent-gold text-primary-deep",
  },
  {
    id: "call",
    href: `tel:${CONTACT.phoneTel}`,
    external: false,
    title: "Schedule a call",
    subtitle: CONTACT.phoneDisplay,
    icon: Phone,
    className: "bg-slate-100 text-slate-800",
  },
] as const;

export function HelpDrawer({ open, onClose, applyHref = "#visa-form" }: HelpDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] lg:hidden" role="dialog" aria-modal="true" aria-labelledby="help-drawer-title">
      <button
        type="button"
        className="absolute inset-0 bg-primary-deep/40"
        aria-label="Close help options"
        onClick={onClose}
      />
      <div
        className="absolute inset-x-0 bottom-0 max-h-[min(88dvh,560px)] overflow-y-auto rounded-t-3xl bg-white pb-[max(1rem,env(safe-area-inset-bottom))] shadow-[0_-12px_40px_rgba(15,23,42,0.18)]"
      >
        <div className="flex justify-center pt-3">
          <span className="h-1.5 w-10 rounded-full bg-slate-200" aria-hidden />
        </div>
        <div className="flex items-start justify-between gap-3 px-5 pb-2 pt-3">
          <div>
            <h2 id="help-drawer-title" className="text-[18px] font-bold text-slate-900">
              Chat with us
            </h2>
            <p className="mt-0.5 text-[13px] text-slate-500">
              Choose how you want to reach a visa expert.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <ul className="space-y-2 px-4 pb-4 pt-2">
          {CHANNELS.map((channel) => {
            const Icon = channel.icon;
            return (
              <li key={channel.id}>
                <a
                  href={channel.href}
                  target={channel.external ? "_blank" : undefined}
                  rel={channel.external ? "noopener noreferrer" : undefined}
                  onClick={onClose}
                  className="flex min-h-[56px] items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50 px-3 py-3"
                >
                  <span
                    className={[
                      "flex h-12 w-12 shrink-0 items-center justify-center rounded-full",
                      channel.className,
                    ].join(" ")}
                  >
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[15px] font-semibold text-slate-900">
                      {channel.title}
                    </span>
                    <span className="block text-[12.5px] text-slate-500">{channel.subtitle}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
        <div className="px-4 pb-2">
          <a
            href={applyHref}
            onClick={onClose}
            className="flex h-12 items-center justify-center rounded-xl border border-slate-200 text-[14px] font-semibold text-slate-800"
          >
            Start visa application
          </a>
        </div>
      </div>
    </div>
  );
}
