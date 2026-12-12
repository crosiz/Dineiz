import React from "react";
import Link from "next/link";
import { PieChart, Globe, Users, TrendingUp, Download, Bell } from "lucide-react";
import { generateSEOMetadata, generateSoftwareApplicationSchema } from "@/lib/seo";
import { InternalLinks } from "@/components/seo/InternalLinks";
import { FinalCTASection } from "@/components/sections/FinalCTASection";

export const metadata = generateSEOMetadata({
  title: "Dineiz Console — Restaurant Analytics & Multi-Branch Dashboard Pakistan",
  description:
    "Dineiz Console is a web-based analytics dashboard for restaurant owners in Pakistan. Monitor sales, staff performance, and inventory across all your branches in real time.",
  path: "/product/console",
});

const features = [
  { icon: PieChart, title: "Real-Time Sales Dashboard", desc: "Hourly, daily, weekly, and monthly sales — see exactly what's happening in your restaurant right now." },
  { icon: Globe, title: "Multi-Branch View", desc: "Manage every branch on your plan from a single login. Compare performance, spot outliers, act fast." },
  { icon: Users, title: "Staff Performance Reports", desc: "See which staff members are fastest, most accurate, and highest-selling — with full shift history." },
  { icon: TrendingUp, title: "Menu Analytics", desc: "Know your bestsellers, slow movers, and profit drivers. Make menu decisions with actual data." },
  { icon: Download, title: "Export to Excel & PDF", desc: "Download any report as Excel or PDF for accountants, investors, or your own tax records." },
  { icon: Bell, title: "Smart Alerts", desc: "Get SMS or WhatsApp alerts when sales drop, stock runs low, or a cashier voids too many orders." },
];

const PLANS: [string, string][] = [
  ["Starter (PKR 2,999/month)", "Web admin dashboard with daily sales, shifts and basic inventory for one restaurant."],
  ["Pro (PKR 5,999/month)", "Advanced analytics, full inventory with recipe costing, customer CRM, anomaly and fraud detection, and up to 3 branches in one login."],
  ["Enterprise (custom)", "Unlimited branches and staff accounts, API access and a dedicated account manager."],
];

const DAILY: [string, string][] = [
  ["Today's sales against the same day last week", "A drop on a normal day is the earliest sign that something is wrong: a slow cashier, a missing dish or a quiet street."],
  ["Average bill size", "If the number of bills holds but the average falls, customers are ordering less or deals are being overused."],
  ["Best and worst sellers", "Dishes that rarely sell still tie up stock and kitchen time. Cut or rework them."],
  ["Voids and discounts by staff member", "A cashier with far more voids than the others is worth a conversation."],
  ["Cash in the drawer against the system", "Closing each shift with a count catches mistakes the same day instead of at month end."],
];

const FAQS: [string, string][] = [
  ["Can I check my restaurant's sales from my phone?", "Yes. Dineiz Console is web-based, so you can open it in any browser on your phone or laptop."],
  ["Can I see more than one branch in one place?", "Yes. The Pro plan covers up to 3 branches in one login, and Enterprise covers unlimited branches."],
  ["Can my accountant get the reports?", "Yes. Any report can be downloaded as Excel or PDF."],
  ["Is there a free trial?", "Yes. All paid plans have a 14-day free trial."],
];

export const dynamic = 'force-static';

export default function ConsolePage() {
  const jsonLd = generateSoftwareApplicationSchema("Dineiz Console", "Web-based analytics dashboard for restaurant owners in Pakistan.", "2999");
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="bg-white border-b border-gray-100 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-brand-500 mb-4">Owner Dashboard</span>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight max-w-3xl mx-auto">
            See everything in your restaurant — <span className="text-brand-500">in real time</span>
          </h1>
          <p className="text-lg text-gray-500 mt-4 max-w-xl mx-auto">Web-based analytics dashboard designed for restaurant owners across Pakistan.</p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
            <Link href="/contact" className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold bg-brand-500 text-white rounded-lg hover:bg-brand-600 transition-colors">
              Start Free Trial
            </Link>
            <Link href="/pricing" className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold border border-gray-300 text-gray-700 rounded-lg hover:border-brand-400 hover:text-brand-600 transition-colors">
              View Pricing
            </Link>
          </div>
        </div>
      </section>
      <section className="bg-gray-50 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="bg-white border border-gray-200 rounded-xl p-6 shadow-card">
                  <div className="w-10 h-10 rounded-lg bg-brand-50 flex items-center justify-center mb-4">
                    <Icon size={20} className="text-brand-500" />
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 mb-2">{f.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight mb-4">Which plan includes the dashboard</h2>
            <dl className="divide-y divide-gray-200 rounded-xl border border-gray-200">
              {PLANS.map(([k, v]) => (
                <div key={k} className="p-4"><dt className="font-semibold text-gray-900">{k}</dt><dd className="text-gray-600 mt-1">{v}</dd></div>
              ))}
            </dl>
            <p className="text-sm text-gray-500 mt-3">See <Link href="/pricing" className="text-brand-600 font-semibold hover:underline">all plans and prices</Link>.</p>
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight mb-4">Five numbers to check every day</h2>
            <ol className="space-y-4 list-decimal pl-5">
              {DAILY.map(([k, v]) => (
                <li key={k} className="text-gray-700"><strong className="text-gray-900">{k}.</strong> {v}</li>
              ))}
            </ol>
            <p className="text-sm text-gray-500 mt-3">More in our guide: <Link href="/blog/restaurant-analytics-guide" className="text-brand-600 font-semibold hover:underline">5 numbers every restaurant owner should track</Link>.</p>
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight mb-4">Questions about the dashboard</h2>
            <div className="space-y-3">
              {FAQS.map(([q, a]) => (
                <details key={q} className="rounded-xl border border-gray-200 p-4">
                  <summary className="cursor-pointer font-semibold text-gray-900">{q}</summary>
                  <p className="mt-2 text-gray-600">{a}</p>
                </details>
              ))}
            </div>
          </div>
          <InternalLinks currentPath="/product/console" />
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }) }} />
      <FinalCTASection />
    </>
  );
}

