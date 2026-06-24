import { PackageOpen } from "lucide-react";

interface Props {
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export default function EmptyState({ title, description, action }: Props) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <span className="mb-4 grid h-16 w-16 place-items-center rounded-2xl bg-stone-100 text-stone-400">
        <PackageOpen className="h-8 w-8" />
      </span>
      <h3 className="text-base font-semibold text-stone-700">{title}</h3>
      {description && <p className="mt-1 max-w-sm text-sm text-stone-400">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
