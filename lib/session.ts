import type { SessionOptions } from "iron-session";

export interface SessionData {
  userId: string;
  name: string;
  email: string;
  role: string;
  isLoggedIn: boolean;
}

export const sessionOptions: SessionOptions = {
  password: process.env.SESSION_SECRET ?? "change-me-please-use-a-32-char-secret!!",
  cookieName: "pes_session",
  cookieOptions: {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  },
};
