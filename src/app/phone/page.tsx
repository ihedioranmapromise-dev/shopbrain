"use client";

import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Lock,
  LockOpen,
  MessageCircle,
  Package,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { useDemo } from "@/lib/DemoContext";

export default function PhoneCompanionPage() {
  const {
    industryLabel,
    activity,
    stock,
    toggleLock,
    daySummary,
    dayApproved,
    approveDay,
    reopenDay,
  } = useDemo();

  const lockedCount = stock.filter((s) => s.locked).length;
  const low = stock.filter((s) => s.low && !s.locked);

  return (
    <main className="mx-auto min-h-screen max-w-[430px] bg-ink px-4 pb-10 pt-5">
      <div className="mb-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-1 text-xs text-mute">
          <ArrowLeft size={14} /> Hub
        </Link>
        <Link href="/desk" className="text-xs font-medium text-accent">
          Open desk →
        </Link>
      </div>

      <Logo size="sm" href="" />
      <p className="mt-2 text-xs text-mute">Owner companion · {industryLabel}</p>

      {/* Conversational partner card */}
      <section className="card mt-5 border-accent/25 p-4">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
            <MessageCircle size={18} />
          </span>
          <div>
            <p className="text-sm font-medium text-white">Here’s what the shop is doing</p>
            <p className="mt-1 text-sm leading-relaxed text-[#c5cddc]">
              {dayApproved
                ? "Today is closed. You already Approved the day. Reopen only if you need to fix something (demo)."
                : `Money in so far about ${daySummary.moneyIn}. ${daySummary.salesCount} sales on the books trail. ${
                    lockedCount
                      ? `${lockedCount} item(s) locked by you — desk cannot sell them.`
                      : "Nothing locked right now."
                  } ${
                    low.length
                      ? `Watch: ${low.map((l) => l.name).join(", ")} running low.`
                      : ""
                  }`}
            </p>
          </div>
        </div>
      </section>

      {/* Day summary + approve */}
      <section className="card mt-4 p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-mute">Day summary</p>
        <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
          <div>
            <p className="text-mute">Money in</p>
            <p className="text-lg font-semibold text-good">{daySummary.moneyIn}</p>
          </div>
          <div>
            <p className="text-mute">Sales</p>
            <p className="text-lg font-semibold">{daySummary.salesCount}</p>
          </div>
          <div>
            <p className="text-mute">Cash</p>
            <p className="font-medium">{daySummary.cash}</p>
          </div>
          <div>
            <p className="text-mute">Transfer</p>
            <p className="font-medium">{daySummary.transfer}</p>
          </div>
        </div>
        <p className="mt-3 text-xs text-mute">{daySummary.openNotes}</p>

        {!dayApproved ? (
          <button type="button" className="btn btn-primary mt-4 w-full" onClick={approveDay}>
            <CheckCircle2 size={16} /> Approve the day
          </button>
        ) : (
          <div className="mt-4 space-y-2">
            <p className="rounded-xl border border-good/30 bg-good/10 px-3 py-2 text-center text-sm text-good">
              Day Approved — books closed for today
            </p>
            <button type="button" className="btn btn-ghost w-full" onClick={reopenDay}>
              Reopen day (demo)
            </button>
          </div>
        )}
      </section>

      {/* Locks */}
      <section className="mt-5">
        <h2 className="text-sm font-semibold">Stock locks</h2>
        <p className="mt-1 text-xs text-mute">
          Lock so the desk cannot sell — e.g. protect your last piece
        </p>
        <div className="mt-3 space-y-2">
          {stock.map((s) => (
            <div key={s.id} className="card flex items-center gap-3 px-3 py-3">
              <Package size={18} className={s.locked ? "text-warn" : "text-mute"} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{s.name}</p>
                <p className="text-[11px] text-mute">
                  {s.qty} {s.unit}
                  {s.low ? " · low" : ""}
                  {s.locked ? " · LOCKED" : ""}
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggleLock(s.id)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
                  s.locked ? "bg-warn/20 text-warn" : "bg-accent/15 text-accent"
                }`}
              >
                {s.locked ? (
                  <span className="flex items-center gap-1">
                    <LockOpen size={12} /> Unlock
                  </span>
                ) : (
                  <span className="flex items-center gap-1">
                    <Lock size={12} /> Lock
                  </span>
                )}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Live feed */}
      <section className="mt-5">
        <h2 className="text-sm font-semibold">Live at the shop</h2>
        <div className="mt-3 space-y-2">
          {activity.map((a) => (
            <div key={a.id} className="card px-3 py-3">
              <p className="text-sm font-medium">{a.text}</p>
              <p className="text-xs text-mute">
                {a.detail}
                {a.amount ? ` · ${a.amount}` : ""}
              </p>
              <p className="mt-1 text-[10px] text-mute">{a.time}</p>
            </div>
          ))}
        </div>
      </section>

      <Link href="/about" className="btn btn-ghost mt-6 w-full">
        About this system
      </Link>
    </main>
  );
}
