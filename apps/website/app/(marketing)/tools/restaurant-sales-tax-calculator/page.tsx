import React from "react";
import Link from "next/link";
import { generateSEOMetadata } from "@/lib/seo";
import { SalesTaxCalculator } from "@/components/tools/SalesTaxCalculator";
import { FinalCTASection } from "@/components/sections/FinalCTASection";
import { InternalLinks } from "@/components/seo/InternalLinks";

export const metadata = generateSEOMetadata({
  title: "Restaurant Sales Tax Calculator Pakistan: PRA & SRB Cash vs Card",
  description:
    "Free calculator for restaurant sales tax in Pakistan. See the tax on a bill paid in cash or by card under PRA and SRB rates, and the tax collected for the month.",
  keywords: [
    "restaurant sales tax calculator Pakistan",
    "PRA tax calculator",
    "SRB restaurant tax",
    "Punjab restaurant tax card payment",
    "restaurant GST calculator Pakistan",
  ],
  canonical: "https://dineiz.com/tools/restaurant-sales-tax-calculator",
});

export const dynamic = "force-static";

const FAQS: [string, string][] = [
  [
    "What is the restaurant sales tax rate in Punjab?",
    "The Punjab Revenue Authority (PRA) charges 16% on restaurant bills paid in cash and 8% on bills paid by card or digital payment, from July 1, 2026. Before that date the card rate was 5%.",
  ],
  [
    "What is the restaurant sales tax rate in Sindh?",
    "The Sindh Revenue Board (SRB) rate is 15% for cash payments and 8% for card payments. SRB has allowed a limited number of restaurants, with written permission, to charge the standard rate on cards.",
  ],
  [
    "Why is the tax lower on card payments?",
    "Provincial authorities charge a lower rate on card and digital payments to encourage documented transactions that are easier to track.",
  ],
  [
    "How do I work out tax from a price that already includes it?",
    "Divide the price by 1 plus the rate. For a Rs 1,160 bill at 16%, the price before tax is 1,160 ÷ 1.16 = Rs 1,000, and the tax is Rs 160. Tick the box in the calculator and it does this for you.",
  ],
  [
    "What about Khyber Pakhtunkhwa, Balochistan and Islamabad?",
    "Rates and conditions there depend on your setup. For example, KPRA ties some reduced rates to its invoice monitoring system. Choose custom rates in the calculator and confirm the rate with your tax authority.",
  ],
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Dineiz Restaurant Sales Tax Calculator",
    url: "https://dineiz.com/tools/restaurant-sales-tax-calculator",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any (web browser)",
    offers: { "@type": "Offer", price: "0", priceCurrency: "PKR" },
    publisher: { "@type": "Organization", name: "Dineiz", url: "https://dineiz.com" },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  },
];

export default function SalesTaxCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="bg-white pt-[120px] pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-100 border border-gray-200 text-gray-700 text-[13px] font-bold tracking-wide mb-8">
            Free tool · Updated December 2026
          </div>
          <h1 className="text-[40px] md:text-[56px] font-extrabold text-[#1d1d1f] leading-[1.1] tracking-tight mb-6">
            Restaurant sales tax calculator for Pakistan
          </h1>
          <p className="text-[19px] text-[#6e6e73] font-medium leading-relaxed max-w-2xl mx-auto">
            See what a customer pays in cash or by card under PRA and SRB rates, and how much sales tax you collected this month.
          </p>
        </div>
      </section>

      <section className="bg-white pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SalesTaxCalculator />
          <p className="mt-4 text-center text-[13px] text-[#6e6e73]">
            A guide, not tax advice. Nothing you type is saved or sent to us.
          </p>
        </div>
      </section>

      <section className="bg-[#f5f5f7] py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="text-[30px] md:text-[36px] font-bold text-[#1d1d1f] tracking-tight mb-4">Cash and card rates in 2026</h2>
            <div className="overflow-x-auto rounded-2xl border border-[#d2d2d7] bg-white">
              <table className="w-full text-left text-[16px]">
                <thead className="bg-[#fafafa] text-[#6e6e73] text-[14px]">
                  <tr><th className="p-4">Province</th><th className="p-4">Authority</th><th className="p-4">Cash</th><th className="p-4">Card / digital</th></tr>
                </thead>
                <tbody className="text-[#1d1d1f]">
                  <tr className="border-t border-[#e5e5ea]"><td className="p-4">Punjab</td><td className="p-4">PRA</td><td className="p-4">16%</td><td className="p-4">8% (from July 1, 2026)</td></tr>
                  <tr className="border-t border-[#e5e5ea]"><td className="p-4">Sindh</td><td className="p-4">SRB</td><td className="p-4">15%</td><td className="p-4">8%</td></tr>
                  <tr className="border-t border-[#e5e5ea]"><td className="p-4">Khyber Pakhtunkhwa</td><td className="p-4">KPRA</td><td className="p-4" colSpan={2}>Depends on your setup; check with KPRA</td></tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-[16px] text-[#3a3a3c]">
              For the full picture, including FBR POS integration for Tier-1 restaurants, read our{" "}
              <Link href="/blog/fbr-pos-integration-guide" className="text-[#FF6B35] font-semibold hover:underline">2026 restaurant sales tax guide</Link>.
            </p>
          </div>

          <div>
            <h2 className="text-[30px] md:text-[36px] font-bold text-[#1d1d1f] tracking-tight mb-6">Sales tax questions</h2>
            <div className="space-y-4">
              {FAQS.map(([q, a]) => (
                <details key={q} className="rounded-2xl bg-white border border-[#d2d2d7] p-5">
                  <summary className="cursor-pointer list-none text-[17px] font-semibold text-[#1d1d1f]">{q}</summary>
                  <p className="mt-3 text-[16px] text-[#3a3a3c] leading-relaxed">{a}</p>
                </details>
              ))}
            </div>
          </div>

          <p className="text-[16px] text-[#3a3a3c]">
            Also try our <Link href="/tools/food-cost-calculator" className="text-[#FF6B35] font-semibold hover:underline">food cost calculator</Link> to price your menu.
          </p>

          <InternalLinks currentPath="/tools/restaurant-sales-tax-calculator" />
        </div>
      </section>

      <FinalCTASection />
    </>
  );
}
