"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const certificates = ["/certificate1.jpeg"];

export function CertificatesCarousel() {
  const [current, setCurrent] = useState(0);
  const [loaded, setLoaded] = useState(false);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % certificates.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + certificates.length) % certificates.length);
  }, []);

  useEffect(() => {
    if (certificates.length <= 1) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="relative bg-forest py-16 text-wheat">
      {/* Soil accent line */}
      <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-soil/40 via-amber to-soil/40" />
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <div className="mb-10 text-center">
          <h2 className="font-display text-2xl font-semibold">Our Certifications</h2>
          <p className="mt-2 text-wheat/70">
            Recognised for quality and compliance in the agri-input industry
          </p>
        </div>

        <div className="relative mx-auto max-w-lg">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-white/5">
            {certificates.map((src, i) => (
              <div
                key={src}
                className={`absolute inset-0 transition-opacity duration-500 ${
                  i === current ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
              >
                <Image
                  src={src}
                  alt={`Certificate ${i + 1}`}
                  fill
                  className={`object-contain p-4 transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
                  onLoad={() => setLoaded(true)}
                />
              </div>
            ))}
          </div>

          {certificates.length > 1 && (
            <>
              <button
                onClick={prev}
                className="absolute -left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-wheat text-forest shadow-lg transition-all hover:bg-wheat/90"
                aria-label="Previous certificate"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={next}
                className="absolute -right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-wheat text-forest shadow-lg transition-all hover:bg-wheat/90"
                aria-label="Next certificate"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              <div className="mt-6 flex justify-center gap-2">
                {certificates.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === current ? "w-8 bg-amber" : "w-2 bg-white/30 hover:bg-white/50"
                    }`}
                    aria-label={`Go to certificate ${i + 1}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
