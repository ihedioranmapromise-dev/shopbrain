"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Check, Link2, ShoppingBag } from "lucide-react";
import { Logo } from "@/components/Logo";
import { useDemo } from "@/lib/DemoContext";

export default function StorefrontPage() {
  const { stock, pushPending, industryLabel } = useDemo();
  const sellable = stock.filter((s) => s.sellable);
  const [mode, setMode] = useState<"catalog" | "quick">("catalog");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [ordered, setOrdered] = useState(false);

  function add(id: string) {
    setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
  }

  function placeOrder() {
    const lines = sellable.filter((s) => cart[s.id]);
    const title =
      mode === "quick"
        ? "Quick request · customer link"
        : "Customer order · catalog link";
    pushPending({
      id: `cust-${Date.now()}`,
      type: "customer",
      store: "shop-a",
      staff: "Buyer · storefront",
      title,
      detail: `${lines.map((l) => `${l.name} ×${cart[l.id]}`).join(", ")} · reserved until you confirm`,
      amount: "₦ (demo)",
      payTag: "transfer",
      voiceNote: false,
      voiceLabel: "",
      time: "just now",
      anomaly: null,
    });
    setOrdered(true);
    setCart({});
  }

  if (ordered) {
    return (
      <main className="px-4 pt-6">
        <Logo size="sm" />
        <h1 className="mt-4 text-xl font-semibold">Order reserved</h1>
        <p className="mt-2 text-sm text-mute">
          Stock is <span className="text-white">not</span> permanently deducted until the owner Approves.
          This stops double-selling while the order waits.
        </p>
        <Link href="/" className="btn btn-primary mt-6 w-full">
          Owner: open Approval Queue
        </Link>
        <button type="button" className="btn btn-ghost mt-2 w-full" onClick={() => setOrdered(false)}>
          Browse again
        </button>
      </main>
    );
  }

  return (
    <main className="px-4 pt-5 pb-8">
      <Link href="/" className="inline-flex items-center gap-1 text-sm text-mute">
        <ArrowLeft size={16} /> Owner home
      </Link>

      <div className="mt-4 flex items-center justify-between">
        <Logo size="sm" href="" />
        <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-medium text-accent">
          Customer view
        </span>
      </div>
      <h1 className="mt-3 text-xl font-semibold">Explore local shops</h1>
      <p className="text-sm text-mute">{industryLabel} · approved / sellable items only</p>

      <div className="mt-4 flex gap-2">
        <button
          type="button"
          onClick={() => setMode("catalog")}
          className={`flex-1 rounded-xl py-2 text-xs font-semibold ${
            mode === "catalog" ? "bg-accent text-ink" : "border border-line text-mute"
          }`}
        >
          Catalog link
        </button>
        <button
          type="button"
          onClick={() => setMode("quick")}
          className={`flex-1 rounded-xl py-2 text-xs font-semibold ${
            mode === "quick" ? "bg-accent text-ink" : "border border-line text-mute"
          }`}
        >
          Quick request
        </button>
      </div>
      <p className="mt-2 text-[11px] text-mute">
        {mode === "catalog"
          ? "Buyer browses and builds an order."
          : "Pre-selected style — fast confirm for known buyers."}
      </p>

      <div className="mt-4 space-y-2">
        {(mode === "quick" ? sellable.slice(0, 2) : sellable).map((s) => (
          <div key={s.id} className="card flex items-center gap-3 p-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <ShoppingBag size={20} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium">{s.name}</p>
              <p className="text-xs text-mute">
                {s.price} · {s.qty} {s.unit} avail.
              </p>
            </div>
            <button
              type="button"
              onClick={() => add(s.id)}
              className="rounded-lg bg-accent/20 px-2.5 py-1.5 text-xs font-semibold text-accent"
            >
              {cart[s.id] ? `×${cart[s.id]}` : "Add"}
            </button>
          </div>
        ))}
      </div>

      <button
        type="button"
        disabled={!Object.keys(cart).length}
        onClick={placeOrder}
        className="btn btn-primary mt-5 w-full disabled:opacity-40"
      >
        <Check size={16} /> Confirm order (reserve)
      </button>
      <p className="mt-2 flex items-center justify-center gap-1 text-[11px] text-mute">
        <Link2 size={12} /> Shareable link · owner still Approves
      </p>
    </main>
  );
}
