import type { Metadata } from "next";
import "./globals.css";
import SiteFooter from "@/shared/components/SiteFooter";
import SiteHeader from "@/shared/components/SiteHeader";

export const metadata: Metadata = {
  title: "PES — Power of Empowerment & Sustainability",
  description:
    "PES is a not-for-profit organization committed to building an equitable, inclusive and sustainable society through education, health, women's empowerment, climate action, and sustainable development.",
  keywords: ["NGO", "empowerment", "sustainability", "India", "education", "health", "women empowerment", "climate change"],
  openGraph: {
    title: "PES — Empowering People. Building Sustainable Futures.",
    description: "We work with communities to create lasting change through empowerment, education, health, and sustainability.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="site-frame">
          <div className="site-shell">
            <SiteHeader />
            <main>{children}</main>
            <SiteFooter />
          </div>
        </div>
      </body>
    </html>
  );
}
