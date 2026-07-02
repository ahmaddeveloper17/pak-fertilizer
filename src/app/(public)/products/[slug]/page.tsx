import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Package, Sprout, CheckCircle2, XCircle } from "lucide-react";
import { connectDB } from "@/lib/mongodb";
import ProductModel from "@/models/Product";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { NutrientRing } from "@/components/site/nutrient-ring";

export const dynamic = "force-dynamic";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  await connectDB();
  const product = await ProductModel.findOne({ slug }).lean();
  if (!product) notFound();

  const whatsappMessage = encodeURIComponent(
    `Hi, I'm interested in ${product.name}. Can you share availability and pricing?`
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
      <div className="grid gap-10 md:grid-cols-2">
        {/* Gallery */}
        <div className="grid gap-3">
          <div className="relative aspect-square overflow-hidden rounded-xl border bg-wheat-dim">
            {product.images?.[0] ? (
              <Image src={product.images[0]} alt={product.name} fill className="object-cover" priority />
            ) : (
              <div className="flex h-full items-center justify-center text-soil/40">
                <Sprout className="size-16" />
              </div>
            )}
          </div>
          {product.images && product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {product.images.slice(1).map((img: string) => (
                <div key={img} className="relative aspect-square overflow-hidden rounded-md border">
                  <Image src={img} alt={product.name} fill className="object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <Badge variant="secondary">{product.category}</Badge>
          <h1 className="mt-3 font-display text-3xl font-semibold">{product.name}</h1>
          {product.composition && (
            <p className="mt-2 font-mono text-sm text-muted-foreground">{product.composition}</p>
          )}

          <div className="mt-4 flex items-center gap-2">
            {product.inStock ? (
              <>
                <CheckCircle2 className="size-4 text-leaf" />
                <span className="text-sm font-medium text-leaf">In stock</span>
              </>
            ) : (
              <>
                <XCircle className="size-4 text-destructive" />
                <span className="text-sm font-medium text-destructive">Out of stock</span>
              </>
            )}
          </div>

          {product.description && (
            <p className="mt-5 leading-relaxed text-foreground/80">{product.description}</p>
          )}

          {(product.npk?.n || product.npk?.p || product.npk?.k) && (
            <div className="mt-6 flex items-center gap-4 rounded-xl border bg-card p-4">
              <NutrientRing n={product.npk?.n} p={product.npk?.p} k={product.npk?.k} size={64} />
              <div className="grid gap-1 text-sm">
                <p className="font-medium">NPK composition</p>
                <div className="flex gap-4 font-mono text-xs text-muted-foreground">
                  <span>N: {product.npk?.n ?? "–"}%</span>
                  <span>P: {product.npk?.p ?? "–"}%</span>
                  <span>K: {product.npk?.k ?? "–"}%</span>
                </div>
              </div>
            </div>
          )}

          {product.cropSuitability && product.cropSuitability.length > 0 && (
            <div className="mt-6">
              <p className="mb-2 text-sm font-medium">Suitable for</p>
              <div className="flex flex-wrap gap-1.5">
                {product.cropSuitability.map((crop: string) => (
                  <Badge key={crop} variant="outline">
                    {crop}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {product.packagingSizes && product.packagingSizes.length > 0 && (
            <div className="mt-5">
              <p className="mb-2 flex items-center gap-1.5 text-sm font-medium">
                <Package className="size-4" /> Packaging sizes
              </p>
              <div className="flex flex-wrap gap-1.5">
                {product.packagingSizes.map((size: string) => (
                  <Badge key={size} variant="outline">
                    {size}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {product.price && (
            <p className="mt-6 font-display text-2xl font-semibold">
              Rs {product.price.toLocaleString()}
            </p>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="accent" size="lg">
              <Link href={`https://wa.me/923000000000?text=${whatsappMessage}`} target="_blank">
                <MessageCircle className="size-4" /> Ask on WhatsApp
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
