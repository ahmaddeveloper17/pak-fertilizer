/**
 * Run with: node scripts/seed-admin.mjs
 * Creates (or updates) the single admin user from env vars:
 *   MONGODB_URI, SEED_ADMIN_EMAIL, SEED_ADMIN_PASSWORD
 */
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import "dotenv/config";

const { MONGODB_URI, SEED_ADMIN_EMAIL, SEED_ADMIN_PASSWORD } = process.env;

if (!MONGODB_URI || !SEED_ADMIN_EMAIL || !SEED_ADMIN_PASSWORD) {
  console.error(
    "Missing MONGODB_URI, SEED_ADMIN_EMAIL, or SEED_ADMIN_PASSWORD in .env.local"
  );
  process.exit(1);
}

const AdminSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: { type: String, required: true },
    name: { type: String, default: "Admin" },
  },
  { timestamps: true }
);

async function main() {
  await mongoose.connect(MONGODB_URI);
  const Admin = mongoose.models.Admin || mongoose.model("Admin", AdminSchema);

  const passwordHash = await bcrypt.hash(SEED_ADMIN_PASSWORD, 10);
  const admin = await Admin.findOneAndUpdate(
    { email: SEED_ADMIN_EMAIL.toLowerCase() },
    { email: SEED_ADMIN_EMAIL.toLowerCase(), passwordHash, name: "Admin" },
    { upsert: true, new: true }
  );

  console.log(`✅ Admin user ready: ${admin.email}`);
  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
