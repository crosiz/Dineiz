import React from "react";
import Link from "next/link";
import { generateSEOMetadata } from "@/lib/seo";
import { FoodCostCalculator } from "@/components/tools/FoodCostCalculator";
import { FinalCTASection } from "@/components/sections/FinalCTASection";
import { InternalLinks } from "@/components/seo/InternalLinks";

export const metadata = generateSEOMetadata({
  title: "Food Cost Calculator for Restaurants in Pakistan (Free)",
  description:
    "Free restaurant food cost calculator in rupees. Work out the cost of every plate, your food cost %, and the menu price you need, with or without sales tax.",
  keywords: [
    "food cost calculator",
    "restaurant food cost calculator Pakistan",
    "food cost percentage formula",
    "menu price calculator",
    "recipe costing calculator",
    "plate cost calculator",
  ],
  canonical: "https://dineiz.com/tools/food-cost-calculator",
});

export const dynamic = "force-static";

const FAQS: [string, string][] = [
  [
    "What is a good food cost percentage for a restaurant?",
    "Many restaurants aim for roughly 28% to 35% of food sales. Fast food and cafés often run lower, and dishes with expensive meat or seafood run higher. Use the number as a guide, not a rule: what matters is that each dish leaves enough gross profit to cover rent, salaries, gas and electricity.",
  ],
  [
    "How do I calculate food cost per plate?",
    "Add up what the recipe's ingredients cost for one batch, divide by the number of plates the batch makes, then add any per-plate extras such as packaging, naan or salad. The calculator above does this for you from the prices you pay.",
  ],
  [
    "What is the food cost percentage formula?",
    "Food cost % = food cost ÷ selling price × 100. For a whole week or month, food cost is opening stock + purchases − closing stock, divided by food sales for the same period.",
  ],
  [
    "Should I include sales tax in the menu price?",
    "No. Work out food cost % on the price before sales tax, because the tax goes to the government. If your menu prices include tax, tick the box in the calculator and enter your rate. In Punjab, for example, PRA charges 16% on cash payments and 8% on card payments.",
  ],
  [
    "How do I set a menu price from food cost?",
    "Divide the cost per plate by your target food cost %. A plate that costs Rs 300 with a 30% target needs a price of Rs 1,000 before tax.",
  ],
  [
    "Why is my monthly food cost higher than my recipe costs?",
    "The gap is usually waste, staff meals, theft, or portions that grow over time. Comparing the two numbers every month is the quickest way to spot it.",
  ],
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Dineiz Food Cost Calculator",
    url: "https://dineiz.com/tools/food-cost-calculator",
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

export default function FoodCostCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="bg-white pt-[120px] pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-100 border border-gray-200 text-gray-700 text-[13px] font-bold tracking-wide mb-8">
            Free tool · No sign-up
          </div>
          <h1 className="text-[40px] md:text-[56px] font-extrabold text-[#1d1d1f] leading-[1.1] tracking-tight mb-6">
            Restaurant food cost calculator
          </h1>
          <p className="text-[19px] text-[#6e6e73] font-medium leading-relaxed max-w-2xl mx-auto">
            Find out what every plate really costs you, your food cost %, and the menu price you need. Built for restaurants, dhabas and cafés in Pakistan, in rupees.
          </p>
        </div>
      </section>

      <section className="bg-white pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <FoodCostCalculator />
          <p className="mt-4 text-center text-[13px] text-[#6e6e73]">
            Everything stays in your browser. Nothing you type is saved or sent to us.
          </p>
        </div>
      </section>

      <section className="bg-[#f5f5f7] py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="text-[30px] md:text-[36px] font-bold text-[#1d1d1f] tracking-tight mb-4">How to use the food cost formula</h2>
            <p className="text-[17px] text-[#3a3a3c] leading-relaxed mb-4">
              <strong>Per plate:</strong> food cost % = cost of the ingredients on the plate ÷ menu price before tax × 100. If a chicken karahi costs Rs 300 to make and sells for Rs 950, its food cost is about 32%.
            </p>
            <p className="text-[17px] text-[#3a3a3c] leading-relaxed">
              <strong>For a week or month:</strong> food cost = opening stock + purchases − closing stock. Divide that by food sales for the same period. Count stock at the same time of day each time, before a delivery arrives, or the numbers will swing.
            </p>
          </div>

          <div>
            <h2 className="text-[30px] md:text-[36px] font-bold text-[#1d1d1f] tracking-tight mb-4">What food cost % should you aim for?</h2>
            <p className="text-[17px] text-[#3a3a3c] leading-relaxed mb-4">
              Many restaurants aim for roughly 28% to 35%. Treat that as a starting point. Tea, parathas and fries can run far lower, while mutton and prawn dishes run higher, and that is fine if the menu as a whole balances out.
            </p>
            <ul className="space-y-2 text-[17px] text-[#3a3a3c] list-disc pl-6">
              <li>Under 30%: healthy for most dishes</li>
              <li>30% to 35%: check portions and supplier prices</li>
              <li>Over 35%: raise the price, change the recipe, or push a cheaper dish next to it on the menu</li>
            </ul>
          </div>

          <div>
            <h2 className="text-[30px] md:text-[36px] font-bold text-[#1d1d1f] tracking-tight mb-4">Five ways to bring food cost down</h2>
            <ol className="space-y-2 text-[17px] text-[#3a3a3c] list-decimal pl-6">
              <li>Weigh portions for your top ten dishes and write the weights on a card in the kitchen.</li>
              <li>Re-cost recipes whenever chicken, oil or tomato prices move. Prices change every few weeks.</li>
              <li>Use first-in, first-out storage so older stock is used before it spoils.</li>
              <li>Record waste every day, even roughly. What gets measured gets fixed.</li>
              <li>Compare your monthly food cost % with your recipe costs. A big gap means stock is leaking somewhere.</li>
            </ol>
          </div>

          <div className="rounded-3xl bg-white border border-[#d2d2d7] p-8">
            <h2 className="text-[26px] font-bold text-[#1d1d1f] tracking-tight mb-3">Stop doing this by hand</h2>
            <p className="text-[17px] text-[#3a3a3c] leading-relaxed mb-5">
              Dineiz Pro links each menu item to its recipe, so every bill reduces your stock and your food cost updates on its own. You see which dishes make money and where stock goes missing, without a spreadsheet.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/pricing" className="px-6 py-3 bg-[#FF6B35] text-white rounded-full font-bold text-[15px] hover:bg-[#e65a25] transition-colors">See Dineiz plans</Link>
              <Link href="/features" className="px-6 py-3 bg-white border border-[#d2d2d7] text-[#1d1d1f] rounded-full font-bold text-[15px] hover:border-[#1d1d1f] transition-colors">All features</Link>
            </div>
          </div>

          <div>
            <h2 className="text-[30px] md:text-[36px] font-bold text-[#1d1d1f] tracking-tight mb-6">Food cost questions</h2>
            <div className="space-y-4">
              {FAQS.map(([q, a]) => (
                <details key={q} className="group rounded-2xl bg-white border border-[#d2d2d7] p-5">
                  <summary className="cursor-pointer list-none text-[17px] font-semibold text-[#1d1d1f]">{q}</summary>
                  <p className="mt-3 text-[16px] text-[#3a3a3c] leading-relaxed">{a}</p>
                </details>
              ))}
            </div>
          </div>

          <InternalLinks currentPath="/tools/food-cost-calculator" />
        </div>
      </section>

      <FinalCTASection />
    </>
  );
}
