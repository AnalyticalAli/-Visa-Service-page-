"use client";

import { MessageCircle } from "lucide-react";
import { useState } from "react";
import { HelpDrawer } from "@/components/layout/HelpDrawer";

export function MobileStickyCta() {
  const [helpOpen, setHelpOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setHelpOpen(true)}
        className="fixed z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-[0_10px_28px_rgba(37,99,235,0.4)] hover:bg-primary-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:hidden"
        style={{
          right: "max(1rem, env(safe-area-inset-right))",
          bottom: "max(1rem, env(safe-area-inset-bottom))",
        }}
        aria-label="Chat with us"
        aria-haspopup="dialog"
        aria-expanded={helpOpen}
      >
        <MessageCircle className="h-6 w-6" aria-hidden />
      </button>
      <HelpDrawer open={helpOpen} onClose={() => setHelpOpen(false)} applyHref="#apply" />
    </>
  );
}
