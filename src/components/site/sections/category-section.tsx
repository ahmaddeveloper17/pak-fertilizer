import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/lib/constants";
import { TiltCard } from "@/components/animations/tilt-card";
import { HeadingUnderline } from "@/components/site/svg/heading-underline";

export function CategorySection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl font-semibold text-ink md:text-3xl">
          Shop by Category
        </h2>
        <HeadingUnderline className="ml-0 w-40 text-brand" />
        <Link
          href="/products"
          className="flex items-center gap-1 text-sm font-semibold text-brand transition-colors hover:text-brand-hover"
        >
          View all <ArrowRight className="size-4" />
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
        {PRODUCT_CATEGORIES.map((category) => (
          <TiltCard key={category}>
            <Link
              href={`/products?category=${encodeURIComponent(category)}`}
              className="group relative block rounded-md border border-hairline-soft bg-canvas p-5 text-center transition-all hover:border-brand/30 hover:shadow-lg hover:-translate-y-1"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-md bg-brand-warm transition-all duration-300 group-hover:bg-brand/10 group-hover:scale-110">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-6 w-6 text-body-muted transition-colors duration-300 group-hover:text-brand"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 3C12 3 7 8 7 13C7 15.761 9.239 18 12 18C14.761 18 17 15.761 17 13C17 8 12 3 12 3Z" />
                  <path d="M12 22V18" />
                  <path d="M11 4L9 6" />
                  <path d="M13 4L15 6" />
                  <path d="M13 7L15 9" />
                  <path d="M11 7L9 9" />
                  <path d="M12 15L12 13" />
                </svg>
              </div>
              <h3 className="mt-4 text-sm font-semibold text-ink-soft">
                {category}
              </h3>
              <div className="mt-1 overflow-hidden">
                <p className="text-xs text-body-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:opacity-0">
                  Explore collection
                </p>
                <p className="mt-1 text-xs font-medium text-brand translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  Browse all &rarr;
                </p>
              </div>
            </Link>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}
