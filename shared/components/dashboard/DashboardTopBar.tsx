"use client";

import { Menu } from "lucide-react";
import { useSidebar } from "@/app/dashboard/DashboardClient";

interface Props {
  title: string;
  breadcrumbs?: { label: string; href?: string }[];
  actions?: React.ReactNode;
}

export default function DashboardTopBar({ title, breadcrumbs, actions }: Props) {
  const { openSidebar } = useSidebar();

  return (
    <div className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-stone-200 bg-white/95 px-5 backdrop-blur sm:px-7">
      <div className="flex items-center gap-3">
        <button
          onClick={openSidebar}
          className="rounded-lg p-2 text-stone-500 hover:bg-stone-100 lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div>
          {breadcrumbs && breadcrumbs.length > 0 && (
            <nav className="hidden items-center gap-1 text-xs text-stone-400 sm:flex">
              {breadcrumbs.map((crumb, i) => (
                <span key={i} className="flex items-center gap-1">
                  {i > 0 && <span>/</span>}
                  {crumb.href ? (
                    <a href={crumb.href} className="hover:text-stone-600 transition">
                      {crumb.label}
                    </a>
                  ) : (
                    <span className="text-stone-600 font-medium">{crumb.label}</span>
                  )}
                </span>
              ))}
            </nav>
          )}
          <h1 className="text-lg font-bold text-stone-900 leading-tight">{title}</h1>
        </div>
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}
