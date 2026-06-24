const STYLES: Record<string, string> = {
  // Project statuses
  DRAFT: "bg-stone-100 text-stone-600",
  ACTIVE: "bg-emerald-100 text-emerald-700",
  COMPLETED: "bg-blue-100 text-blue-700",
  ARCHIVED: "bg-stone-200 text-stone-500",
  // Blog statuses
  PUBLISHED: "bg-emerald-100 text-emerald-700",
  // Query statuses
  OPEN: "bg-orange-100 text-orange-700",
  IN_PROGRESS: "bg-blue-100 text-blue-700",
  RESOLVED: "bg-emerald-100 text-emerald-700",
  // Task statuses
  PENDING: "bg-amber-100 text-amber-700",
  COMPLETED_TASK: "bg-emerald-100 text-emerald-700",
  REJECTED: "bg-red-100 text-red-700",
  // Priority
  LOW: "bg-stone-100 text-stone-600",
  MEDIUM: "bg-amber-100 text-amber-700",
  HIGH: "bg-orange-100 text-orange-700",
  URGENT: "bg-red-100 text-red-700",
};

const LABELS: Record<string, string> = {
  DRAFT: "Draft",
  ACTIVE: "Active",
  COMPLETED: "Completed",
  ARCHIVED: "Archived",
  PUBLISHED: "Published",
  OPEN: "Open",
  IN_PROGRESS: "In Progress",
  RESOLVED: "Resolved",
  PENDING: "Pending",
  REJECTED: "Rejected",
  LOW: "Low",
  MEDIUM: "Medium",
  HIGH: "High",
  URGENT: "Urgent",
};

interface Props {
  status: string;
  size?: "sm" | "md";
}

export default function StatusBadge({ status, size = "md" }: Props) {
  const styles = STYLES[status] || "bg-stone-100 text-stone-600";
  const label = LABELS[status] || status;
  return (
    <span
      className={`inline-flex items-center rounded-full font-semibold ${
        size === "sm" ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs"
      } ${styles}`}
    >
      {label}
    </span>
  );
}
