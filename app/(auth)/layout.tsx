import Link from "next/link";
import Image from "next/image";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-800 flex flex-col">
      <div className="flex justify-center pt-10 pb-4">
        <Link href="/">
          <Image
            src="/images/Logo%202.png"
            alt="Prakriti Environment Society"
            width={200}
            height={80}
            priority
            className="h-20 w-auto object-contain"
            style={{ filter: "drop-shadow(0 1px 3px rgba(255,255,255,0.55)) drop-shadow(0 0 8px rgba(255,255,255,0.2))" }}
          />
        </Link>
      </div>
      <div className="flex flex-1 items-center justify-center px-4 py-8">
        {children}
      </div>
    </div>
  );
}
