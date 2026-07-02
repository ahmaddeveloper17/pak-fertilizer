import mongoose, { Schema, models, model, type InferSchemaType } from "mongoose";
import { PRODUCT_CATEGORIES } from "@/lib/constants";

export { PRODUCT_CATEGORIES };

const ProductSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    category: { type: String, enum: PRODUCT_CATEGORIES, required: true, index: true },
    composition: { type: String, trim: true }, // e.g. "N-P-K 20-20-20" or active ingredient
    npk: {
      n: { type: Number, default: null },
      p: { type: Number, default: null },
      k: { type: Number, default: null },
    },
    cropSuitability: { type: [String], default: [] },
    packagingSizes: { type: [String], default: [] },
    description: { type: String, trim: true },
    images: { type: [String], default: [] }, // ImageKit URLs
    price: { type: Number, default: null }, // optional — many agri sites hide price
    inStock: { type: Boolean, default: true },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export type Product = InferSchemaType<typeof ProductSchema> & { _id: mongoose.Types.ObjectId };

export default models.Product || model("Product", ProductSchema);
