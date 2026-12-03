"use client";

import Link from "next/link";
import { AlertTriangle, Camera, Mic, Package, Plus } from "lucide-react";
import { stores } from "@/lib/demo-data";
import { useDemo } from "@/lib/DemoContext";

export default function StockPage() {
  const { stock } = useDemo();
  const low = stock.filter((s) => s.low);
  const storeName = (id: string) => stores.find((x) => x.id === id)?.name ?? id;

  return (
    <main className="px-4 pt-6">
      <header className="mb-5">
        <h1 className="text-xl font-semibold">Stock</h1>
        <p className="mt-1 text-sm text-mute">Add · adjust · sellable lines on storefront</p>
      </header>

      {low.length > 0 && (
        <div className="card mb-4 flex gap-3 border-warn/30 p-3">
          <AlertTriangle className="shrink-0 text-warn" size={18} />
          <div>
            <p className="text-sm font-medium">{low.length} lines low</p>
            <p className="text-xs text-mute">{low.map((l) => l.name).join(" · ")}</p>
          </div>
        </div>
      )}

      <div className="mb-4 grid grid-cols-2 gap-2">
        <Link href="/stock/add" className="btn btn-primary">
          <Plus size={16} /> Add stock
        </Link>
        <Link href="/stock/adjust?mode=voice" className="btn btn-ghost">
          <Mic size={16} /> Speak adjust
        </Link>
      </div>
      <Link href="/stock/adjust?mode=snap" className="btn btn-ghost mb-4 w-full">
        <Camera size={16} /> Snap adjust
      </Link>

      <div className="space-y-2">
        {stock.map((s) => (
          <div key={s.id} className="card flex items-center gap-3 p-3">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                s.low ? "border-warn/40 bg-warn/10 text-warn" : "border-line bg-panel text-accent"
              }`}
            >
              <Package size={18} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{s.name}</p>
              <p className="truncate text-[11px] text-mute">
                {s.sku} · {storeName(s.store)}
                {s.sellable ? " · on storefront" : " · internal"}
              </p>
            </div>
            <div className="text-right">
              <p className={`text-sm font-semibold ${s.low ? "text-warn" : ""}`}>{s.qty}</p>
              <p className="text-[10px] text-mute">{s.unit}</p>
            </div>
          </div>
        ))}
      </div>

      <Link href="/c" className="btn btn-ghost mt-5 w-full">
        Preview customer storefront
      </Link>
    </main>
  );
}
