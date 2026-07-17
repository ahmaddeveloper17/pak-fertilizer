import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger";
import { ProductCard, type PublicProduct } from "@/components/site/product-card";
import { HeadingUnderline } from "@/components/site/svg/heading-underline";

interface FeaturedSectionProps {
  products: PublicProduct[];
}

export function FeaturedSection({ products }: FeaturedSectionProps) {
  if (products.length === 0) return null;

  return (
    <section className="border-t border-hairline-soft bg-canvas">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <Reveal>
          <h2 className="font-display text-2xl font-semibold text-ink md:text-3xl">
            Featured Products
          </h2>
          <HeadingUnderline className="ml-0 w-40 text-brand" />
        </Reveal>
        <StaggerContainer className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {products.map((product) => (
            <StaggerItem key={product._id}>
              <ProductCard product={product} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
