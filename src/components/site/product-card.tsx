import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Sprout } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { NutrientRing } from "@/components/site/nutrient-ring";

export type PublicProduct = {
  _id: string;
  name: string;
  slug: string;
  category: string;
  composition?: string;
  npk?: { n?: number | null; p?: number | null; k?: number | null };
  images: string[];
  inStock: boolean;
  cropSuitability?: string[];
};

export function ProductCard({ product }: { product: PublicProduct }) {
  return (
    <Link href={`/products/${product.slug}`} className="group block h-full">
      <article className="overflow-hidden rounded-3xl border border-[#14140F]/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-xl">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-[#F8F8F5]">
          {product.images[0] ? (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              sizes="(max-width:768px) 50vw, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-[#14140F]/30">
              <Sprout className="size-12" />
            </div>
          )}

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

          {/* Category */}
          <Badge className="absolute left-3 top-3 rounded-full bg-white/90 text-[#14140F] backdrop-blur">
            {product.category}
          </Badge>

          {/* Stock */}
          {!product.inStock && (
            <Badge
              variant="destructive"
              className="absolute right-3 top-3 rounded-full"
            >
              Out of Stock
            </Badge>
          )}

          {/* Hover Arrow */}
          <div className="absolute bottom-3 right-3 flex h-10 w-10 translate-y-3 items-center justify-center rounded-full bg-white/90 opacity-0 shadow-lg backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="h-5 w-5" />
          </div>
        </div>

        {/* Content */}
        <div className="flex items-center justify-between p-4">
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-base font-semibold text-[#14140F] transition-colors group-hover:text-primary">
              {product.name}
            </h3>

            {product.composition && (
              <p className="mt-1 line-clamp-1 text-sm text-[#6B6A63]">
                {product.composition}
              </p>
            )}
          </div>

          {product.npk && (product.npk.n || product.npk.p || product.npk.k) && (
            <div className="ml-4 flex shrink-0 gap-2">
              {[
                {
                  label: "N",
                  value: product.npk.n,
                  color: "bg-emerald-50 text-emerald-700 border-emerald-200",
                },
                {
                  label: "P",
                  value: product.npk.p,
                  color: "bg-amber-50 text-amber-700 border-amber-200",
                },
                {
                  label: "K",
                  value: product.npk.k,
                  color: "bg-violet-50 text-violet-700 border-violet-200",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className={`flex h-8 w-8 flex-col items-center justify-center rounded-xl border transition-all duration-300 group-hover:scale-105 ${item.color}`}
                >
                  <span className="text-[9px] font-semibold uppercase leading-none">
                    {item.label}
                  </span>
                  <span className="mt-0.5 text-sm font-bold leading-none">
                    {item.value ?? "-"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </article>
    </Link>
  );
}
