"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { AlertTriangle, ArrowLeft, Check, X } from "lucide-react";
import { useDemo } from "@/lib/DemoContext";

export default function PendingDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { queue, removePending } = useDemo();
  const item = queue.find((p) => p.id === id);
  const [pin, setPin] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  if (!item) {
    return (
      <main className="px-4 pt-6">
        <p className="text-sm text-mute">Item not found or already handled.</p>
        <Link href="/" className="btn btn-primary mt-4 w-full">
          Back to queue
        </Link>
      </main>
    );
  }

  function act(kind: "approve" | "reject") {
    if (pin !== "1234" && pin !== "0000") {
      setMsg("Demo PIN: 1234");
      return;
    }
    removePending(item!.id);
    setMsg(kind === "approve" ? "Approved — now in official books" : "Rejected — does not count");
    setTimeout(() => router.push("/"), 900);
  }

  return (
    <main className="px-4 pt-6">
      <Link href="/" className="inline-flex items-center gap-1 text-sm text-mute">
        <ArrowLeft size={16} /> Queue
      </Link>

      <p className="mt-4 text-xs font-medium uppercase tracking-wide text-warn">Pending approval</p>
      <h1 className="mt-1 text-xl font-semibold">{item.title}</h1>
      <p className="mt-2 text-sm text-mute">{item.detail}</p>
      {item.amount && <p className="mt-2 text-lg font-semibold text-good">{item.amount}</p>}
      <p className="mt-1 text-xs text-mute">
        {item.staff} · {item.time}
        {item.payTag ? ` · ${item.payTag}` : ""}
      </p>

      {item.syncedFromOffline && (
        <p className="mt-3 rounded-xl border border-accent/30 bg-accent/10 px-3 py-2 text-xs text-accent">
          Saved offline on shop phone — synced into your queue
        </p>
      )}
      {item.anomalyNote && (
        <p className="mt-3 flex gap-2 rounded-xl border border-warn/40 bg-warn/10 px-3 py-2 text-xs text-warn">
          <AlertTriangle size={14} className="shrink-0" /> {item.anomalyNote}
        </p>
      )}
      {item.voiceNote && item.voiceLabel && (
        <p className="mt-3 rounded-xl border border-line px-3 py-2 text-xs text-mute">{item.voiceLabel}</p>
      )}

      <label className="mt-6 block text-xs text-mute">
        Owner PIN (demo: 1234)
        <input
          className="mt-1 w-full rounded-xl border border-line bg-ink px-3 py-2.5 text-sm tracking-widest"
          value={pin}
          onChange={(e) => setPin(e.target.value)}
          inputMode="numeric"
          placeholder="••••"
        />
      </label>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <button type="button" className="btn btn-good" onClick={() => act("approve")}>
          <Check size={16} /> Approve
        </button>
        <button type="button" className="btn btn-bad" onClick={() => act("reject")}>
          <X size={16} /> Reject
        </button>
      </div>
      {msg && <p className="mt-3 text-center text-sm text-accent">{msg}</p>}
    </main>
  );
}
