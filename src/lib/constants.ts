export const PRODUCT_CATEGORIES = [
  "Fertilizer",
  "Insecticide",
  "Fungicide",
  "Herbicide",
  "Granules",
] as const;

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];
