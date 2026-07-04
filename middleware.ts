import { getIronSession } from "iron-session";
import { type NextRequest, NextResponse } from "next/server";
import { sessionOptions, type SessionData } from "@/lib/session";
import { hasRouteAccess, type UserRole } from "@/lib/rbac";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isDashboard  = pathname.startsWith("/dashboard");
  const isLogin      = pathname === "/login";
  const isRegister   = pathname === "/register";

  const response = NextResponse.next();
  const session  = await getIronSession<SessionData>(request, response, sessionOptions);

  // Not logged in → redirect to login
  if (!session.isLoggedIn && isDashboard) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Already logged in → skip auth pages
  if (session.isLoggedIn && (isLogin || isRegister)) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // Role-based route access control (skip the unauthorized page itself)
  if (session.isLoggedIn && isDashboard && pathname !== "/dashboard/unauthorized") {
    const role = session.role as UserRole;
    if (!hasRouteAccess(role, pathname)) {
      return NextResponse.redirect(new URL("/dashboard/unauthorized", request.url));
    }
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|api|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
