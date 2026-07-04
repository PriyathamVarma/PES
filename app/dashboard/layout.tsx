import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { getIronSession } from "iron-session";
import { sessionOptions, type SessionData } from "@/lib/session";
import { type UserRole } from "@/lib/rbac";
import DashboardClient from "./DashboardClient";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
  if (!session.isLoggedIn) redirect("/login");
  return (
    <DashboardClient role={session.role as UserRole}>
      {children}
    </DashboardClient>
  );
}
