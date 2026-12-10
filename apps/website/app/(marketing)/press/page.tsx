import React from "react";
import Link from "next/link";
import { generateSEOMetadata } from "@/lib/seo";

export const metadata = generateSEOMetadata({
  title: "Dineiz Press Kit: Company Facts, Logos and Contact",
  description:
    "Facts about Dineiz, the restaurant POS and billing software built in Pakistan by Crosiz Technologies: what it does, plans and prices, logos and press contact.",
  path: "/press",
});

export const dynamic = "force-static";

const FACTS: [string, string][] = [
  ["Product", "Dineiz, restaurant POS and billing software"],
  ["Made by", "Crosiz Technologies, Pakistan"],
  ["Built for", "Restaurants, cafés, bakeries, dhabas, food carts, cloud kitchens and multi-branch chains in Pakistan"],
  ["What it does", "Billing and receipts, table and floor management, kitchen display (KDS), inventory with recipe costing, staff shifts, reports and WhatsApp ordering"],
  ["Works offline", "Keeps billing and printing receipts when the internet drops, and syncs when it returns"],
  ["Sales tax", "Applies separate cash and card sales tax rates on each bill (for example PRA and SRB)"],
  ["Runs on", "Android phones and tablets, iPads and Windows PCs, with standard thermal receipt printers"],
  ["Plans", "Go Free (PKR 0), Go Pro (PKR 1,999/month), Starter (PKR 2,999/month), Pro (PKR 5,999/month), Enterprise (custom). 14-day free trial on paid plans"],
  ["Website", "dineiz.com"],
];

const LOGOS: [string, string][] = [
  ["Logo, for light backgrounds (PNG)", "/dineiz-logo-light-bg.png"],
  ["Logo, for dark backgrounds (PNG)", "/dineiz-logo-dark-bg.png"],
  ["Logo (SVG)", "/logo.svg"],
  ["Symbol (SVG)", "/logo-symbol.svg"],
  ["App icon (PNG)", "/dineiz-app-icon.png"],
];

export default function PressPage() {
  return (
    <section className="bg-white pt-[120px] pb-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-[40px] md:text-[52px] font-extrabold text-[#1d1d1f] leading-[1.1] tracking-tight mb-6">Dineiz press kit</h1>
        <p className="text-[19px] text-[#3a3a3c] leading-relaxed mb-12">
          Company facts, descriptions you can quote, logos and a contact for journalists, directories and partners writing about Dineiz.
        </p>

        <h2 className="text-[28px] font-bold text-[#1d1d1f] mb-4">About Dineiz (short)</h2>
        <p className="text-[17px] text-[#3a3a3c] leading-relaxed mb-8 rounded-2xl bg-[#f5f5f7] p-5">
          Dineiz is restaurant POS and billing software built in Pakistan by Crosiz Technologies. It runs billing, the kitchen display, tables, inventory and reports for restaurants, cafés, dhabas and food carts, and keeps working when the internet drops.
        </p>

        <h2 className="text-[28px] font-bold text-[#1d1d1f] mb-4">About Dineiz (long)</h2>
        <div className="text-[17px] text-[#3a3a3c] leading-relaxed mb-12 rounded-2xl bg-[#f5f5f7] p-5 space-y-4">
          <p>
            Dineiz is a restaurant point-of-sale and management system made in Pakistan by Crosiz Technologies. It is designed for the way food businesses in Pakistan work: frequent internet and power cuts, cash and card payments taxed at different rates, and owners who want support on WhatsApp.
          </p>
          <p>
            Restaurants use Dineiz to take orders and print bills, send orders to a kitchen display, manage tables, track stock with recipe costing, run staff shifts and see sales reports across branches. Small vendors and food carts can bill from an Android phone with the free Go Free plan, and full restaurants use the tablet POS on the Starter, Pro or Enterprise plans.
          </p>
        </div>

        <h2 className="text-[28px] font-bold text-[#1d1d1f] mb-4">Key facts</h2>
        <dl className="mb-12 divide-y divide-[#e5e5ea] rounded-2xl border border-[#d2d2d7]">
          {FACTS.map(([k, v]) => (
            <div key={k} className="grid sm:grid-cols-[180px_1fr] gap-1 sm:gap-4 p-4">
              <dt className="font-semibold text-[#1d1d1f]">{k}</dt>
              <dd className="text-[#3a3a3c]">{v}</dd>
            </div>
          ))}
        </dl>

        <h2 className="text-[28px] font-bold text-[#1d1d1f] mb-4">Logos</h2>
        <ul className="mb-12 space-y-2 text-[17px]">
          {LOGOS.map(([label, href]) => (
            <li key={href}><a href={href} download className="text-[#FF6B35] font-semibold hover:underline">{label}</a></li>
          ))}
        </ul>
        <p className="text-[15px] text-[#6e6e73] -mt-8 mb-12">Please write the name as “Dineiz” in text and don’t change the logo’s colors or proportions.</p>

        <h2 className="text-[28px] font-bold text-[#1d1d1f] mb-4">Press and partner contact</h2>
        <ul className="mb-12 space-y-2 text-[17px] text-[#3a3a3c]">
          <li>Email: <a href="mailto:hello@dineiz.com" className="text-[#FF6B35] font-semibold hover:underline">hello@dineiz.com</a></li>
          <li>WhatsApp: <a href="https://wa.me/923141986044" className="text-[#FF6B35] font-semibold hover:underline">+92 314 1986044</a></li>
          <li>Instagram: <a href="https://www.instagram.com/dineizofficial/" className="text-[#FF6B35] font-semibold hover:underline">@dineizofficial</a></li>
          <li>LinkedIn: <a href="https://www.linkedin.com/company/dineiz/" className="text-[#FF6B35] font-semibold hover:underline">linkedin.com/company/dineiz</a></li>
          <li>YouTube: <a href="https://youtube.com/@dineiz" className="text-[#FF6B35] font-semibold hover:underline">@dineiz</a></li>
        </ul>

        <p className="text-[17px] text-[#3a3a3c]">
          More: <Link href="/about" className="text-[#FF6B35] font-semibold hover:underline">About Dineiz</Link> ·{" "}
          <Link href="/pricing" className="text-[#FF6B35] font-semibold hover:underline">Pricing</Link> ·{" "}
          <Link href="/features" className="text-[#FF6B35] font-semibold hover:underline">Features</Link>
        </p>
      </div>
    </section>
  );
}
