"use client";

import Link from "next/link";
import {
  AlertTriangle,
  ChevronRight,
  Link2,
  Mic,
  Package,
  Plus,
  ShieldCheck,
  Signal,
  WifiOff,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { industries } from "@/lib/demo-data";
import { useDemo } from "@/lib/DemoContext";

export default function HomePage() {
  const {
    industry,
    setIndustry,
    industryLabel,
    offline,
    setOffline,
    queue,
    pendingCount,
    anomalyCount,
    approvedMoney,
    stock,
  } = useDemo();
  const lowCount = stock.filter((s) => s.low).length;

  return (
    <main className="px-4 pt-5">
      <header className="mb-4 flex items-start justify-between gap-3">
        <div>
          <Logo size="md" />
          <p className="mt-1 text-xs text-mute">Owner · Approval Queue first</p>
        </div>
        <Link href="/about" className="rounded-full border border-line px-3 py-1.5 text-xs text-mute">
          About
        </Link>
      </header>

      {/* Industry switcher */}
      <div className="mb-3 flex gap-1.5 overflow-x-auto pb-1">
        {industries.map((i) => (
          <button
            key={i.id}
            type="button"
            onClick={() => setIndustry(i.id)}
            className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition ${
              industry === i.id
                ? "bg-accent text-ink"
                : "border border-line bg-panel text-mute"
            }`}
          >
            {i.short}
          </button>
        ))}
      </div>
      <p className="mb-3 text-[11px] text-mute">Demo mode: {industryLabel}</p>

      {/* Offline toggle */}
      <button
        type="button"
        onClick={() => setOffline(!offline)}
        className={`card mb-4 flex w-full items-center justify-between px-3 py-2.5 text-left ${
          offline ? "border-warn/40" : ""
        }`}
      >
        <span className="flex items-center gap-2 text-sm">
          {offline ? <WifiOff size={16} className="text-warn" /> : <Signal size={16} className="text-accent" />}
          {offline ? "Weak / Offline network ON" : "Network: normal (demo)"}
        </span>
        <span className={`text-[11px] font-medium ${offline ? "text-warn" : "text-mute"}`}>
          Tap to {offline ? "go online" : "simulate offline"}
        </span>
      </button>

      {/* Pending vs Approved */}
      <section className="card mb-4 overflow-hidden">
        <div className="grid grid-cols-2 gap-px bg-line">
          <div className="bg-panel px-3 py-3">
            <p className="text-[11px] text-mute">Pending approval</p>
            <p className="mt-1 text-xl font-semibold text-warn">{pendingCount}</p>
            <p className="text-[10px] text-mute">Not in official books yet</p>
          </div>
          <div className="bg-panel px-3 py-3">
            <p className="text-[11px] text-mute">Approved today</p>
            <p className="mt-1 text-xl font-semibold text-good">{approvedMoney}</p>
            <p className="text-[10px] text-mute">Counts in totals</p>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-line px-3 py-2 text-[11px] text-mute">
          <span>{lowCount} stock lines low</span>
          {anomalyCount > 0 && (
            <span className="flex items-center gap-1 text-warn">
              <AlertTriangle size={12} /> {anomalyCount} flagged
            </span>
          )}
        </div>
      </section>

      {/* Quick actions — full path */}
      <div className="mb-4 grid grid-cols-2 gap-2">
        <Link href="/stock/add" className="card flex flex-col gap-1 p-3">
          <Plus size={18} className="text-accent" />
          <span className="text-sm font-medium">Add stock</span>
          <span className="text-[10px] text-mute">Goes to queue</span>
        </Link>
        <Link href="/sale" className="card flex flex-col gap-1 p-3">
          <ShieldCheck size={18} className="text-accent" />
          <span className="text-sm font-medium">Log sale</span>
          <span className="text-[10px] text-mute">Staff → you Approve</span>
        </Link>
        <Link href="/c" className="card flex flex-col gap-1 p-3">
          <Link2 size={18} className="text-accent" />
          <span className="text-sm font-medium">Storefront link</span>
          <span className="text-[10px] text-mute">Customer orders</span>
        </Link>
        <Link href="/stock" className="card flex flex-col gap-1 p-3">
          <Package size={18} className="text-accent" />
          <span className="text-sm font-medium">Stock board</span>
          <span className="text-[10px] text-mute">By store · sellable</span>
        </Link>
      </div>

      {/* Approval queue list */}
      <section className="mb-4">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-sm font-semibold">Approval queue</h2>
          <Link href="/pending" className="text-xs font-medium text-accent">
            See all
          </Link>
        </div>
        <div className="space-y-2">
          {queue.slice(0, 5).map((p) => (
            <Link
              key={p.id}
              href={`/pending/${p.id}`}
              className={`card flex items-center gap-3 px-3 py-3 ${
                p.anomaly ? "border-warn/40" : ""
              }`}
            >
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                  p.anomaly
                    ? "bg-warn/15 text-warn"
                    : p.syncedFromOffline
                      ? "bg-accent/10 text-accent"
                      : "bg-warn/10 text-warn"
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
                {p.anomalyNote && (
                  <p className="mt-0.5 truncate text-[10px] text-warn">{p.anomalyNote}</p>
                )}
                {p.syncedFromOffline && (
                  <p className="mt-0.5 text-[10px] text-accent">Saved offline — then synced</p>
                )}
              </div>
              <ChevronRight size={16} className="text-mute" />
            </Link>
          ))}
        </div>
      </section>

      <p className="mb-2 text-center text-[11px] text-mute">
        Nothing in this queue counts until you Approve
      </p>
    </main>
  );
}
