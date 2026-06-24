"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  BookOpen,
  CheckSquare,
  FolderOpen,
  Image,
  LogOut,
  MessageSquare,
  Settings,
  Sprout,
  Users,
  X,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Overview", icon: BarChart3 },
  { href: "/dashboard/projects", label: "Projects", icon: FolderOpen },
  { href: "/dashboard/blogs", label: "Blogs", icon: BookOpen },
  { href: "/dashboard/gallery", label: "Gallery", icon: Image },
  { href: "/dashboard/contacts", label: "Contacts", icon: MessageSquare },
  { href: "/dashboard/tasks", label: "Tasks", icon: CheckSquare },
  { href: "/dashboard/users", label: "Users", icon: Users },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

interface Props {
  onClose?: () => void;
}

export default function DashboardSidebar({ onClose }: Props) {
  const pathname = usePathname();
  const router = useRouter();

  function isActive(href: string) {
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname.startsWith(href);
  }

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
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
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
              <Icon className="h-4.5 w-4.5 shrink-0" style={{ width: "1.125rem", height: "1.125rem" }} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-white/10 px-4 py-4">
        <div className="mb-3 flex items-start gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-emerald-700 text-sm font-bold">
            A
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold leading-tight">Admin</p>
            <p className="truncate text-xs text-white/50">PES Dashboard</p>
          </div>
        </div>
        <button
          onClick={() => router.push("/")}
          className="flex w-full items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-white/60 transition hover:bg-white/8 hover:text-white"
        >
          <LogOut className="h-4 w-4" />
          Back to site
        </button>
      </div>
    </aside>
  );
}
