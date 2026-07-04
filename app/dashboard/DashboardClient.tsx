"use client";

import { useState, createContext, useContext } from "react";
import DashboardSidebar from "@/shared/components/dashboard/DashboardSidebar";
import { type UserRole } from "@/lib/rbac";

export const SidebarContext = createContext<{ openSidebar: () => void }>({
  openSidebar: () => {},
});

export function useSidebar() {
  return useContext(SidebarContext);
}

interface Props {
  children: React.ReactNode;
  role: UserRole;
}

export default function DashboardClient({ children, role }: Props) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-stone-50">
      {/* Desktop sidebar */}
      <div className="hidden lg:block">
        <DashboardSidebar role={role} />
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="absolute left-0 top-0 h-full">
            <DashboardSidebar role={role} onClose={() => setSidebarOpen(false)} />
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto">
          <SidebarContext.Provider value={{ openSidebar: () => setSidebarOpen(true) }}>
            {children}
          </SidebarContext.Provider>
        </div>
      </div>
    </div>
  );
}
