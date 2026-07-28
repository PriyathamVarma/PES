export type UserRole = "SUPER_ADMIN" | "ADMIN" | "VOLUNTEER";

// ─── Granular permission map ──────────────────────────────────────────────────
const PERMISSIONS: Record<string, UserRole[]> = {
  // Projects
  "projects.view":          ["SUPER_ADMIN", "ADMIN"],
  "projects.create":        ["SUPER_ADMIN", "ADMIN"],
  "projects.edit":          ["SUPER_ADMIN", "ADMIN"],
  "projects.delete":        ["SUPER_ADMIN"],
  "projects.publish":       ["SUPER_ADMIN", "ADMIN"],
  // Blogs
  "blogs.view":             ["SUPER_ADMIN", "ADMIN"],
  "blogs.create":           ["SUPER_ADMIN", "ADMIN"],
  "blogs.edit":             ["SUPER_ADMIN", "ADMIN"],
  "blogs.delete":           ["SUPER_ADMIN"],
  "blogs.publish":          ["SUPER_ADMIN", "ADMIN"],
  // Gallery
  "gallery.view":           ["SUPER_ADMIN", "ADMIN"],
  "gallery.create":         ["SUPER_ADMIN", "ADMIN"],
  "gallery.edit":           ["SUPER_ADMIN", "ADMIN"],
  "gallery.delete":         ["SUPER_ADMIN"],
  "gallery.publish":        ["SUPER_ADMIN", "ADMIN"],
  // Contacts
  "contacts.view":          ["SUPER_ADMIN", "ADMIN"],
  "contacts.manage":        ["SUPER_ADMIN", "ADMIN"],
  // Announcements
  "announcements.view":     ["SUPER_ADMIN", "ADMIN"],
  "announcements.manage":   ["SUPER_ADMIN", "ADMIN"],
  // Tasks
  "tasks.view_all":         ["SUPER_ADMIN", "ADMIN"],
  "tasks.create":           ["SUPER_ADMIN", "ADMIN"],
  "tasks.assign":           ["SUPER_ADMIN", "ADMIN"],
  "tasks.delete":           ["SUPER_ADMIN"],
  "tasks.view_own":         ["VOLUNTEER"],
  "tasks.update_own":       ["VOLUNTEER"],
  // Users
  "users.view":             ["SUPER_ADMIN"],
  "users.manage":           ["SUPER_ADMIN"],
  "users.manage_admins":    ["SUPER_ADMIN"],
  // Donations
  "donations.view":         ["SUPER_ADMIN", "ADMIN"],
  "donations.manage":       ["SUPER_ADMIN", "ADMIN"],
  "donations.delete":       ["SUPER_ADMIN"],
  // Partners
  "partners.view":          ["SUPER_ADMIN", "ADMIN"],
  "partners.manage":        ["SUPER_ADMIN", "ADMIN"],
  "partners.delete":        ["SUPER_ADMIN"],
  // Volunteer Stories
  "volunteer-stories.view":   ["SUPER_ADMIN", "ADMIN"],
  "volunteer-stories.manage": ["SUPER_ADMIN", "ADMIN"],
  "volunteer-stories.delete": ["SUPER_ADMIN"],
  // Settings
  "settings.view":          ["SUPER_ADMIN", "ADMIN", "VOLUNTEER"],
  // Uploads
  "upload.files":           ["SUPER_ADMIN", "ADMIN"],
};

// ─── Route-level access control ──────────────────────────────────────────────
// More-specific prefixes must come before less-specific ones.
// Middleware iterates this map to find the first match.
export const ROUTE_ACCESS: Record<string, UserRole[]> = {
  "/dashboard/projects":      ["SUPER_ADMIN", "ADMIN"],
  "/dashboard/blogs":         ["SUPER_ADMIN", "ADMIN"],
  "/dashboard/gallery":       ["SUPER_ADMIN", "ADMIN"],
  "/dashboard/contacts":      ["SUPER_ADMIN", "ADMIN"],
  "/dashboard/announcements": ["SUPER_ADMIN", "ADMIN"],
  "/dashboard/partners":          ["SUPER_ADMIN", "ADMIN"],
  "/dashboard/donations":         ["SUPER_ADMIN", "ADMIN"],
  "/dashboard/volunteer-stories": ["SUPER_ADMIN", "ADMIN"],
  "/dashboard/users":         ["SUPER_ADMIN"],
  "/dashboard/tasks":         ["SUPER_ADMIN", "ADMIN", "VOLUNTEER"],
  "/dashboard/settings":      ["SUPER_ADMIN", "ADMIN", "VOLUNTEER"],
  "/dashboard":               ["SUPER_ADMIN", "ADMIN", "VOLUNTEER"],
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function can(role: UserRole | undefined, permission: string): boolean {
  if (!role) return false;
  return PERMISSIONS[permission]?.includes(role) ?? false;
}

export function hasRouteAccess(role: UserRole | undefined, pathname: string): boolean {
  if (!role) return false;
  // Longest prefix match first
  const match = Object.keys(ROUTE_ACCESS)
    .filter((prefix) => pathname.startsWith(prefix))
    .sort((a, b) => b.length - a.length)[0];
  if (!match) return true; // No restriction defined → allow
  return ROUTE_ACCESS[match].includes(role);
}

export function requireRole(role: UserRole | undefined, allowed: UserRole[]): boolean {
  if (!role) return false;
  return allowed.includes(role);
}

export const ROLE_LABELS: Record<UserRole, string> = {
  SUPER_ADMIN: "Super Admin",
  ADMIN:       "Admin",
  VOLUNTEER:   "Volunteer",
};

export const ROLE_COLORS: Record<UserRole, string> = {
  SUPER_ADMIN: "bg-purple-100 text-purple-800",
  ADMIN:       "bg-blue-100 text-blue-800",
  VOLUNTEER:   "bg-emerald-100 text-emerald-800",
};
