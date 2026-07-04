import Link from "next/link";
import { ShieldOff } from "lucide-react";

export default function UnauthorizedPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-stone-50 p-6">
      <div className="max-w-sm w-full rounded-2xl bg-white p-8 shadow-md text-center">
        <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-red-50">
          <ShieldOff className="h-8 w-8 text-red-500" />
        </div>
        <h1 className="font-serif text-2xl font-bold text-stone-900">Access Denied</h1>
        <p className="mt-3 text-sm text-stone-500 leading-6">
          You don&apos;t have permission to view this page. Contact your administrator if you believe this is a mistake.
        </p>
        <Link
          href="/dashboard"
          className="mt-6 inline-block rounded-xl bg-emerald-700 px-6 py-2.5 text-sm font-bold text-white hover:bg-emerald-800"
        >
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
