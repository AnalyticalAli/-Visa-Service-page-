"use client";

import type { VisaTabId } from "@/data/visa-content";
import { TABS } from "@/data/visa-content";
import { useEffect, useRef } from "react";

type VisaTabsProps = {
  active: VisaTabId;
  onChange: (id: VisaTabId) => void;
  sticky?: boolean;
};

/**
 * Tabs design system (mobile):
 * Segmented track #F1F2F4 · active white + #3975F6 · inactive #777C85
 * Equal 25% slots, single row, nowrap; scroll only if needed.
 * Desktop keeps classic full-label pill tabs.
 */
export function VisaTabs({ active, onChange, sticky = false }: VisaTabsProps) {
  const activeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Keep active tab visible if narrow screens force horizontal scroll
    activeRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  }, [active]);

  return (
    <div
      className={[
        "bg-white",
        sticky
          ? "sticky top-14 z-30 -mx-3 px-3 py-2 sm:top-16 sm:-mx-5 sm:px-5 lg:static lg:mx-0 lg:border-b lg:border-slate-200 lg:px-0 lg:py-0"
          : "lg:border-b lg:border-slate-200",
      ].join(" ")}
    >
      <div
        role="tablist"
        aria-label="Visa detail sections"
        className={[
          // Mobile segmented container
          "flex h-[52px] w-full flex-nowrap items-stretch gap-0.5 overflow-x-auto overscroll-x-contain rounded-[15px] bg-[#F1F2F4] p-1",
          "[-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          // Desktop: reset to classic row
          "lg:h-auto lg:gap-1 lg:overflow-visible lg:rounded-none lg:bg-transparent lg:p-0",
        ].join(" ")}
      >
        {TABS.map((tab) => {
          const isActive = tab.id === active;
          return (
            <button
              key={tab.id}
              ref={isActive ? activeRef : undefined}
              role="tab"
              type="button"
              id={`tab-${tab.id}`}
              aria-selected={isActive}
              aria-controls={`panel-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => onChange(tab.id)}
              className={[
                "flex min-h-11 items-center justify-center whitespace-nowrap font-semibold transition-[background-color,color,box-shadow] duration-150 ease-out",
                // Mobile equal columns
                "min-w-0 flex-[1_0_25%] rounded-[13px] px-1.5 text-[13px] sm:text-[14px]",
                // Desktop classic tabs
                "lg:min-h-11 lg:flex-none lg:rounded-t-lg lg:rounded-b-none lg:px-4 lg:py-3 lg:text-[14px] lg:shadow-none",
                isActive
                  ? [
                      "bg-white text-[#3975F6] shadow-[0_4px_10px_rgba(0,0,0,0.08)]",
                      "lg:bg-primary lg:text-white lg:shadow-sm",
                    ].join(" ")
                  : [
                      "bg-transparent text-[#777C85] hover:text-[#5a6069]",
                      "lg:text-slate-600 lg:hover:bg-slate-50 lg:hover:text-primary",
                    ].join(" "),
              ].join(" ")}
            >
              <span className="lg:hidden">{tab.shortLabel}</span>
              <span className="hidden lg:inline">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
