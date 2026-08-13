"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import {
  ClipboardList,
  FileUp,
  Send,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { HOW_IT_WORKS } from "@/data/visa-services";

function StepIcon({ icon }: { icon: (typeof HOW_IT_WORKS)[number]["icon"] }) {
  const className = "relative z-[1] h-6 w-6 sm:h-7 sm:w-7";
  switch (icon) {
    case "clipboard":
      return <ClipboardList className={className} aria-hidden />;
    case "file":
      return <FileUp className={className} aria-hidden />;
    case "user":
      return <UserCheck className={className} aria-hidden />;
    case "send":
      return <Send className={className} aria-hidden />;
    case "shield":
      return <ShieldCheck className={className} aria-hidden />;
  }
}

function StepCircle({
  step,
  active,
}: {
  step: (typeof HOW_IT_WORKS)[number];
  active: boolean;
}) {
  return (
    <span
      className={`relative z-10 flex h-16 w-16 items-center justify-center rounded-full ring-[6px] ring-[#f4f8fd] transition-[background-color,color,box-shadow] duration-700 ease-in-out ${
        active
          ? "bg-primary text-white shadow-[0_8px_22px_rgba(37,99,235,0.35)]"
          : "bg-[#e8f0fe] text-primary shadow-sm"
      }`}
    >
      <StepIcon icon={step.icon} />
      <span className="absolute -right-1 -top-1 z-20 flex h-6 w-6 items-center justify-center rounded-full bg-white text-[11px] font-bold text-primary shadow-sm">
        {step.id}
      </span>
    </span>
  );
}

function useHowItWorksProgress(sectionRef: RefObject<HTMLElement | null>) {
  const [activeUpTo, setActiveUpTo] = useState(1);
  const [inView, setInView] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry) setInView(entry.isIntersecting);
      },
      { threshold: 0.35 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [sectionRef]);

  useEffect(() => {
    if (reduceMotion) {
      setActiveUpTo(5);
      return;
    }

    if (!inView) return;

    let cancelled = false;
    let timeoutId = 0;

    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timeoutId = window.setTimeout(resolve, ms);
      });

    const run = async () => {
      while (!cancelled) {
        setActiveUpTo(1);
        for (let step = 2; step <= 5; step += 1) {
          await wait(1300);
          if (cancelled) return;
          setActiveUpTo(step);
        }
        await wait(1800);
        if (cancelled) return;
      }
    };

    void run();

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, [inView, reduceMotion]);

  return activeUpTo;
}

export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const activeUpTo = useHowItWorksProgress(sectionRef);

  return (
    <section
      ref={sectionRef}
      className="bg-[#f4f8fd] py-12 sm:py-20"
      aria-labelledby="how-it-works-heading"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-5 lg:px-8">
        <div className="text-center">
          <h2
            id="how-it-works-heading"
            className="text-[28px] font-bold text-slate-900 sm:text-[32px]"
          >
            How It Works
          </h2>
          <p className="mt-2 text-[14px] text-slate-500 sm:text-[15px]">
            Simplifying your visa journey in 5 easy steps
          </p>
        </div>

        <ol className="relative mt-16 hidden lg:grid lg:grid-cols-5">
          {HOW_IT_WORKS.map((step, index) => {
            const filled = activeUpTo > step.id;
            return (
              <li key={step.id} className="relative flex flex-col items-center text-center">
                {index < HOW_IT_WORKS.length - 1 ? (
                  <>
                    <span
                      className="pointer-events-none absolute top-[30.5px] left-[calc(50%+2.15rem)] right-[calc(-50%+2.15rem)] z-0 h-[3px] bg-[#dbeafe]"
                      aria-hidden
                    />
                    <span
                      className={`pointer-events-none absolute top-[30.5px] left-[calc(50%+2.15rem)] right-[calc(-50%+2.15rem)] z-[1] h-[3px] origin-left bg-primary transition-transform duration-700 ease-in-out ${
                        filled ? "scale-x-100" : "scale-x-0"
                      }`}
                      aria-hidden
                    />
                  </>
                ) : null}
                <StepCircle step={step} active={activeUpTo >= step.id} />
                <p className="mt-4 max-w-[9.5rem] text-[14px] font-semibold text-slate-800 lg:text-[15px]">
                  {step.title}
                </p>
              </li>
            );
          })}
        </ol>

        <ol className="relative mx-auto mt-8 flex max-w-[14rem] flex-col items-center lg:hidden">
          {HOW_IT_WORKS.map((step, index) => {
            const filled = activeUpTo > step.id;
            return (
              <li key={step.id} className="flex flex-col items-center">
                <StepCircle step={step} active={activeUpTo >= step.id} />
                <p className="mt-3 text-center text-[14px] font-semibold text-slate-800">
                  {step.title}
                </p>
                {index < HOW_IT_WORKS.length - 1 ? (
                  <span className="relative my-2 h-8 w-[3px]" aria-hidden>
                    <span className="absolute inset-0 bg-[#dbeafe]" />
                    <span
                      className={`absolute inset-0 origin-top bg-primary transition-transform duration-700 ease-in-out ${
                        filled ? "scale-y-100" : "scale-y-0"
                      }`}
                    />
                  </span>
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
