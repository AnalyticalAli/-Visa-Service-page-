"use client";

import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { REVIEWS } from "@/data/visa-services";

function Stars({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-accent-gold" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={className} fill="currentColor" aria-hidden />
      ))}
    </span>
  );
}

export function GoogleReviews() {
  const [index, setIndex] = useState(1);
  const count = REVIEWS.length;
  const touchStartX = useRef(0);

  function prev() {
    setIndex((i) => (i === 0 ? count - 1 : i - 1));
  }

  function next() {
    setIndex((i) => (i === count - 1 ? 0 : i + 1));
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const root = document.getElementById("reviews-carousel");
      if (!root?.contains(document.activeElement)) return;
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const prevIndex = (index - 1 + count) % count;
  const nextIndex = (index + 1) % count;
  const visible = [prevIndex, index, nextIndex];

  return (
    <section className="bg-white py-16 sm:py-20" aria-labelledby="reviews-heading">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-5 lg:px-8">
        <div className="text-center">
          <h2 id="reviews-heading" className="text-[28px] font-bold text-slate-900 sm:text-[32px]">
            Google Reviews
          </h2>
          <p className="heading-gradient mt-2 text-[20px] font-bold sm:text-[24px]">
            Turning Challenges Into Happy Journeys
          </p>
          <div className="mt-4 flex flex-col items-center gap-3">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Stars className="h-5 w-5" />
              <p className="text-[22px] font-extrabold text-slate-900">4.9</p>
            </div>
            <a
              href="https://www.google.com/search?q=Schengen+Visa+Itinerary+reviews"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[15px] font-semibold text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
            >
              See all Google Reviews →
            </a>
          </div>
        </div>

        <div id="reviews-carousel" className="relative mt-10">
          <p className="sr-only" aria-live="polite">
            Showing review {index + 1} of {count}: {REVIEWS[index].name}
          </p>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={prev}
              className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm hover:bg-slate-50 sm:inline-flex"
              aria-label="Previous review"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div
              className="min-w-0 flex-1"
              onTouchStart={(e) => {
                touchStartX.current = e.changedTouches[0].clientX;
              }}
              onTouchEnd={(e) => {
                const dx = e.changedTouches[0].clientX - touchStartX.current;
                if (dx > 40) prev();
                if (dx < -40) next();
              }}
            >
              <ul className="hidden items-stretch justify-center gap-4 lg:flex">
                {visible.map((i) => {
                  const review = REVIEWS[i];
                  const focused = i === index;
                  return (
                    <li
                      key={review.id}
                      className={[
                        "w-[32%] rounded-2xl border bg-white p-5 transition",
                        focused
                          ? "scale-[1.03] border-blue-100 shadow-[0_0_40px_rgba(37,99,235,0.16)]"
                          : "border-slate-100 opacity-80 shadow-sm",
                      ].join(" ")}
                    >
                      <ReviewBody review={review} clamp={false} />
                    </li>
                  );
                })}
              </ul>

              <div className="lg:hidden">
                <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-[0_0_32px_rgba(37,99,235,0.12)]">
                  <ReviewBody key={REVIEWS[index].id} review={REVIEWS[index]} clamp />
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={next}
              className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm hover:bg-slate-50 sm:inline-flex"
              aria-label="Next review"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-5 flex items-center justify-center gap-3 sm:hidden">
            <button
              type="button"
              onClick={prev}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white"
              aria-label="Previous review"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white"
              aria-label="Next review"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-5 flex justify-center gap-1" role="tablist" aria-label="Review slides">
            {REVIEWS.map((review, i) => (
              <button
                key={review.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Go to review ${i + 1}`}
                onClick={() => setIndex(i)}
                className="inline-flex h-11 w-11 items-center justify-center"
              >
                <span
                  className={[
                    "rounded-full transition",
                    i === index ? "h-3 w-6 bg-primary" : "h-3 w-3 bg-slate-300",
                  ].join(" ")}
                  aria-hidden
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ReviewBody({
  review,
  clamp = false,
}: {
  review: (typeof REVIEWS)[number];
  clamp?: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const long = review.text.length > 120;
  const preview = long ? `${review.text.slice(0, 110).trimEnd()}...` : review.text;
  const showFull = !clamp || !long || expanded;

  return (
    <>
      <div className="flex items-start gap-3">
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[13px] font-bold text-primary"
          aria-hidden
        >
          {review.initials}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-[15px] font-bold text-slate-900">{review.name}</p>
            <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary">
              Verified
            </span>
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <Stars />
            <span className="text-[12px] text-slate-400">{review.time}</span>
          </div>
        </div>
      </div>
      <p className="mt-3 text-[13.5px] leading-relaxed text-slate-600">
        {showFull ? review.text : preview}
      </p>
      {clamp && long ? (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-1 min-h-11 text-left text-[13px] font-semibold text-primary"
          aria-expanded={expanded}
        >
          {expanded ? "Read less" : "Read more"}
        </button>
      ) : null}
      <p className="mt-4 text-right text-[12px] font-semibold text-slate-400">Google</p>
    </>
  );
}
