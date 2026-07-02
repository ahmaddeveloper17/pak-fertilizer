import mongoose, { Schema, models, model, type InferSchemaType } from "mongoose";

const AdminSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    name: { type: String, default: "Admin" },
  },
  { timestamps: true }
);

export type Admin = InferSchemaType<typeof AdminSchema> & { _id: mongoose.Types.ObjectId };

export default models.Admin || model("Admin", AdminSchema);
