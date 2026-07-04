import { cookies } from "next/headers";
import { getIronSession } from "iron-session";
import { redirect } from "next/navigation";
import { sessionOptions, type SessionData } from "./session";
import { type UserRole } from "./rbac";

export async function getSession() {
  return getIronSession<SessionData>(await cookies(), sessionOptions);
}

/**
 * Require the user to be logged in, optionally with a specific role.
 * Redirects to /login if not authenticated, /dashboard/unauthorized if wrong role.
 * Returns the session on success.
 */
export async function requireAuth(allowedRoles?: UserRole[]) {
  const session = await getSession();
  if (!session.isLoggedIn) redirect("/login");
  if (allowedRoles && !allowedRoles.includes(session.role as UserRole)) {
    redirect("/dashboard/unauthorized");
  }
  return session;
}
