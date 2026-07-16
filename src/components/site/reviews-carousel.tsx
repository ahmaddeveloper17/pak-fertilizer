"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const reviews = [
  {
    name: "Muhammad Ali",
    location: "Multan",
    text: "Pak Fertilizer has been our trusted supplier for three seasons. Their fertilizer blends are tailored perfectly for our cotton and wheat crops. The yields speak for themselves.",
    rating: 5,
  },
  {
    name: "Sardar Ahmed Khan",
    location: "Bahawalpur",
    text: "The crop protection range is excellent. Their team recommended the right insecticide for our mango orchard and the results were outstanding. Highly recommended.",
    rating: 5,
  },
  {
    name: "Rao Imran",
    location: "Rahim Yar Khan",
    text: "We switched to Pak Fertilizer last year and haven't looked back. The NPK formulations are consistent and the delivery is always on time.",
    rating: 5,
  },
  {
    name: "Chaudhry Aslam",
    location: "Sahiwal",
    text: "Their technical support is what sets them apart. They visited our farm, tested the soil, and customized a fertilizer plan that improved our sugarcane yield by 30%.",
    rating: 4,
  },
];

export function ReviewsCarousel() {
  const [current, setCurrent] = useState(0);

  function next() {
    setCurrent((c) => (c + 1) % reviews.length);
  }

  function prev() {
    setCurrent((c) => (c - 1 + reviews.length) % reviews.length);
  }

  const r = reviews[current];

  return (
    <div className="relative">
      <div className="min-h-[200px]">
        <div className="flex items-center gap-1 mb-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`size-4 ${i < r.rating ? "text-brand-yellow fill-brand-yellow" : "text-hairline"}`}
            />
          ))}
        </div>
        <blockquote className="text-[15px] leading-relaxed text-body">
          &ldquo;{r.text}&rdquo;
        </blockquote>
        <div className="mt-4">
          <p className="text-sm font-semibold text-ink-soft">{r.name}</p>
          <p className="text-xs text-body-muted">{r.location}</p>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-3">
        <button
          onClick={prev}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline-soft transition-colors hover:bg-brand-warm"
          aria-label="Previous review"
        >
          <ChevronLeft className="size-4 text-body" />
        </button>
        <div className="flex gap-1.5">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all ${
                i === current ? "w-6 bg-brand" : "w-2 bg-hairline-soft"
              }`}
              aria-label={`Go to review ${i + 1}`}
            />
          ))}
        </div>
        <button
          onClick={next}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline-soft transition-colors hover:bg-brand-warm"
          aria-label="Next review"
        >
          <ChevronRight className="size-4 text-body" />
        </button>
      </div>
    </div>
  );
}
