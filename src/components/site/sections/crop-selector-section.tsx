"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger";
import { HeadingUnderline } from "@/components/site/svg/heading-underline";

interface CropData {
  crop: string;
  desc: string;
  products: string[];
  image: string;
}

const crops: CropData[] = [
  {
    crop: "Wheat",
    desc: "High-yield NPK blends for Rabi wheat cycles across south Punjab.",
    products: ["Nitrophos", "DAP", "Potash", "Zinc Sulphate"],
    image: "/growth.jpg",
  },
  {
    crop: "Cotton",
    desc: "Specialized insecticide and fertilizer packs for Kharif cotton.",
    products: ["Urea", "SOP", "Cotton Special", "Insecticide Pack"],
    image: "/spraying.jpg",
  },
  {
    crop: "Sugarcane",
    desc: "Custom soil nutrition programs for sugarcane belt districts.",
    products: ["Sugarcane Mix", "Ammonium Sulphate", "Bio-Fertilizer"],
    image: "/fungiside.jpg",
  },
  {
    crop: "Rice",
    desc: "Basmati and IRRI-focused formulas for rice-growing zones.",
    products: ["Rice Special", "DAP", "Potash", "Micronutrient Mix"],
    image: "/happy-farmer.jpg",
  },
  {
    crop: "Mango",
    desc: "Fruiting-stage nutrition and pest control for mango orchards.",
    products: ["Mango Special", "Potassium Nitrate", "Fruit Booster"],
    image: "/bg-2.jpg",
  },
  {
    crop: "Vegetables",
    desc: "Balanced micronutrient mixes for tomato, chili, and potato.",
    products: ["Veggie Mix", "Calcium Nitrate", "Foliar Feed"],
    image: "/npk.webp",
  },
];

export function CropSelectorSection() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section className="bg-brand-warm/30 py-16">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Recommended Products
          </span>
          <h2 className="mt-4 font-display text-2xl font-semibold text-ink md:text-3xl">
            Pick a Crop, See What Works
          </h2>
          <HeadingUnderline className="text-brand" />
          <p className="mt-2 text-sm text-body-muted">
            Tap any crop to see our recommended products.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
          {crops.map((item) => {
            const isActive = active === item.crop;
            return (
              <motion.button
                key={item.crop}
                onClick={() => setActive(isActive ? null : item.crop)}
                className={`relative flex flex-col items-center gap-2 rounded-md border p-4 text-center transition-all ${
                  isActive
                    ? "border-brand bg-brand text-white shadow-lg"
                    : "border-hairline-soft bg-canvas text-body-muted hover:border-brand/30 hover:shadow-sm"
                }`}
                whileTap={{ scale: 0.95 }}
                layout
              >
                <div
                  className={`flex size-12 items-center justify-center rounded-full ${
                    isActive ? "bg-white/20" : "bg-brand-warm"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.crop}
                    width={32}
                    height={32}
                    className="rounded-full object-cover"
                  />
                </div>
                <span className="text-xs font-semibold">{item.crop}</span>
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {active && (
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="mt-8 overflow-hidden rounded-md border border-hairline-soft bg-canvas"
            >
              {crops
                .filter((c) => c.crop === active)
                .map((item) => (
                  <div key={item.crop} className="grid gap-6 p-6 md:grid-cols-2">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-md">
                      <Image
                        src={item.image}
                        alt={item.crop}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-ink-soft">
                        {item.crop}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-body-muted">
                        {item.desc}
                      </p>
                      <div className="mt-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-brand">
                          Recommended Products
                        </p>
                        <StaggerContainer className="mt-3 space-y-2">
                          {item.products.map((product) => (
                            <StaggerItem key={product}>
                              <div className="flex items-center gap-3 rounded-md border border-hairline-soft bg-brand-warm/50 px-4 py-2.5">
                                <div className="size-2 rounded-full bg-brand" />
                                <span className="text-sm font-medium text-body">
                                  {product}
                                </span>
                              </div>
                            </StaggerItem>
                          ))}
                        </StaggerContainer>
                      </div>
                    </div>
                  </div>
                ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
