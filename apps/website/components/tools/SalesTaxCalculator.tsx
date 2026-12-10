"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type Preset = { id: string; label: string; authority: string; cash: number; card: number };
const PRESETS: Preset[] = [
  { id: "punjab", label: "Punjab", authority: "PRA", cash: 16, card: 8 },
  { id: "sindh", label: "Sindh", authority: "SRB", cash: 15, card: 8 },
  { id: "custom", label: "Other / custom rates", authority: "your tax authority", cash: 16, card: 8 },
];

const num = (s: string) => {
  const n = parseFloat(s.replace(/,/g, ""));
  return Number.isFinite(n) ? n : 0;
};
const rs = (n: number) => `Rs ${Math.round(n).toLocaleString("en-PK")}`;
const field =
  "w-full rounded-xl border border-[#d2d2d7] bg-white px-3 py-2.5 text-[15px] text-[#1d1d1f] focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/40 focus:border-[#FF6B35]";
const label = "block text-[13px] font-semibold text-[#6e6e73] mb-1.5";

export function SalesTaxCalculator() {
  const [tab, setTab] = useState<"bill" | "month">("bill");
  const [presetId, setPresetId] = useState("punjab");
  const preset = PRESETS.find((p) => p.id === presetId)!;
  const [cashRate, setCashRate] = useState(String(preset.cash));
  const [cardRate, setCardRate] = useState(String(preset.card));
  const [amount, setAmount] = useState("3500");
  const [inclusive, setInclusive] = useState(false);
  const [cashSales, setCashSales] = useState("900000");
  const [cardSales, setCardSales] = useState("600000");
  const [salesInclusive, setSalesInclusive] = useState(true);

  const choose = (id: string) => {
    const p = PRESETS.find((x) => x.id === id)!;
    setPresetId(id);
    setCashRate(String(p.cash));
    setCardRate(String(p.card));
  };

  const bill = useMemo(() => {
    const a = num(amount);
    const calc = (r: number) => {
      const rate = r / 100;
      const base = inclusive ? a / (1 + rate) : a;
      const tax = base * rate;
      return { base, tax, total: base + tax };
    };
    const cash = calc(num(cashRate));
    const card = calc(num(cardRate));
    return { cash, card, saving: cash.total - card.total };
  }, [amount, inclusive, cashRate, cardRate]);

  const month = useMemo(() => {
    const split = (gross: number, r: number) => {
      const rate = r / 100;
      const base = salesInclusive ? gross / (1 + rate) : gross;
      return { base, tax: base * rate };
    };
    const c = split(num(cashSales), num(cashRate));
    const d = split(num(cardSales), num(cardRate));
    return { c, d, tax: c.tax + d.tax, net: c.base + d.base };
  }, [cashSales, cardSales, cashRate, cardRate, salesInclusive]);

  return (
    <div className="rounded-3xl border border-[#d2d2d7] bg-white shadow-sm overflow-hidden">
      <div className="flex border-b border-[#d2d2d7]" role="tablist" aria-label="Calculator type">
        {([
          ["bill", "Tax on one bill"],
          ["month", "Tax for the month"],
        ] as const).map(([k, t]) => (
          <button
            key={k}
            role="tab"
            aria-selected={tab === k}
            onClick={() => setTab(k)}
            className={`flex-1 px-4 py-4 text-[15px] font-bold transition-colors ${tab === k ? "bg-white text-[#1d1d1f] border-b-2 border-[#FF6B35]" : "bg-[#f5f5f7] text-[#6e6e73] hover:text-[#1d1d1f]"}`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1.4fr_1fr]">
        <div className="p-6 md:p-8 space-y-6">
          <div>
            <h3 className="text-[18px] font-bold text-[#1d1d1f] mb-3">1. Your province and rates</h3>
            <div className="flex flex-wrap gap-2 mb-4">
              {PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => choose(p.id)}
                  aria-pressed={presetId === p.id}
                  className={`rounded-full border px-4 py-2 text-[14px] font-semibold ${presetId === p.id ? "border-[#FF6B35] bg-[#FF6B35]/10 text-[#1d1d1f]" : "border-[#d2d2d7] text-[#6e6e73] hover:border-[#1d1d1f]"}`}
                >
                  {p.label}{p.id !== "custom" ? ` (${p.authority})` : ""}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={label} htmlFor="cashRate">Cash rate (%)</label>
                <input id="cashRate" inputMode="decimal" className={field} value={cashRate} onChange={(e) => { setCashRate(e.target.value); setPresetId("custom"); }} />
              </div>
              <div>
                <label className={label} htmlFor="cardRate">Card / digital rate (%)</label>
                <input id="cardRate" inputMode="decimal" className={field} value={cardRate} onChange={(e) => { setCardRate(e.target.value); setPresetId("custom"); }} />
              </div>
            </div>
            <p className="mt-2 text-[13px] text-[#6e6e73]">Rates change. Confirm the current rate for your setup with your tax authority before you file.</p>
          </div>

          {tab === "bill" ? (
            <div>
              <h3 className="text-[18px] font-bold text-[#1d1d1f] mb-3">2. The bill</h3>
              <label className={label} htmlFor="amount">Bill amount (Rs)</label>
              <input id="amount" inputMode="decimal" className={field} value={amount} onChange={(e) => setAmount(e.target.value)} />
              <label className="mt-4 flex items-center gap-3 text-[14px] text-[#1d1d1f]">
                <input type="checkbox" className="h-4 w-4 accent-[#FF6B35]" checked={inclusive} onChange={(e) => setInclusive(e.target.checked)} />
                This amount already includes sales tax
              </label>
            </div>
          ) : (
            <div>
              <h3 className="text-[18px] font-bold text-[#1d1d1f] mb-3">2. Your sales for the month</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={label} htmlFor="cashSales">Cash sales (Rs)</label>
                  <input id="cashSales" inputMode="decimal" className={field} value={cashSales} onChange={(e) => setCashSales(e.target.value)} />
                </div>
                <div>
                  <label className={label} htmlFor="cardSales">Card and digital sales (Rs)</label>
                  <input id="cardSales" inputMode="decimal" className={field} value={cardSales} onChange={(e) => setCardSales(e.target.value)} />
                </div>
              </div>
              <label className="mt-4 flex items-center gap-3 text-[14px] text-[#1d1d1f]">
                <input type="checkbox" className="h-4 w-4 accent-[#FF6B35]" checked={salesInclusive} onChange={(e) => setSalesInclusive(e.target.checked)} />
                These totals include the sales tax customers paid
              </label>
            </div>
          )}
        </div>

        <div className="bg-[#1d1d1f] text-white p-6 md:p-8 flex flex-col gap-5" aria-live="polite">
          {tab === "bill" ? (
            <>
              <div>
                <p className="text-[13px] font-semibold text-gray-400">Paid in cash ({num(cashRate)}%)</p>
                <p className="text-[36px] font-extrabold leading-tight">{rs(bill.cash.total)}</p>
                <p className="text-[13px] text-gray-400">Food {rs(bill.cash.base)} + tax {rs(bill.cash.tax)}</p>
              </div>
              <div className="border-t border-white/10 pt-5">
                <p className="text-[13px] font-semibold text-gray-400">Paid by card or wallet ({num(cardRate)}%)</p>
                <p className="text-[36px] font-extrabold leading-tight">{rs(bill.card.total)}</p>
                <p className="text-[13px] text-gray-400">Food {rs(bill.card.base)} + tax {rs(bill.card.tax)}</p>
              </div>
              <div className="border-t border-white/10 pt-5">
                <p className="text-[13px] font-semibold text-gray-400">Customer saves by paying with card</p>
                <p className="text-[32px] font-extrabold leading-tight text-[#FF8A5C]">{bill.saving > 0 ? rs(bill.saving) : "Rs 0"}</p>
              </div>
            </>
          ) : (
            <>
              <div>
                <p className="text-[13px] font-semibold text-gray-400">Sales tax collected this month</p>
                <p className="text-[36px] font-extrabold leading-tight">{rs(month.tax)}</p>
                <p className="text-[13px] text-gray-400">Cash {rs(month.c.tax)} + card {rs(month.d.tax)}</p>
              </div>
              <div className="border-t border-white/10 pt-5">
                <p className="text-[13px] font-semibold text-gray-400">Sales before tax</p>
                <p className="text-[32px] font-extrabold leading-tight">{rs(month.net)}</p>
              </div>
            </>
          )}
          <div className="mt-auto rounded-2xl bg-white/5 border border-white/10 p-4 text-[14px] text-gray-300">
            Dineiz applies the right cash or card rate on every bill and shows the tax on the receipt, so month-end numbers are ready.
            <div className="mt-3"><Link href="/pricing" className="inline-block rounded-full bg-[#FF6B35] px-4 py-2 font-semibold text-white hover:bg-[#e65a25]">See plans</Link></div>
          </div>
        </div>
      </div>
    </div>
  );
}
