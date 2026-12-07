"use client";

import Link from "next/link";
import { Laptop, Smartphone } from "lucide-react";
import { Logo } from "@/components/Logo";
import { industries } from "@/lib/demo-data";
import { useDemo } from "@/lib/DemoContext";

export default function HubPage() {
  const { industry, setIndustry, industryLabel } = useDemo();

  return (
    <main className="mx-auto min-h-screen max-w-lg px-4 py-10">
      <div className="mb-8 flex flex-col items-start gap-3">
        <Logo size="lg" href="" />
        <p className="text-sm leading-relaxed text-mute">
          Lite shop accounting for fabrics, electronics, supermarkets and more.
          Same system — two faces.
        </p>
      </div>

      <p className="mb-2 text-xs font-medium uppercase tracking-wide text-mute">Try a business type</p>
      <div className="mb-8 flex flex-wrap gap-2">
        {industries.map((i) => (
          <button
            key={i.id}
            type="button"
            onClick={() => setIndustry(i.id)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
              industry === i.id ? "bg-accent text-ink" : "border border-line text-mute"
            }`}
          >
            {i.short}
          </button>
        ))}
      </div>
      <p className="mb-6 text-xs text-mute">Demo stock: {industryLabel}</p>

      <div className="space-y-3">
        <Link
          href="/phone"
          className="card flex items-start gap-4 p-4 transition hover:border-accent/40"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/15 text-accent">
            <Smartphone size={22} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-base font-semibold text-white">Phone — owner companion</span>
            <span className="mt-1 block text-sm text-mute">
              Live feed · lock items · day summary · Approve the day. Soft and clear — the brain.
            </span>
          </span>
        </Link>

        <Link
          href="/desk"
          className="card flex items-start gap-4 p-4 transition hover:border-accent/40"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 text-white">
            <Laptop size={22} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-base font-semibold text-white">Laptop — sales desk</span>
            <span className="mt-1 block text-sm text-mute">
              Serious accounting layout · sales · stock · receipts. Obeys phone locks.
            </span>
          </span>
        </Link>
      </div>

      <Link href="/about" className="btn btn-ghost mt-8 w-full">
        How ShopBrain works
      </Link>
      <p className="mt-6 text-center text-[11px] text-mute">
        Demo walkthrough · sample data · real product is set up per business
      </p>
    </main>
  );
}
