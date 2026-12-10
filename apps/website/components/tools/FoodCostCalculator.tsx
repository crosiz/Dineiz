"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Plus, Trash2, MessageCircle } from "lucide-react";

type Unit = "kg" | "g" | "L" | "ml" | "pcs" | "dozen";
type Row = { id: number; name: string; buyPrice: string; buyQty: string; buyUnit: Unit; useQty: string; useUnit: Unit };

const UNITS: { value: Unit; label: string; family: "mass" | "volume" | "count"; factor: number }[] = [
  { value: "kg", label: "kg", family: "mass", factor: 1000 },
  { value: "g", label: "g", family: "mass", factor: 1 },
  { value: "L", label: "litre", family: "volume", factor: 1000 },
  { value: "ml", label: "ml", family: "volume", factor: 1 },
  { value: "pcs", label: "piece", family: "count", factor: 1 },
  { value: "dozen", label: "dozen", family: "count", factor: 12 },
];
const unitInfo = (u: Unit) => UNITS.find((x) => x.value === u)!;
const num = (s: string) => {
  const n = parseFloat(s.replace(/,/g, ""));
  return Number.isFinite(n) ? n : 0;
};
const rs = (n: number) => `Rs ${Math.round(n).toLocaleString("en-PK")}`;

function rowCost(r: Row): number | null {
  const b = unitInfo(r.buyUnit);
  const u = unitInfo(r.useUnit);
  if (b.family !== u.family) return null;
  const buyBase = num(r.buyQty) * b.factor;
  if (buyBase <= 0) return 0;
  return (num(r.buyPrice) / buyBase) * num(r.useQty) * u.factor;
}

const EXAMPLE: Row[] = [
  { id: 1, name: "Chicken", buyPrice: "750", buyQty: "1", buyUnit: "kg", useQty: "500", useUnit: "g" },
  { id: 2, name: "Tomatoes", buyPrice: "200", buyQty: "1", buyUnit: "kg", useQty: "300", useUnit: "g" },
  { id: 3, name: "Cooking oil", buyPrice: "600", buyQty: "1", buyUnit: "L", useQty: "100", useUnit: "ml" },
  { id: 4, name: "Ginger, garlic and spices", buyPrice: "60", buyQty: "1", buyUnit: "pcs", useQty: "1", useUnit: "pcs" },
  { id: 5, name: "Green chillies and coriander", buyPrice: "30", buyQty: "1", buyUnit: "pcs", useQty: "1", useUnit: "pcs" },
];

const field =
  "w-full rounded-xl border border-[#d2d2d7] bg-white px-3 py-2.5 text-[15px] text-[#1d1d1f] focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/40 focus:border-[#FF6B35]";
const label = "block text-[13px] font-semibold text-[#6e6e73] mb-1.5";
const sel =
  "w-[4.75rem] shrink-0 rounded-xl border border-[#d2d2d7] bg-white px-1.5 py-2.5 text-[15px] text-[#1d1d1f] focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/40 focus:border-[#FF6B35]";

function Verdict({ pct }: { pct: number }) {
  if (!Number.isFinite(pct) || pct <= 0) return null;
  const [text, cls] =
    pct <= 30
      ? ["Healthy", "bg-green-50 text-green-700 border-green-200"]
      : pct <= 35
        ? ["Watch it", "bg-amber-50 text-amber-700 border-amber-200"]
        : ["Too high", "bg-red-50 text-red-700 border-red-200"];
  return <span className={`inline-block rounded-full border px-2.5 py-0.5 text-[12px] font-bold ${cls}`}>{text}</span>;
}

export function FoodCostCalculator() {
  const [tab, setTab] = useState<"plate" | "period">("plate");
  const [rows, setRows] = useState<Row[]>(EXAMPLE);
  const [servings, setServings] = useState("2");
  const [extra, setExtra] = useState("20");
  const [price, setPrice] = useState("950");
  const [taxIncluded, setTaxIncluded] = useState(false);
  const [taxRate, setTaxRate] = useState("16");
  const [target, setTarget] = useState("30");

  const [opening, setOpening] = useState("250000");
  const [purchases, setPurchases] = useState("400000");
  const [closing, setClosing] = useState("200000");
  const [sales, setSales] = useState("1400000");

  const plate = useMemo(() => {
    const recipe = rows.reduce((sum, r) => sum + (rowCost(r) ?? 0), 0);
    const serv = Math.max(num(servings), 1);
    const perPlate = recipe / serv + num(extra);
    const rate = num(taxRate) / 100;
    const gross = num(price);
    const net = taxIncluded ? gross / (1 + rate) : gross;
    const pct = net > 0 ? (perPlate / net) * 100 : 0;
    const t = num(target) / 100;
    const suggestedNet = t > 0 ? perPlate / t : 0;
    return { recipe, perPlate, net, pct, profit: net - perPlate, suggestedNet, suggestedWithTax: suggestedNet * (1 + rate) };
  }, [rows, servings, extra, price, taxIncluded, taxRate, target]);

  const period = useMemo(() => {
    const cogs = num(opening) + num(purchases) - num(closing);
    const s = num(sales);
    return { cogs, pct: s > 0 ? (cogs / s) * 100 : 0 };
  }, [opening, purchases, closing, sales]);

  const update = (id: number, patch: Partial<Row>) => setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  const addRow = () =>
    setRows((rs) => [...rs, { id: Math.max(0, ...rs.map((r) => r.id)) + 1, name: "", buyPrice: "", buyQty: "1", buyUnit: "kg", useQty: "", useUnit: "g" }]);

  return (
    <div className="rounded-3xl border border-[#d2d2d7] bg-white shadow-sm overflow-hidden">
      <div className="flex border-b border-[#d2d2d7]" role="tablist" aria-label="Calculator type">
        {([
          ["plate", "Cost per plate & menu price"],
          ["period", "Monthly food cost %"],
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

      {tab === "plate" ? (
        <div className="grid lg:grid-cols-[2fr_1fr]">
          <div className="p-6 md:p-8 space-y-6">
            <div>
              <h3 className="text-[18px] font-bold text-[#1d1d1f] mb-1">1. Ingredients for one batch</h3>
              <p className="text-[14px] text-[#6e6e73] mb-4">Enter what you pay for each ingredient and how much the recipe uses. Example numbers are filled in for a chicken karahi; replace them with your own prices.</p>
              <div className="space-y-3">
                {rows.map((r) => {
                  const c = rowCost(r);
                  const fam = unitInfo(r.buyUnit).family;
                  return (
                    <div key={r.id} className="rounded-2xl border border-[#e5e5ea] bg-[#fafafa] p-3">
                      <div className="grid grid-cols-2 md:grid-cols-12 gap-2 items-end">
                        <div className="col-span-2 md:col-span-3">
                          <label className={label} htmlFor={`n${r.id}`}>Ingredient</label>
                          <input id={`n${r.id}`} className={field} value={r.name} placeholder="e.g. Chicken" onChange={(e) => update(r.id, { name: e.target.value })} />
                        </div>
                        <div className="md:col-span-2">
                          <label className={label} htmlFor={`p${r.id}`}>You pay (Rs)</label>
                          <input id={`p${r.id}`} inputMode="decimal" className={field} value={r.buyPrice} onChange={(e) => update(r.id, { buyPrice: e.target.value })} />
                        </div>
                        <div className="md:col-span-3">
                          <label className={label} htmlFor={`q${r.id}`}>For</label>
                          <div className="flex gap-1">
                            <input id={`q${r.id}`} inputMode="decimal" className={`${field} min-w-0 flex-1 px-2`} value={r.buyQty} onChange={(e) => update(r.id, { buyQty: e.target.value })} />
                            <select aria-label="Purchase unit" className={sel} value={r.buyUnit} onChange={(e) => {
                              const bu = e.target.value as Unit;
                              const sameFam = unitInfo(bu).family === unitInfo(r.useUnit).family;
                              update(r.id, { buyUnit: bu, useUnit: sameFam ? r.useUnit : bu });
                            }}>
                              {UNITS.map((u) => <option key={u.value} value={u.value}>{u.label}</option>)}
                            </select>
                          </div>
                        </div>
                        <div className="md:col-span-3">
                          <label className={label} htmlFor={`u${r.id}`}>Recipe uses</label>
                          <div className="flex gap-1">
                            <input id={`u${r.id}`} inputMode="decimal" className={`${field} min-w-0 flex-1 px-2`} value={r.useQty} onChange={(e) => update(r.id, { useQty: e.target.value })} />
                            <select aria-label="Recipe unit" className={sel} value={r.useUnit} onChange={(e) => update(r.id, { useUnit: e.target.value as Unit })}>
                              {UNITS.filter((u) => u.family === fam).map((u) => <option key={u.value} value={u.value}>{u.label}</option>)}
                            </select>
                          </div>
                        </div>
                        <div className="col-span-2 md:col-span-1 flex items-center justify-between md:justify-end gap-2 pb-2">
                          <span className="text-[14px] font-bold text-[#1d1d1f] md:hidden">{c === null ? "—" : rs(c)}</span>
                          <button type="button" aria-label={`Remove ${r.name || "ingredient"}`} onClick={() => setRows((rs) => rs.filter((x) => x.id !== r.id))} className="p-2 rounded-lg text-[#6e6e73] hover:text-red-600 hover:bg-red-50">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                      <p className="hidden md:block text-right text-[13px] text-[#6e6e73] mt-1">Cost in recipe: <strong className="text-[#1d1d1f]">{c === null ? "—" : rs(c)}</strong></p>
                    </div>
                  );
                })}
              </div>
              <button type="button" onClick={addRow} className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#d2d2d7] px-4 py-2 text-[14px] font-semibold text-[#1d1d1f] hover:border-[#1d1d1f]">
                <Plus size={15} /> Add ingredient
              </button>
            </div>

            <div>
              <h3 className="text-[18px] font-bold text-[#1d1d1f] mb-3">2. Plates and price</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={label} htmlFor="servings">Plates this batch makes</label>
                  <input id="servings" inputMode="numeric" className={field} value={servings} onChange={(e) => setServings(e.target.value)} />
                </div>
                <div>
                  <label className={label} htmlFor="extra">Extra cost per plate (Rs): packaging, naan, salad</label>
                  <input id="extra" inputMode="decimal" className={field} value={extra} onChange={(e) => setExtra(e.target.value)} />
                </div>
                <div>
                  <label className={label} htmlFor="price">Your menu price per plate (Rs)</label>
                  <input id="price" inputMode="decimal" className={field} value={price} onChange={(e) => setPrice(e.target.value)} />
                </div>
                <div>
                  <label className={label} htmlFor="target">Target food cost (%)</label>
                  <input id="target" inputMode="decimal" className={field} value={target} onChange={(e) => setTarget(e.target.value)} />
                </div>
              </div>
              <label className="mt-4 flex items-start gap-3 text-[14px] text-[#1d1d1f]">
                <input type="checkbox" className="mt-1 h-4 w-4 accent-[#FF6B35]" checked={taxIncluded} onChange={(e) => setTaxIncluded(e.target.checked)} />
                <span>
                  My menu price already includes sales tax at
                  <input aria-label="Sales tax rate" inputMode="decimal" className="mx-2 w-16 rounded-lg border border-[#d2d2d7] px-2 py-1 text-center" value={taxRate} onChange={(e) => setTaxRate(e.target.value)} />%
                  <span className="block text-[13px] text-[#6e6e73]">Food cost % should be worked out on the price before tax.</span>
                </span>
              </label>
            </div>
          </div>

          <div className="bg-[#1d1d1f] text-white p-6 md:p-8 flex flex-col gap-5" aria-live="polite">
            <div>
              <p className="text-[13px] font-semibold text-gray-400">Food cost per plate</p>
              <p className="text-[40px] font-extrabold leading-tight">{rs(plate.perPlate)}</p>
              <p className="text-[13px] text-gray-400">Batch cost {rs(plate.recipe)} ÷ {Math.max(num(servings), 1)} plates + extras</p>
            </div>
            <div className="border-t border-white/10 pt-5">
              <p className="text-[13px] font-semibold text-gray-400">Food cost %</p>
              <div className="flex items-center gap-3">
                <p className="text-[40px] font-extrabold leading-tight">{plate.pct > 0 ? `${plate.pct.toFixed(1)}%` : "—"}</p>
                <Verdict pct={plate.pct} />
              </div>
              <p className="text-[13px] text-gray-400">Gross profit per plate: <strong className="text-white">{rs(plate.profit)}</strong>{taxIncluded ? ` (on ${rs(plate.net)} before tax)` : ""}</p>
            </div>
            <div className="border-t border-white/10 pt-5">
              <p className="text-[13px] font-semibold text-gray-400">Price for a {num(target) || 0}% food cost</p>
              <p className="text-[32px] font-extrabold leading-tight text-[#FF8A5C]">{plate.suggestedNet > 0 ? rs(plate.suggestedNet) : "—"}</p>
              {taxIncluded && plate.suggestedNet > 0 && <p className="text-[13px] text-gray-400">{rs(plate.suggestedWithTax)} with {num(taxRate)}% tax included</p>}
            </div>
            <div className="mt-auto rounded-2xl bg-white/5 border border-white/10 p-4 text-[14px] text-gray-300">
              Dineiz Pro keeps recipe costs and stock up to date on every bill, so this number never goes stale.
              <div className="mt-3 flex flex-wrap gap-2">
                <Link href="/pricing" className="rounded-full bg-[#FF6B35] px-4 py-2 font-semibold text-white hover:bg-[#e65a25]">See plans</Link>
                <a href="https://wa.me/923141986044?text=Food%20cost%20calculator%20se%20aya%20hoon%2C%20Dineiz%20demo%20chahiye" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 font-semibold text-white hover:border-white">
                  <MessageCircle size={14} /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid lg:grid-cols-[1.6fr_1fr]">
          <div className="p-6 md:p-8">
            <h3 className="text-[18px] font-bold text-[#1d1d1f] mb-1">Food cost % for a week or month</h3>
            <p className="text-[14px] text-[#6e6e73] mb-5">Use stock values and food sales from the same period. Leave out drinks, packaging and cleaning supplies unless you want them counted.</p>
            <div className="grid sm:grid-cols-2 gap-4">
              {([
                ["opening", "Opening stock value (Rs)", opening, setOpening],
                ["purchases", "Food purchases in the period (Rs)", purchases, setPurchases],
                ["closing", "Closing stock value (Rs)", closing, setClosing],
                ["sales", "Food sales in the period, before tax (Rs)", sales, setSales],
              ] as const).map(([id, l, v, set]) => (
                <div key={id}>
                  <label className={label} htmlFor={id}>{l}</label>
                  <input id={id} inputMode="decimal" className={field} value={v} onChange={(e) => set(e.target.value)} />
                </div>
              ))}
            </div>
          </div>
          <div className="bg-[#1d1d1f] text-white p-6 md:p-8 flex flex-col gap-5" aria-live="polite">
            <div>
              <p className="text-[13px] font-semibold text-gray-400">Cost of food used</p>
              <p className="text-[40px] font-extrabold leading-tight">{rs(period.cogs)}</p>
              <p className="text-[13px] text-gray-400">Opening + purchases − closing</p>
            </div>
            <div className="border-t border-white/10 pt-5">
              <p className="text-[13px] font-semibold text-gray-400">Food cost %</p>
              <div className="flex items-center gap-3">
                <p className="text-[40px] font-extrabold leading-tight">{period.pct > 0 ? `${period.pct.toFixed(1)}%` : "—"}</p>
                <Verdict pct={period.pct} />
              </div>
            </div>
            <div className="mt-auto rounded-2xl bg-white/5 border border-white/10 p-4 text-[14px] text-gray-300">
              If this is higher than the plate-by-plate number, the gap is usually waste, theft or portions that drift. Dineiz tracks stock against every sale so you can see where it goes.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
