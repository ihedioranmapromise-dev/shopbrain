"use client";

import Link from "next/link";
import { AlertTriangle, ChevronRight, Link2, Mic, ShieldCheck, Signal } from "lucide-react";
import { useDemo } from "@/lib/DemoContext";

export default function PendingListPage() {
  const { queue } = useDemo();

  return (
    <main className="px-4 pt-6">
      <h1 className="text-xl font-semibold">Pending</h1>
      <p className="mt-1 text-sm text-mute">All items waiting for owner Approve / Reject</p>

      <div className="mt-5 space-y-2">
        {queue.map((p) => (
          <Link
            key={p.id}
            href={`/pending/${p.id}`}
            className={`card flex items-center gap-3 px-3 py-3 ${p.anomaly ? "border-warn/40" : ""}`}
          >
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                p.anomaly ? "bg-warn/15 text-warn" : "bg-warn/10 text-warn"
              }`}
            >
              {p.anomaly ? (
                <AlertTriangle size={18} />
              ) : p.syncedFromOffline ? (
                <Signal size={18} />
              ) : p.type === "customer" ? (
                <Link2 size={18} />
              ) : p.voiceNote ? (
                <Mic size={18} />
              ) : (
                <ShieldCheck size={18} />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{p.title}</p>
              <p className="truncate text-xs text-mute">
                {p.staff} · {p.time}
                {p.amount ? ` · ${p.amount}` : ""}
              </p>
            </div>
            <ChevronRight size={16} className="text-mute" />
          </Link>
        ))}
        {queue.length === 0 && (
          <p className="card p-4 text-center text-sm text-mute">Queue clear — nothing waiting</p>
        )}
      </div>
    </main>
  );
}
