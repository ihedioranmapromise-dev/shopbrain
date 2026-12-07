"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  Lock,
  Printer,
  Receipt,
  ShoppingCart,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { useDemo } from "@/lib/DemoContext";

export default function DeskPage() {
  const { industryLabel, stock, salesToday, addSale, dayApproved } = useDemo();
  const [itemId, setItemId] = useState(stock[0]?.id ?? "");
  const [pay, setPay] = useState("Cash");
  const [msg, setMsg] = useState<string | null>(null);
  const [lastReceipt, setLastReceipt] = useState<null | {
    item: string;
    amount: string;
    pay: string;
    no: string;
  }>(null);

  const selected = stock.find((s) => s.id === itemId) ?? stock[0];

  function sell() {
    if (!selected) return;
    const res = addSale(selected.id, pay);
    if (!res.ok) {
      setMsg(res.reason || "Cannot sell");
      setLastReceipt(null);
      return;
    }
    setMsg(null);
    setLastReceipt({
      item: selected.name,
      amount: selected.price,
      pay,
      no: `SB-${String(Math.floor(Math.random() * 9000) + 1000)}`,
    });
  }

  return (
    <main className="min-h-screen bg-[#0a0c10] text-[#e8ecf4]">
      {/* Desktop-style top bar */}
      <header className="border-b border-line bg-[#0e1218]">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-xs text-mute">
              <ArrowLeft size={14} className="inline" /> Hub
            </Link>
            <Logo size="sm" href="" />
            <span className="hidden text-xs text-mute sm:inline">Desk · {industryLabel}</span>
          </div>
          <div className="flex items-center gap-3 text-xs">
            {dayApproved && (
              <span className="rounded-full bg-good/15 px-2 py-1 text-good">Day closed</span>
            )}
            <Link href="/phone" className="font-medium text-accent">
              Owner phone →
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-5xl gap-4 px-4 py-6 lg:grid-cols-[1fr_320px]">
        {/* Main desk */}
        <div className="space-y-4">
          <section className="rounded-xl border border-line bg-[#12161e] p-4">
            <h1 className="text-lg font-semibold tracking-tight">Sales desk</h1>
            <p className="mt-1 text-sm text-mute">
              Serious layout for the counter. Locks from the owner phone apply here.
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <label className="text-xs text-mute">
                Item
                <select
                  className="mt-1 w-full rounded-lg border border-line bg-ink px-3 py-2.5 text-sm"
                  value={selected?.id}
                  onChange={(e) => setItemId(e.target.value)}
                >
                  {stock.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.qty} {s.unit})
                      {s.locked ? " — LOCKED" : ""}
                    </option>
                  ))}
                </select>
              </label>
              <label className="text-xs text-mute">
                Payment
                <select
                  className="mt-1 w-full rounded-lg border border-line bg-ink px-3 py-2.5 text-sm"
                  value={pay}
                  onChange={(e) => setPay(e.target.value)}
                >
                  <option>Cash</option>
                  <option>Transfer</option>
                  <option>Credit</option>
                </select>
              </label>
            </div>

            {selected?.locked && (
              <p className="mt-3 flex items-center gap-2 rounded-lg border border-warn/40 bg-warn/10 px-3 py-2 text-sm text-warn">
                <Lock size={14} /> Owner locked this item on the phone — cannot sell
              </p>
            )}

            <button
              type="button"
              className="btn btn-primary mt-4 gap-2"
              onClick={sell}
              disabled={!!selected?.locked || dayApproved}
            >
              <ShoppingCart size={16} /> Record sale
            </button>
            {msg && <p className="mt-2 text-sm text-warn">{msg}</p>}
          </section>

          <section className="rounded-xl border border-line bg-[#12161e] p-4">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-semibold">Today’s sales</h2>
              <span className="text-xs text-mute">{salesToday.length} lines</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="text-xs text-mute">
                  <tr className="border-b border-line">
                    <th className="py-2 pr-2 font-medium">Item</th>
                    <th className="py-2 pr-2 font-medium">Pay</th>
                    <th className="py-2 pr-2 font-medium">Staff</th>
                    <th className="py-2 text-right font-medium">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {salesToday.map((s) => (
                    <tr key={s.id} className="border-b border-line/60">
                      <td className="py-2.5 pr-2">{s.item}</td>
                      <td className="py-2.5 pr-2 text-mute">{s.pay}</td>
                      <td className="py-2.5 pr-2 text-mute">{s.staff}</td>
                      <td className="py-2.5 text-right font-medium">{s.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-xl border border-line bg-[#12161e] p-4">
            <h2 className="text-sm font-semibold">Stock board</h2>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {stock.map((s) => (
                <div
                  key={s.id}
                  className={`rounded-lg border px-3 py-2 ${
                    s.locked ? "border-warn/40 bg-warn/5" : "border-line"
                  }`}
                >
                  <p className="text-sm font-medium">
                    {s.name}{" "}
                    {s.locked && (
                      <Lock size={12} className="inline text-warn" />
                    )}
                  </p>
                  <p className="text-xs text-mute">
                    {s.qty} {s.unit} · {s.price}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Receipt panel */}
        <aside className="space-y-4">
          <div className="rounded-xl border border-line bg-[#12161e] p-4">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Receipt size={16} className="text-accent" /> Receipt
            </div>
            {lastReceipt ? (
              <div className="mt-4 rounded-lg border border-dashed border-line bg-ink p-4 font-mono text-xs">
                <p className="text-center text-sm font-semibold">ShopBrain Receipt</p>
                <p className="mt-1 text-center text-mute">{lastReceipt.no}</p>
                <div className="my-3 border-t border-line" />
                <p>{lastReceipt.item}</p>
                <p className="text-mute">{lastReceipt.pay}</p>
                <p className="mt-2 text-right text-sm font-semibold">{lastReceipt.amount}</p>
                <div className="my-3 border-t border-line" />
                <p className="text-center text-[10px] text-mute">Demo print preview</p>
              </div>
            ) : (
              <p className="mt-3 text-sm text-mute">Record a sale to preview receipt</p>
            )}
            <button type="button" className="btn btn-ghost mt-3 w-full gap-2" disabled={!lastReceipt}>
              <Printer size={14} /> Print receipt
            </button>
          </div>

          <div className="rounded-xl border border-line bg-[#12161e] p-4 text-sm text-mute">
            <p className="font-medium text-white">Desk tools (v1 map)</p>
            <ul className="mt-2 list-inside list-disc space-y-1 text-xs">
              <li>Sales + payment type</li>
              <li>Stock board</li>
              <li>Receipt + print</li>
              <li>Respects owner locks</li>
              <li>Day closed when owner Approves</li>
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
}
