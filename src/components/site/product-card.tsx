import Link from "next/link";
import Image from "next/image";
import { Sprout } from "lucide-react";
import { Badge } from "@/components/ui/badge";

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
      <article className="flex h-full flex-col overflow-hidden rounded-md border border-hairline-soft bg-canvas transition-all hover:border-brand/20 hover:shadow-sm">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-brand-warm">
          {product.images[0] ? (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              sizes="(max-width:768px) 50vw, 25vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-mute-soft">
              <Sprout className="size-12" />
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col gap-2 p-3">
          <div className="flex items-start justify-between gap-2">
            <h3 className="line-clamp-1 text-sm font-semibold text-ink-soft transition-colors group-hover:text-brand">
              {product.name}
            </h3>
            {product.inStock ? (
              <span className="shrink-0 rounded-full border border-brand px-2 py-0.5 text-[10px] font-medium text-brand">
                In stock
              </span>
            ) : (
              <span className="shrink-0 rounded-full border border-danger px-2 py-0.5 text-[10px] font-medium text-danger">
                Out of stock
              </span>
            )}
          </div>

          {product.composition && (
            <p className="line-clamp-1 text-xs text-body-muted">
              {product.composition}
            </p>
          )}

          <div className="mt-auto flex items-center gap-2">
            <span className="rounded-sm bg-brand-warm px-2 py-0.5 text-[10px] text-body">
              {product.category}
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
