"use client";

import { useRef, useState, type DragEvent } from "react";
import Image from "next/image";
import { HeadingUnderlineLight } from "@/components/site/svg/heading-underline";

interface BeforeAfterProps {
  beforeImage?: string;
  afterImage?: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export function BeforeAfterSection({
  beforeImage = "/bg-2.jpg",
  afterImage = "/growth.jpg",
  beforeLabel = "Before",
  afterLabel = "After",
}: BeforeAfterProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [sliderPos, setSliderPos] = useState(50);
  const [dragging, setDragging] = useState(false);

  function updatePosition(clientX: number) {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSliderPos((x / rect.width) * 100);
  }

  function handleDrag(e: DragEvent) {
    e.preventDefault();
    updatePosition(e.clientX);
  }

  function handleMouseDown(e: React.MouseEvent) {
    setDragging(true);
    updatePosition(e.clientX);
  }

  function handleMouseMove(e: React.MouseEvent) {
    if (!dragging) return;
    updatePosition(e.clientX);
  }

  function handleMouseUp() {
    setDragging(false);
  }

  return (
    <section className="bg-brand-deep py-16">
      <div className="mx-auto max-w-5xl px-4 text-center md:px-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-white/70">
          See the Difference
        </span>
        <h2 className="mt-4 font-display text-2xl font-semibold text-white md:text-3xl">
          Real Results in the Field
        </h2>
        <HeadingUnderlineLight className="text-white/50" />
        <p className="mt-2 text-sm text-white/60">
          Drag the slider to compare fields using Pak Fertilizer products.
        </p>

        <div
          ref={containerRef}
          className="relative mx-auto mt-8 aspect-[16/9] w-full max-w-3xl cursor-ew-resize overflow-hidden rounded-md select-none"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onDragStart={(e) => e.preventDefault()}
        >
          <Image src={afterImage} alt={afterLabel} fill className="object-cover" priority />

          <div
            className="absolute inset-0 overflow-hidden"
            style={{ width: `${sliderPos}%` }}
          >
            <Image
              src={beforeImage}
              alt={beforeLabel}
              fill
              className="object-cover"
              style={{ objectPosition: "left" }}
            />
          </div>

          <div
            className="absolute inset-y-0 w-0.5 bg-white shadow-md"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="absolute top-1/2 left-1/2 flex size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-md">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-brand-deep">
                <path d="M4 2L8 6L4 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>

          <span className="absolute bottom-3 left-3 rounded bg-black/50 px-2 py-1 text-[11px] font-medium text-white backdrop-blur">
            {beforeLabel}
          </span>
          <span className="absolute bottom-3 right-3 rounded bg-black/50 px-2 py-1 text-[11px] font-medium text-white backdrop-blur">
            {afterLabel}
          </span>
        </div>
      </div>
    </section>
  );
}
