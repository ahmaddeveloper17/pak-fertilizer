"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { X, Loader2, Upload } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PRODUCT_CATEGORIES } from "@/lib/constants";
import { uploadToImageKit } from "@/lib/imagekit-client";

const productSchema = z.object({
  name: z.string().min(2, "Name is required"),
  slug: z
    .string()
    .min(2, "Slug is required")
    .regex(/^[a-z0-9-]+$/, "Use lowercase letters, numbers and hyphens only"),
  category: z.enum(PRODUCT_CATEGORIES),
  composition: z.string().optional(),
  npkN: z.string().optional(),
  npkP: z.string().optional(),
  npkK: z.string().optional(),
  description: z.string().optional(),
  price: z.string().optional(),
  inStock: z.boolean(),
  featured: z.boolean(),
});

type ProductFormValues = z.infer<typeof productSchema>;

export type ProductFormInitialValues = Partial<ProductFormValues> & {
  _id?: string;
  images?: string[];
  cropSuitability?: string[];
  packagingSizes?: string[];
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function ProductForm({ initial }: { initial?: ProductFormInitialValues }) {
  const router = useRouter();
  const isEditing = !!initial?._id;

  const [images, setImages] = useState<string[]>(initial?.images ?? []);
  const [uploading, setUploading] = useState(false);
  const [cropSuitability, setCropSuitability] = useState<string[]>(initial?.cropSuitability ?? []);
  const [cropInput, setCropInput] = useState("");
  const [packagingSizes, setPackagingSizes] = useState<string[]>(initial?.packagingSizes ?? []);
  const [packagingInput, setPackagingInput] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [slugTouched, setSlugTouched] = useState(isEditing);

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: initial?.name ?? "",
      slug: initial?.slug ?? "",
      category: initial?.category ?? "Fertilizer",
      composition: initial?.composition ?? "",
      npkN: initial?.npkN ?? "",
      npkP: initial?.npkP ?? "",
      npkK: initial?.npkK ?? "",
      description: initial?.description ?? "",
      price: initial?.price ?? "",
      inStock: initial?.inStock ?? true,
      featured: initial?.featured ?? false,
    },
  });

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setUploading(true);
    try {
      const uploads = await Promise.all(Array.from(files).map(uploadToImageKit));
      setImages((prev) => [...prev, ...uploads.map((u) => u.url)]);
    } catch {
      toast.error("Image upload failed. Check your ImageKit keys in .env.local.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  function addTag(kind: "crop" | "packaging") {
    if (kind === "crop") {
      const value = cropInput.trim();
      if (value && !cropSuitability.includes(value)) setCropSuitability((p) => [...p, value]);
      setCropInput("");
    } else {
      const value = packagingInput.trim();
      if (value && !packagingSizes.includes(value)) setPackagingSizes((p) => [...p, value]);
      setPackagingInput("");
    }
  }

  async function onSubmit(values: ProductFormValues) {
    setSubmitting(true);
    const payload = {
      name: values.name,
      slug: values.slug,
      category: values.category,
      composition: values.composition || undefined,
      npk: {
        n: values.npkN ? Number(values.npkN) : null,
        p: values.npkP ? Number(values.npkP) : null,
        k: values.npkK ? Number(values.npkK) : null,
      },
      description: values.description || undefined,
      price: values.price ? Number(values.price) : null,
      inStock: values.inStock,
      featured: values.featured,
      images,
      cropSuitability,
      packagingSizes,
    };

    try {
      const res = await fetch(
        isEditing ? `/api/products/${initial!._id}` : "/api/products",
        {
          method: isEditing ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong");
      }
      toast.success(isEditing ? "Product updated" : "Product created");
      router.push("/admin/products");
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save product");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-6 lg:grid-cols-3">
        <div className="grid gap-6 lg:col-span-2">
          <Card className="border-ink/10 shadow-sm">
            <CardHeader className="border-b border-ink/10 bg-forest/5 px-5 py-4">
              <CardTitle className="text-base text-forest">Basic details</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 p-5">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Product name</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g. Pak Fertilizer NPK 20-20-20"
                        {...field}
                        onChange={(e) => {
                          field.onChange(e);
                          if (!slugTouched) form.setValue("slug", slugify(e.target.value));
                        }}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="slug"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Slug (URL)</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="pak-fertilizer-npk-20-20-20"
                        {...field}
                        onChange={(e) => {
                          setSlugTouched(true);
                          field.onChange(e);
                        }}
                      />
                    </FormControl>
                    <FormDescription>Shown as /products/your-slug</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <FormControl>
                        <SelectTrigger className="w-full">
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {PRODUCT_CATEGORIES.map((c) => (
                          <SelectItem key={c} value={c}>
                            {c}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea rows={4} placeholder="Short product description" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <Card className="border-ink/10 shadow-sm">
            <CardHeader className="border-b border-ink/10 bg-forest/5 px-5 py-4">
              <CardTitle className="text-base text-forest">Composition &amp; NPK</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 p-5">
              <FormField
                control={form.control}
                name="composition"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Composition / active ingredient</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. Balanced NPK fertilizer" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <FormField
                  control={form.control}
                  name="npkN"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>N (%)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="20" {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="npkP"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>P (%)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="20" {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="npkK"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>K (%)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="20" {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />
              </div>
              <p className="text-xs text-muted-foreground -mt-1">
                Powers the nutrient-ring badge shown on the product card.
              </p>
            </CardContent>
          </Card>

          <Card className="border-ink/10 shadow-sm">
            <CardHeader className="border-b border-ink/10 bg-forest/5 px-5 py-4">
              <CardTitle className="text-base text-forest">Crop suitability &amp; packaging</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 p-5">
              <div className="grid gap-2">
                <Label>Crop suitability</Label>
                <div className="flex gap-2">
                  <Input
                    placeholder="e.g. Wheat"
                    value={cropInput}
                    onChange={(e) => setCropInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addTag("crop");
                      }
                    }}
                  />
                  <Button type="button" variant="outline" onClick={() => addTag("crop")}>
                    Add
                  </Button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cropSuitability.map((tag) => (
                    <Badge key={tag} variant="secondary" className="gap-1">
                      {tag}
                      <button
                        type="button"
                        onClick={() => setCropSuitability((p) => p.filter((t) => t !== tag))}
                      >
                        <X className="size-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="grid gap-2">
                <Label>Packaging sizes</Label>
                <div className="flex gap-2">
                  <Input
                    placeholder="e.g. 50kg bag"
                    value={packagingInput}
                    onChange={(e) => setPackagingInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addTag("packaging");
                      }
                    }}
                  />
                  <Button type="button" variant="outline" onClick={() => addTag("packaging")}>
                    Add
                  </Button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {packagingSizes.map((tag) => (
                    <Badge key={tag} variant="secondary" className="gap-1">
                      {tag}
                      <button
                        type="button"
                        onClick={() => setPackagingSizes((p) => p.filter((t) => t !== tag))}
                      >
                        <X className="size-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6">
          <Card className="border-ink/10 shadow-sm">
            <CardHeader className="border-b border-ink/10 bg-forest/5 px-5 py-4">
              <CardTitle className="text-base text-forest">Images</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 p-5">
              <div className="grid grid-cols-3 gap-2">
                {images.map((url) => (
                  <div key={url} className="relative aspect-square overflow-hidden rounded-md border">
                    <Image src={url} alt="Product" fill className="object-cover" />
                    <button
                      type="button"
                      onClick={() => setImages((p) => p.filter((u) => u !== url))}
                      className="absolute top-1 right-1 rounded-full bg-black/60 p-1 text-white"
                    >
                      <X className="size-3" />
                    </button>
                  </div>
                ))}
              </div>
              <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-md border border-dashed p-4 text-sm text-muted-foreground hover:bg-secondary/50">
                {uploading ? (
                  <Loader2 className="size-5 animate-spin" />
                ) : (
                  <Upload className="size-5" />
                )}
                {uploading ? "Uploading..." : "Upload image(s)"}
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  disabled={uploading}
                  onChange={handleFileChange}
                />
              </label>
            </CardContent>
          </Card>

          <Card className="border-ink/10 shadow-sm">
            <CardHeader className="border-b border-ink/10 bg-forest/5 px-5 py-4">
              <CardTitle className="text-base text-forest">Pricing &amp; status</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 p-5">
              <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Price (optional, PKR)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="Leave blank to hide price" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="inStock"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-md border p-3">
                    <FormLabel className="mb-0">In stock</FormLabel>
                    <FormControl>
                      <Switch checked={field.value} onCheckedChange={field.onChange} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="featured"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-md border p-3">
                    <FormLabel className="mb-0">Featured on homepage</FormLabel>
                    <FormControl>
                      <Switch checked={field.value} onCheckedChange={field.onChange} />
                    </FormControl>
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <Button type="submit" variant="accent" size="lg" disabled={submitting}>
            {submitting && <Loader2 className="size-4 animate-spin" />}
            {isEditing ? "Save changes" : "Create product"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
