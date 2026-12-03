"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { useDemo } from "@/lib/DemoContext";
import { stores } from "@/lib/demo-data";

export default function LogSalePage() {
  const { offline, pushPending, stock } = useDemo();
  const [item, setItem] = useState(stock[0]?.name ?? "");
  const [amount, setAmount] = useState("84000");
  const [store, setStore] = useState(stores[0].id);
  const [pay, setPay] = useState<"cash" | "transfer" | "credit">("cash");
  const [done, setDone] = useState(false);

  function submit() {
    const n = Number(amount.replace(/\D/g, "")) || 0;
    pushPending({
      id: `sale-${Date.now()}`,
      type: "sale",
      store: store as "shop-a" | "shop-b" | "warehouse",
      staff: offline ? "Worker · offline" : "Emeka",
      title: `Sale · ${item}`,
      detail: `Goods out only after you Approve · ${pay}`,
      amount: `₦${n.toLocaleString("en-NG")}`,
      payTag: pay,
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
        <h1 className="text-xl font-semibold">Sale in the queue</h1>
        <p className="mt-2 text-sm text-mute">
          Money and stock do not change until you Approve.
          {offline && " Saved offline first."}
        </p>
        <Link href="/" className="btn btn-primary mt-6 w-full">
          Open Approval Queue
        </Link>
      </main>
    );
  }

  return (
    <main className="px-4 pt-6">
      <Link href="/" className="inline-flex items-center gap-1 text-sm text-mute">
        <ArrowLeft size={16} /> Queue
      </Link>
      <h1 className="mt-4 text-xl font-semibold">Log sale</h1>
      <p className="mt-1 text-sm text-mute">Worker step → Pending → owner Approves</p>

      {offline && (
        <p className="mt-3 rounded-xl border border-warn/40 bg-warn/10 px-3 py-2 text-xs text-warn">
          Offline — sale saves locally, then syncs to your queue.
        </p>
      )}

      <div className="card mt-5 space-y-4 p-4">
        <label className="block text-xs text-mute">
          Item
          <select
            className="mt-1 w-full rounded-xl border border-line bg-ink px-3 py-2.5 text-sm"
            value={item}
            onChange={(e) => setItem(e.target.value)}
          >
            {stock.map((s) => (
              <option key={s.id} value={s.name}>
                {s.name}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-xs text-mute">
          Amount (₦)
          <input
            className="mt-1 w-full rounded-xl border border-line bg-ink px-3 py-2.5 text-sm"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            inputMode="numeric"
          />
        </label>
        <label className="block text-xs text-mute">
          Store
          <select
            className="mt-1 w-full rounded-xl border border-line bg-ink px-3 py-2.5 text-sm"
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
        <div className="flex gap-2">
          {(["cash", "transfer", "credit"] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPay(p)}
              className={`flex-1 rounded-xl py-2 text-xs font-medium capitalize ${
                pay === p ? "bg-accent text-ink" : "border border-line text-mute"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <button type="button" className="btn btn-primary mt-5 w-full" onClick={submit}>
        <ShieldCheck size={16} /> Send to Approval Queue
      </button>
    </main>
  );
}
