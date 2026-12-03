"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, Package } from "lucide-react";
import { useDemo } from "@/lib/DemoContext";
import { stores } from "@/lib/demo-data";

export default function AddStockPage() {
  const router = useRouter();
  const { offline, pushPending, stock } = useDemo();
  const [name, setName] = useState(stock[0]?.name ?? "");
  const [qty, setQty] = useState("8");
  const [store, setStore] = useState(stores[0].id);
  const [done, setDone] = useState(false);

  function submit() {
    pushPending({
      id: `add-${Date.now()}`,
      type: "stock_add",
      store: store as "shop-a" | "shop-b" | "warehouse",
      staff: offline ? "Worker · offline" : "Blessing",
      title: `Add stock · ${name}`,
      detail: `+${qty} · waiting your OK before books update`,
      voiceNote: false,
      voiceLabel: "",
      time: "just now",
      syncedFromOffline: offline,
      anomaly: null,
    });
    setDone(true);
  }

  if (done) {
    return (
      <main className="px-4 pt-6">
        <h1 className="text-xl font-semibold">Sent to Approval Queue</h1>
        <p className="mt-2 text-sm text-mute">
          Stock does <span className="text-white">not</span> change until you Approve on Home / Pending.
          {offline && " Marked as saved offline — will show as synced when network returns."}
        </p>
        <Link href="/" className="btn btn-primary mt-6 w-full">
          Open Approval Queue
        </Link>
        <button type="button" className="btn btn-ghost mt-2 w-full" onClick={() => router.push("/stock")}>
          Back to stock
        </button>
      </main>
    );
  }

  return (
    <main className="px-4 pt-6">
      <Link href="/stock" className="inline-flex items-center gap-1 text-sm text-mute">
        <ArrowLeft size={16} /> Stock
      </Link>
      <h1 className="mt-4 text-xl font-semibold">Add stock</h1>
      <p className="mt-1 text-sm text-mute">Step: propose → Pending → you Approve → books update</p>

      {offline && (
        <p className="mt-3 rounded-xl border border-warn/40 bg-warn/10 px-3 py-2 text-xs text-warn">
          Offline mode — this will save on the phone and sync into your queue later.
        </p>
      )}

      <div className="card mt-5 space-y-4 p-4">
        <label className="block text-xs text-mute">
          Item
          <select
            className="mt-1 w-full rounded-xl border border-line bg-ink px-3 py-2.5 text-sm text-white"
            value={name}
            onChange={(e) => setName(e.target.value)}
          >
            {stock.map((s) => (
              <option key={s.id} value={s.name}>
                {s.name}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-xs text-mute">
          Quantity to add
          <input
            className="mt-1 w-full rounded-xl border border-line bg-ink px-3 py-2.5 text-sm text-white"
            value={qty}
            onChange={(e) => setQty(e.target.value)}
            inputMode="numeric"
          />
        </label>
        <label className="block text-xs text-mute">
          Store
          <select
            className="mt-1 w-full rounded-xl border border-line bg-ink px-3 py-2.5 text-sm text-white"
            value={store}
            onChange={(e) => setStore(e.target.value as typeof store)}
          >
            {stores.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <button type="button" className="btn btn-primary mt-5 w-full" onClick={submit}>
        <Package size={16} /> Send to Approval Queue
      </button>
      <p className="mt-3 text-center text-[11px] text-mute">Does not change stock until owner Approves</p>
    </main>
  );
}
