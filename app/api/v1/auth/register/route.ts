export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getIronSession } from "iron-session";
import { connectDB } from "@/lib/mongodb";
import UserModel from "@/lib/models/User";
import bcrypt from "bcryptjs";
import { sessionOptions, type SessionData } from "@/lib/session";

const SUPER_ADMIN_EMAIL = "admin@gmail.com";

export async function POST(req: NextRequest) {
  try {
    const { name, email, password } = await req.json();
    if (!name || !email || !password) {
      return NextResponse.json({ error: "All fields are required." }, { status: 400 });
    }
    if (password.length < 6) {
      return NextResponse.json({ error: "Password must be at least 6 characters." }, { status: 400 });
    }

    const normalizedEmail = email.toLowerCase().trim();

    // Block anyone from registering with the Super Admin email
    if (normalizedEmail === SUPER_ADMIN_EMAIL) {
      return NextResponse.json({ error: "This email address cannot be used for registration." }, { status: 403 });
    }

    await connectDB();
    const existing = await UserModel.findOne({ email: normalizedEmail });
    if (existing) {
      return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });
    }

    const hashed = await bcrypt.hash(password, 12);
    const user = await UserModel.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashed,
      role: "VOLUNTEER",  // all self-registrations are Volunteers
      isActive: true,
    });

    // Auto sign-in after registration
    const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
    session.userId = String(user._id);
    session.name = user.name;
    session.email = user.email;
    session.role = user.role;
    session.isLoggedIn = true;
    await session.save();

    return NextResponse.json({
      user: { id: String(user._id), name: user.name, email: user.email, role: user.role },
    }, { status: 201 });
  } catch (err) {
    console.error("POST /api/v1/auth/register:", err);
    return NextResponse.json({ error: "Server error." }, { status: 500 });
  }
}
