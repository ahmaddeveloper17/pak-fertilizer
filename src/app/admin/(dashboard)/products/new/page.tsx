import { ProductForm } from "@/components/admin/product-form";

export default function NewProductPage() {
  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-2xl font-display font-semibold text-ink">Add product</h1>
        <p className="text-sm text-muted-foreground">Create a new product listing</p>
      </div>
      <ProductForm />
    </div>
  );
}
