import mongoose, { Schema, models, model, type InferSchemaType } from "mongoose";

const LeadSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, trim: true },
    phone: { type: String, trim: true },
    message: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

export type Lead = InferSchemaType<typeof LeadSchema> & { _id: mongoose.Types.ObjectId };

export default models.Lead || model("Lead", LeadSchema);
