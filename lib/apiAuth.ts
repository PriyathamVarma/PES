import { cookies } from "next/headers";
import { getIronSession } from "iron-session";
import { NextResponse } from "next/server";
import { sessionOptions, type SessionData } from "./session";
import { type UserRole } from "./rbac";

type AuthOk   = { ok: true;  session: SessionData };
type AuthFail = { ok: false; response: NextResponse };
type ApiAuthResult = AuthOk | AuthFail;

/**
 * Require the caller to be authenticated and hold one of the allowed roles.
 * Usage in an API route:
 *
 *   const auth = await requireApiAuth(["SUPER_ADMIN", "ADMIN"]);
 *   if (!auth.ok) return auth.response;
 *   const { session } = auth;
 */
export async function requireApiAuth(allowedRoles: UserRole[]): Promise<ApiAuthResult> {
  const session = await getIronSession<SessionData>(await cookies(), sessionOptions);

  if (!session.isLoggedIn) {
    return {
      ok: false,
      response: NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
    };
  }

  if (!allowedRoles.includes(session.role as UserRole)) {
    return {
      ok: false,
      response: NextResponse.json({ error: "Forbidden" }, { status: 403 }),
    };
  }

  return { ok: true, session };
}

/**
 * Require authentication (any role).
 */
export async function requireAnyAuth(): Promise<ApiAuthResult> {
  const session = await getIronSession<SessionData>(await cookies(), sessionOptions);

  if (!session.isLoggedIn) {
    return {
      ok: false,
      response: NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
    };
  }

  return { ok: true, session };
}
