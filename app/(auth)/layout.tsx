import Link from "next/link";
import { Sprout } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-800 flex flex-col">
      <div className="flex justify-center pt-10 pb-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white">
            <Sprout className="h-6 w-6" />
          </span>
          <span className="leading-none">
            <span className="block text-3xl font-black tracking-wide text-white">PES</span>
            <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-white/65">
              Power of Empowerment
            </span>
          </span>
        </Link>
      </div>
      <div className="flex flex-1 items-center justify-center px-4 py-8">
        {children}
      </div>
    </div>
  );
}
