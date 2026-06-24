/**
 * Seed script — creates the initial Super Admin user.
 * Run: npx tsx scripts/seed.ts
 *
 * Set MONGODB_URI in .env.local before running.
 */
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import path from "path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, "../.env.local") });

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  console.error("❌  MONGODB_URI not set in .env.local");
  process.exit(1);
}

const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  phone: String,
  password: String,
  role: { type: String, default: "VOLUNTEER" },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

const User = mongoose.models.User || mongoose.model("User", UserSchema);

async function seed() {
  await mongoose.connect(MONGODB_URI!);
  console.log("✅  Connected to MongoDB");

  const email = "admin@pes.org.in";
  const existing = await User.findOne({ email });

  if (existing) {
    console.log(`ℹ️   Super Admin already exists: ${email}`);
  } else {
    const password = await bcrypt.hash("Admin@123456", 12);
    await User.create({
      name: "PES Super Admin",
      email,
      password,
      role: "SUPER_ADMIN",
      isActive: true,
    });
    console.log("✅  Super Admin created!");
    console.log(`   Email:    ${email}`);
    console.log(`   Password: Admin@123456`);
    console.log("   ⚠️  Change this password after first login.");
  }

  await mongoose.disconnect();
  console.log("✅  Done.");
}

seed().catch((err) => {
  console.error("❌  Seed failed:", err);
  process.exit(1);
});
