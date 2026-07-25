"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  Bell,
  BookOpen,
  CheckSquare,
  FolderOpen,
  HandCoins,
  Handshake,
  Image,
  LogOut,
  MessageSquare,
  Settings,
  Sprout,
  Users,
  X,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useUser } from "@/hooks/useUser";
import { type UserRole } from "@/lib/rbac";

interface NavItem {
  href: string;
  label: string;
  icon: React.ElementType;
  roles: UserRole[];
}

const NAV_ITEMS: NavItem[] = [
  { href: "/dashboard",               label: "Overview",       icon: BarChart3,     roles: ["SUPER_ADMIN", "ADMIN", "VOLUNTEER"] },
  { href: "/dashboard/projects",      label: "Projects",       icon: FolderOpen,    roles: ["SUPER_ADMIN", "ADMIN"] },
  { href: "/dashboard/blogs",         label: "Blogs",          icon: BookOpen,      roles: ["SUPER_ADMIN", "ADMIN"] },
  { href: "/dashboard/gallery",       label: "Gallery",        icon: Image,         roles: ["SUPER_ADMIN", "ADMIN"] },
  { href: "/dashboard/contacts",      label: "Contacts",       icon: MessageSquare, roles: ["SUPER_ADMIN", "ADMIN"] },
  { href: "/dashboard/announcements", label: "Notifications",  icon: Bell,          roles: ["SUPER_ADMIN", "ADMIN"] },
  { href: "/dashboard/donations",     label: "Donations",      icon: HandCoins,     roles: ["SUPER_ADMIN", "ADMIN"] },
  { href: "/dashboard/partners",      label: "Partners",       icon: Handshake,     roles: ["SUPER_ADMIN", "ADMIN"] },
  { href: "/dashboard/tasks",         label: "Tasks",          icon: CheckSquare,   roles: ["SUPER_ADMIN", "ADMIN", "VOLUNTEER"] },
  { href: "/dashboard/users",         label: "Users",          icon: Users,         roles: ["SUPER_ADMIN"] },
  { href: "/dashboard/settings",      label: "Settings",       icon: Settings,      roles: ["SUPER_ADMIN", "ADMIN", "VOLUNTEER"] },
];

interface Props {
  role: UserRole;
  onClose?: () => void;
}

export default function DashboardSidebar({ role, onClose }: Props) {
  const pathname = usePathname();
  const router   = useRouter();
  const { signOut } = useAuth();
  const { name, email } = useUser();

  const visibleItems = NAV_ITEMS.filter((item) => item.roles.includes(role));

  function isActive(href: string) {
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname.startsWith(href);
  }

  async function handleSignOut() {
    await signOut();
    router.push("/login");
  }

  const avatarLetter = name.charAt(0).toUpperCase();

  return (
    <aside className="flex h-full w-64 flex-col bg-emerald-950 text-white">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15">
            <Sprout className="h-5 w-5" />
          </span>
          <span className="text-xl font-black tracking-wide">PES</span>
        </Link>
        {onClose && (
          <button onClick={onClose} className="rounded-lg p-1 text-white/60 hover:bg-white/10">
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
        {visibleItems.map((item) => {
          const Icon   = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                active
                  ? "bg-white/15 text-white"
                  : "text-white/65 hover:bg-white/8 hover:text-white"
              }`}
            >
              <Icon className="shrink-0" style={{ width: "1.125rem", height: "1.125rem" }} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Footer — user pill + sign out */}
      <div className="border-t border-white/10 px-4 py-4 space-y-1">
        <div className="flex items-start gap-3 px-1 py-2">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-emerald-700 text-sm font-bold">
            {avatarLetter}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold leading-tight">{name}</p>
            {email && <p className="truncate text-xs text-white/50">{email}</p>}
          </div>
        </div>
        <button
          onClick={handleSignOut}
          className="flex w-full items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-white/60 transition hover:bg-white/8 hover:text-red-300"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
