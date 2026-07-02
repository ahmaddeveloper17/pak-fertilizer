import { Suspense } from "react";
import { Sprout, Bug, Droplet, Scissors, Package } from "lucide-react";
import { connectDB } from "@/lib/mongodb";
import ProductModel from "@/models/Product";
import { ProductsBrowser } from "@/components/site/products-browser";
import type { PublicProduct } from "@/components/site/product-card";

export const dynamic = "force-dynamic";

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

// Warehouse-style index: two-letter codes the way agri-input stock
// sheets actually tag categories, rather than decorative pill badges.
const LEDGER = [
  { code: "FE", label: "Fertilizer", icon: Sprout },
  { code: "IN", label: "Insecticide", icon: Bug },
  { code: "FU", label: "Fungicide", icon: Droplet },
  { code: "HE", label: "Herbicide", icon: Scissors },
  { code: "GR", label: "Granules", icon: Package },
];

export default async function ProductsPage() {
  const products = await getAllProducts();

  return (
    <section className="bg-[#F3EFE2]">
      {/* Hero */}
      <div className="relative overflow-hidden border-b border-[#201C13]/10">
        {/* Furrow-line ground texture */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(180deg, #201C13 0px, #201C13 1px, transparent 1px, transparent 34px)",
          }}
        />

        {/* Stamp accent */}
        <div
          aria-hidden
          className="absolute -right-4 top-10 hidden h-24 w-24 rotate-6 items-center justify-center rounded-full border border-dashed border-[#A8462E]/40 md:flex"
        >
          <span className="rotate-[-6deg] text-center font-mono text-[9px] uppercase leading-tight tracking-[0.15em] text-[#A8462E]/70">
            Field
            <br />
            Tested
          </span>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.3fr_1fr] md:items-end">
            {/* Copy column */}
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.25em] text-[#3F5B34]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#3F5B34]" />
                Catalogue — 2026 Season
              </span>

              <h1 className="mt-6 font-display text-5xl leading-[0.95] tracking-tight text-[#201C13] sm:text-6xl md:text-7xl">
                Crop inputs,
                <br />
                bred for Punjab&apos;s fields.
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-[#5C5847]">
                Fertilizers, insecticides, fungicides, herbicides and granules —
                sourced and stocked for Rabi wheat, Kharif cotton and orchard
                cycles across the province.
              </p>
            </div>

            {/* Ledger index, replaces the pill-badge row */}
            <div className="border border-[#201C13]/15 bg-[#FAF8F0]">
              <div className="flex items-center justify-between border-b border-[#201C13]/15 px-5 py-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8A8672]">
                  Index
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8A8672]">
                  {LEDGER.length.toString().padStart(2, "0")} lines
                </span>
              </div>
              <ul>
                {LEDGER.map(({ code, label, icon: Icon }, i) => (
                  <li
                    key={code}
                    className={`flex items-center gap-4 px-5 py-3.5 ${
                      i !== LEDGER.length - 1
                        ? "border-b border-[#201C13]/10"
                        : ""
                    }`}
                  >
                    <span className="w-6 font-mono text-xs font-semibold text-[#C08A2E]">
                      {code}
                    </span>
                    <Icon
                      className="h-4 w-4 shrink-0 text-[#3F5B34]"
                      strokeWidth={1.75}
                    />
                    <span className="text-[15px] text-[#201C13]">{label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Products */}
      <div className="mx-auto max-w-7xl px-4 py-14 md:px-6">
        <Suspense>
          <ProductsBrowser products={products} />
        </Suspense>
      </div>
    </section>
  );
}
