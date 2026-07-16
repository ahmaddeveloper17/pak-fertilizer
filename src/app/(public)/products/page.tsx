import { Suspense } from "react";
import { Sprout } from "lucide-react";
import { connectDB } from "@/lib/mongodb";
import ProductModel from "@/models/Product";
import { ProductsBrowser } from "@/components/site/products-browser";
import type { PublicProduct } from "@/components/site/product-card";
import { Reveal } from "@/components/animations/reveal";

async function getAllProducts(): Promise<PublicProduct[]> {
  await connectDB();
  const products = await ProductModel.find().sort({ createdAt: -1 }).lean();
  return products.map((p) => ({
    _id: p._id.toString(),
    name: p.name,
    slug: p.slug,
    category: p.category,
    composition: p.composition,
    npk: p.npk,
    images: p.images ?? [],
    inStock: p.inStock,
    cropSuitability: p.cropSuitability,
  }));
}

const LEDGER = [
  { code: "FE", label: "Fertilizer", icon: Sprout },
  { code: "IN", label: "Insecticide", icon: Sprout },
  { code: "FU", label: "Fungicide", icon: Sprout },
  { code: "HE", label: "Herbicide", icon: Sprout },
  { code: "GR", label: "Granules", icon: Sprout },
];

export default async function ProductsPage() {
  const products = await getAllProducts();

  return (
    <section>
      {/* Hero */}
      <Reveal>
        <section className="bg-brand-deep py-16 text-white">
          <div className="mx-auto max-w-3xl px-4 py-8 text-center md:px-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-white/70">
              Catalogue &mdash; 2026 Season
            </span>

            <h1 className="mt-5 font-display text-4xl font-semibold md:text-5xl">
              Crop inputs, bred for Punjab&apos;s fields.
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-white/70">
              Fertilizers, insecticides, fungicides, herbicides and granules &mdash;
              sourced and stocked for Rabi wheat, Kharif cotton and orchard
              cycles across the province.
            </p>
          </div>
        </section>
      </Reveal>

      {/* Ledger + Products */}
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
    </section>
  );
}
