/**
 * Seed script — ensures the Super Admin account exists.
 * Run: npm run seed
 *
 * Super Admin credentials:
 *   Email:    admin@gmail.com
 *   Password: test@1234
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

const SUPER_ADMIN_EMAIL = "admin@gmail.com";
const SUPER_ADMIN_PASSWORD = "test@1234";
const SUPER_ADMIN_NAME = "PES Super Admin";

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

  const existing = await User.findOne({ email: SUPER_ADMIN_EMAIL });

  if (existing) {
    // Ensure the existing account has SUPER_ADMIN role and is active
    if (existing.role !== "SUPER_ADMIN" || !existing.isActive) {
      await User.findByIdAndUpdate(existing._id, { role: "SUPER_ADMIN", isActive: true });
      console.log(`✅  Super Admin account updated: ${SUPER_ADMIN_EMAIL}`);
    } else {
      console.log(`ℹ️   Super Admin already exists: ${SUPER_ADMIN_EMAIL}`);
    }
  } else {
    const hashed = await bcrypt.hash(SUPER_ADMIN_PASSWORD, 12);
    await User.create({
      name: SUPER_ADMIN_NAME,
      email: SUPER_ADMIN_EMAIL,
      password: hashed,
      role: "SUPER_ADMIN",
      isActive: true,
    });
    console.log("✅  Super Admin created!");
    console.log(`   Email:    ${SUPER_ADMIN_EMAIL}`);
    console.log(`   Password: ${SUPER_ADMIN_PASSWORD}`);
  }

  await mongoose.disconnect();
  console.log("✅  Done.");
}

seed().catch((err) => {
  console.error("❌  Seed failed:", err);
  process.exit(1);
});
