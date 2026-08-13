"use client";

import { Headphones } from "lucide-react";
import Image from "next/image";
import { CONTACT, EXPERT_IMAGES } from "@/data/visa-services";

export function ExpertAssistance() {
  return (
    <aside id="talk-to-expert" className="scroll-mt-28" aria-labelledby="expert-heading">
      <div className="relative">
        <div className="relative hidden h-[340px] lg:block">
          <div className="absolute left-[8%] top-0 h-[168px] w-[58%] overflow-hidden rounded-2xl shadow-md">
            <Image
              src={EXPERT_IMAGES[0].src}
              alt={EXPERT_IMAGES[0].alt}
              fill
              className="object-cover"
              sizes="280px"
            />
          </div>
          <div className="absolute right-0 top-8 h-[150px] w-[48%] overflow-hidden rounded-2xl shadow-md">
            <Image
              src={EXPERT_IMAGES[1].src}
              alt={EXPERT_IMAGES[1].alt}
              fill
              className="object-cover"
              sizes="220px"
            />
          </div>
          <div className="absolute bottom-[72px] left-[22%] h-[150px] w-[52%] overflow-hidden rounded-2xl shadow-lg">
            <Image
              src={EXPERT_IMAGES[2].src}
              alt={EXPERT_IMAGES[2].alt}
              fill
              className="object-cover"
              sizes="240px"
            />
          </div>
        </div>

        <div className="mb-3 flex gap-2 lg:hidden">
          {EXPERT_IMAGES.map((img) => (
            <div key={img.src} className="relative h-20 min-w-0 flex-1 overflow-hidden rounded-xl">
              <Image src={img.src} alt="" fill className="object-cover" sizes="120px" />
            </div>
          ))}
        </div>

        <div className="relative z-10 rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_10px_40px_rgba(15,23,42,0.08)] lg:-mt-16">
          <div className="flex items-start gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-50 text-primary">
              <Headphones className="h-6 w-6" aria-hidden />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 id="expert-heading" className="text-[18px] font-bold text-slate-900">
                  Talk to an Expert
                </h2>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden />
                  Online
                </span>
              </div>
              <p className="mt-1 text-[13px] leading-relaxed text-slate-500">
                Talk to our visa expert about documents, appointments, and the right application path.
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-3 text-center text-[15px] font-semibold text-white hover:bg-primary-dark sm:text-[13px]"
            >
              Chat with an Expert
            </a>
            <a
              href={`tel:${CONTACT.phoneTel}`}
              className="inline-flex h-12 items-center justify-center rounded-lg border border-primary bg-white px-3 text-center text-[15px] font-semibold text-primary hover:bg-blue-50 sm:text-[13px]"
            >
              Schedule a Call
            </a>
          </div>
        </div>
      </div>
    </aside>
  );
}
