"use client";

import { useState } from "react";
import { HeadingUnderline } from "@/components/site/svg/heading-underline";

interface CompareProduct {
  name: string;
  category: string;
  npk?: string;
  composition?: string;
  crops: string[];
  features: string[];
}

const products: CompareProduct[] = [
  {
    name: "Nitrophos",
    category: "Fertilizer",
    npk: "23-23-0",
    composition: "Nitrogen + Phosphorus",
    crops: ["Wheat", "Cotton", "Sugarcane"],
    features: ["Quick release", "High phosphorus", "Granular form"],
  },
  {
    name: "DAP",
    category: "Fertilizer",
    npk: "18-46-0",
    composition: "Diammonium Phosphate",
    crops: ["Wheat", "Cotton", "Rice"],
    features: ["High phosphorus", "Water soluble", "Root booster"],
  },
  {
    name: "Potash",
    category: "Fertilizer",
    npk: "0-0-60",
    composition: "Potassium Chloride",
    crops: ["Cotton", "Sugarcane", "Mango"],
    features: ["Fruit quality", "Drought tolerance", "Disease resistance"],
  },
  {
    name: "Urea",
    category: "Fertilizer",
    npk: "46-0-0",
    composition: "Nitrogen",
    crops: ["Wheat", "Rice", "Vegetables"],
    features: ["High nitrogen", "Fast acting", "Versatile"],
  },
  {
    name: "SOP",
    category: "Fertilizer",
    npk: "0-0-50",
    composition: "Sulphate of Potash",
    crops: ["Cotton", "Mango", "Vegetables"],
    features: ["Chloride-free", "Quality yield", "Sulphur source"],
  },
];

export function ProductComparisonSection() {
  const [selected, setSelected] = useState<string[]>([products[0].name, products[1].name]);

  function toggle(name: string) {
    setSelected((prev) => {
      if (prev.includes(name)) return prev.filter((n) => n !== name);
      if (prev.length >= 3) return prev;
      return [...prev, name];
    });
  }

  const compareList = products.filter((p) => selected.includes(p.name));

  return (
    <section className="border-t border-hairline-soft bg-canvas py-16">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Compare Products
          </span>
          <h2 className="mt-4 font-display text-2xl font-semibold text-ink md:text-3xl">
            Side by Side
          </h2>
          <HeadingUnderline className="text-brand" />
          <p className="mt-2 text-sm text-body-muted">
            Select 2-3 products to compare their specifications.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {products.map((p) => {
            const isOn = selected.includes(p.name);
            return (
              <button
                key={p.name}
                onClick={() => toggle(p.name)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  isOn
                    ? "bg-brand text-white shadow-md"
                    : "border border-hairline-soft bg-canvas text-body-muted hover:border-brand/30"
                }`}
              >
                {p.name}
              </button>
            );
          })}
        </div>

        {compareList.length > 0 && (
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[500px] border-collapse text-left text-sm">
              <thead>
                <tr>
                  <th className="border-b border-hairline-soft p-3 text-xs font-semibold uppercase tracking-[0.1em] text-body-muted">
                    Attribute
                  </th>
                  {compareList.map((p) => (
                    <th
                      key={p.name}
                      className="border-b border-hairline-soft p-3 text-sm font-semibold text-ink-soft"
                    >
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border-b border-hairline-soft p-3 text-xs text-body-muted">
                    Category
                  </td>
                  {compareList.map((p) => (
                    <td key={p.name} className="border-b border-hairline-soft p-3 font-medium text-body">
                      {p.category}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="border-b border-hairline-soft p-3 text-xs text-body-muted">
                    NPK
                  </td>
                  {compareList.map((p) => (
                    <td key={p.name} className="border-b border-hairline-soft p-3 font-mono font-medium text-brand">
                      {p.npk}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="border-b border-hairline-soft p-3 text-xs text-body-muted">
                    Composition
                  </td>
                  {compareList.map((p) => (
                    <td key={p.name} className="border-b border-hairline-soft p-3 text-body">
                      {p.composition}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="border-b border-hairline-soft p-3 text-xs text-body-muted">
                    Suitable Crops
                  </td>
                  {compareList.map((p) => (
                    <td key={p.name} className="border-b border-hairline-soft p-3">
                      <div className="flex flex-wrap gap-1">
                        {p.crops.map((crop) => (
                          <span
                            key={crop}
                            className="rounded-sm bg-brand-warm px-2 py-0.5 text-[10px] text-body"
                          >
                            {crop}
                          </span>
                        ))}
                      </div>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 text-xs text-body-muted">Features</td>
                  {compareList.map((p) => (
                    <td key={p.name} className="p-3">
                      <ul className="space-y-1">
                        {p.features.map((f) => (
                          <li key={f} className="flex items-center gap-2 text-xs text-body-muted">
                            <span className="size-1.5 rounded-full bg-brand-yellow" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
