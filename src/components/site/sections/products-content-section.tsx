import { Suspense } from "react";
import { Sprout } from "lucide-react";
import { ProductsBrowser } from "@/components/site/products-browser";
import type { PublicProduct } from "@/components/site/product-card";
import { Reveal } from "@/components/animations/reveal";

const LEDGER = [
  { code: "FE", label: "Fertilizer", icon: Sprout },
  { code: "IN", label: "Insecticide", icon: Sprout },
  { code: "FU", label: "Fungicide", icon: Sprout },
  { code: "HE", label: "Herbicide", icon: Sprout },
  { code: "GR", label: "Granules", icon: Sprout },
];

interface ProductsContentSectionProps {
  products: PublicProduct[];
}

export function ProductsContentSection({ products }: ProductsContentSectionProps) {
  return (
    <section className="bg-canvas">
      <div className="mx-auto max-w-7xl px-4 py-14 md:px-6">
        <Reveal>
          <div className="mb-10">
            <div className="mx-auto max-w-md rounded-md border border-hairline-soft bg-canvas">
              <div className="flex items-center justify-between border-b border-hairline-soft px-5 py-3">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-body-muted">
                  Index
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-body-muted">
                  {LEDGER.length.toString().padStart(2, "0")} lines
                </span>
              </div>
              <ul>
                {LEDGER.map(({ code, label, icon: Icon }, i) => (
                  <li
                    key={code}
                    className={`flex items-center gap-4 px-5 py-3.5 ${
                      i !== LEDGER.length - 1 ? "border-b border-hairline-soft" : ""
                    }`}
                  >
                    <span className="w-6 text-xs font-bold text-brand">
                      {code}
                    </span>
                    <Icon className="h-4 w-4 shrink-0 text-body-muted" strokeWidth={1.75} />
                    <span className="text-[15px] text-body">{label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <Suspense>
          <ProductsBrowser products={products} />
        </Suspense>
      </div>
    </section>
  );
}
