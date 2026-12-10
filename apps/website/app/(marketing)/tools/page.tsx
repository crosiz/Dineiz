import React from "react";
import Link from "next/link";
import { generateSEOMetadata } from "@/lib/seo";

export const metadata = generateSEOMetadata({
  title: "Free Restaurant Tools for Pakistan: Food Cost & Sales Tax Calculators",
  description: "Free calculators for restaurant owners in Pakistan: work out food cost and menu prices, and the sales tax on cash and card bills.",
  path: "/tools",
});

export const dynamic = "force-static";

const TOOLS = [
  { href: "/tools/food-cost-calculator", title: "Food cost calculator", body: "Cost every plate in rupees, see your food cost %, and find the menu price you need." },
  { href: "/tools/restaurant-sales-tax-calculator", title: "Restaurant sales tax calculator", body: "PRA and SRB cash vs card rates on a single bill, and the tax collected for the month." },
];

export default function ToolsPage() {
  return (
    <section className="bg-white pt-[120px] pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-[40px] md:text-[56px] font-extrabold text-[#1d1d1f] leading-[1.1] tracking-tight mb-6 text-center">Free restaurant tools</h1>
        <p className="text-[19px] text-[#6e6e73] text-center max-w-2xl mx-auto mb-12">Quick calculators for restaurant, dhaba and café owners in Pakistan. No sign-up needed.</p>
        <div className="grid sm:grid-cols-2 gap-6">
          {TOOLS.map((t) => (
            <Link key={t.href} href={t.href} className="block rounded-3xl border border-[#d2d2d7] p-8 hover:border-[#1d1d1f] transition-colors">
              <h2 className="text-[24px] font-bold text-[#1d1d1f] mb-2">{t.title}</h2>
              <p className="text-[16px] text-[#6e6e73]">{t.body}</p>
              <span className="mt-4 inline-block font-semibold text-[#FF6B35]">Open the calculator →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
